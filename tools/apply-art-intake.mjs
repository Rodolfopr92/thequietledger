import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const scriptPath = fileURLToPath(import.meta.url);
const scriptDir = path.dirname(scriptPath);
const runningAsProjectTool = path.basename(scriptPath) === 'apply-art-intake.mjs' && path.basename(scriptDir) === 'tools';
const patchRoot = runningAsProjectTool ? path.resolve(process.argv[2] || '') : scriptDir;
const projectRoot = runningAsProjectTool ? path.resolve(scriptDir, '..') : path.resolve(process.argv[2] || '');

const fail = message => { throw new Error(message); };
const readJson = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const writeJson = (file, value) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`);
};
const sha256 = file => {
  const hash = crypto.createHash('sha256');
  hash.update(fs.readFileSync(file));
  return hash.digest('hex');
};
const safeJoin = (root, relative) => {
  if (!relative || path.isAbsolute(relative)) fail(`Unsafe path: ${relative}`);
  const normalized = path.normalize(relative);
  if (normalized.startsWith('..') || normalized.includes(`..${path.sep}`)) fail(`Path traversal rejected: ${relative}`);
  const target = path.resolve(root, normalized);
  if (target !== root && !target.startsWith(`${root}${path.sep}`)) fail(`Path escapes root: ${relative}`);
  return target;
};
const walk = directory => {
  const files = [];
  if (!fs.existsSync(directory)) return files;
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...walk(absolute)); else files.push(absolute);
  }
  return files;
};
const parseVersion = value => String(value || '').replace(/^v/, '').split('.').map(n => Number(n) || 0);
const cmpVersion = (a, b) => {
  const aa = parseVersion(a), bb = parseVersion(b);
  for (let i = 0; i < Math.max(aa.length, bb.length); i += 1) {
    const d = (aa[i] || 0) - (bb[i] || 0);
    if (d) return d;
  }
  return 0;
};
const detectVersion = root => {
  const candidates = ['index.html', 'README.md', 'CHANGELOG.md'];
  for (const relative of candidates) {
    const file = path.join(root, relative);
    if (!fs.existsSync(file)) continue;
    const text = fs.readFileSync(file, 'utf8');
    const match = text.match(/CURRENT BUILD<\/small><strong>v([0-9.]+)/i)
      || text.match(/Browser Game Shell v([0-9.]+)/i)
      || text.match(/^#\s+v([0-9.]+)/m);
    if (match) return match[1];
  }
  return '';
};
const validateProjectRoot = root => {
  if (!root || !fs.existsSync(root)) fail('Project root does not exist.');
  for (const marker of ['index.html', 'README.md', 'data']) {
    if (!fs.existsSync(path.join(root, marker))) fail(`Project marker missing: ${marker}`);
  }
};
const validatePatchRoot = root => {
  for (const marker of ['patch-manifest.json', 'intake-manifest.json', 'payload']) {
    if (!fs.existsSync(path.join(root, marker))) fail(`Intake patch marker missing: ${marker}`);
  }
};

let backupRoot = '';
let changedTargets = [];
let applied = false;

const restore = () => {
  if (!backupRoot || !fs.existsSync(backupRoot)) return;
  for (const relative of changedTargets.slice().reverse()) {
    const target = safeJoin(projectRoot, relative);
    const previous = safeJoin(path.join(backupRoot, 'previous'), relative);
    if (fs.existsSync(previous)) {
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.copyFileSync(previous, target);
    } else if (fs.existsSync(target)) {
      fs.rmSync(target, { recursive: true, force: true });
    }
  }
  const pointer = path.join(projectRoot, '.art-intake-backups', 'LAST_INTAKE');
  if (fs.existsSync(pointer) && fs.readFileSync(pointer, 'utf8').trim() === path.basename(backupRoot)) fs.rmSync(pointer, { force: true });
};

try {
  validateProjectRoot(projectRoot);
  validatePatchRoot(patchRoot);
  const patch = readJson(path.join(patchRoot, 'patch-manifest.json'));
  const intake = readJson(path.join(patchRoot, 'intake-manifest.json'));
  if (patch.kind !== 'art-intake') fail(`Unsupported patch kind: ${patch.kind}`);
  if (patch.batchId !== intake.intakeId) fail('Patch and intake IDs do not match.');

  const observedVersion = detectVersion(projectRoot);
  if (!observedVersion) fail('Could not detect the project version.');
  if (patch.minProjectVersion && cmpVersion(observedVersion, patch.minProjectVersion) < 0) {
    fail(`Intake requires project v${patch.minProjectVersion} or newer; observed v${observedVersion}.`);
  }

  const payloadRoot = path.join(patchRoot, 'payload');
  const payloadFiles = walk(payloadRoot);
  const payloadRelatives = payloadFiles.map(file => path.relative(payloadRoot, file).split(path.sep).join('/'));
  const allowedRoots = patch.allowedPayloadRoots || [];
  for (const relative of payloadRelatives) {
    if (!allowedRoots.some(root => relative.startsWith(root))) fail(`Payload path is not allowed for intake: ${relative}`);
    if (relative.startsWith('assets/') || relative.startsWith('promotional/')) fail(`Runtime or promotional path rejected: ${relative}`);
  }

  const archiveFile = safeJoin(payloadRoot, patch.immutableArchive);
  if (!fs.existsSync(archiveFile)) fail(`Immutable archive missing: ${patch.immutableArchive}`);
  const archiveHash = sha256(archiveFile);
  if (archiveHash !== patch.immutableArchiveSha256 || archiveHash !== intake.sourceArchive.sha256) fail('Immutable archive SHA-256 mismatch.');

  const payloadByTarget = new Map(payloadRelatives.map(relative => [relative, safeJoin(payloadRoot, relative)]));
  for (const entry of intake.entries) {
    if (entry.installationMode === 'archive-only-alias') continue;
    if (!entry.projectPath) fail(`Entry has no project path: ${entry.id}`);
    const source = payloadByTarget.get(entry.projectPath);
    if (!source) fail(`Normalized payload missing for ${entry.id}: ${entry.projectPath}`);
    if (sha256(source) !== entry.sha256) fail(`Normalized SHA-256 mismatch for ${entry.id}.`);
  }

  const registryRelative = patch.registryTarget;
  const validationRelative = patch.validationTarget;
  const indexRelative = patch.indexTarget;
  const registryFile = safeJoin(projectRoot, registryRelative);
  if (fs.existsSync(registryFile)) {
    const existing = readJson(registryFile);
    if (existing?.sourceArchive?.sha256 !== intake.sourceArchive.sha256) fail(`Intake ID collision with different source archive: ${intake.intakeId}`);
    const allPresent = payloadRelatives.every(relative => {
      const target = safeJoin(projectRoot, relative);
      return fs.existsSync(target) && sha256(target) === sha256(payloadByTarget.get(relative));
    });
    if (allPresent) {
      console.log(`Intake ${intake.intakeId} is already installed with matching hashes.`);
      process.exit(0);
    }
    fail(`Intake registry exists but installed targets are incomplete or different: ${intake.intakeId}`);
  }

  const overwritePolicies = patch.overwritePolicies || {};
  for (const relative of payloadRelatives) {
    const source = payloadByTarget.get(relative);
    const target = safeJoin(projectRoot, relative);
    if (!fs.existsSync(target)) continue;
    if (sha256(target) === sha256(source)) continue;
    if (overwritePolicies[relative] !== 'overwrite-with-backup') fail(`Refusing to overwrite different existing file: ${relative}`);
  }

  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupName = `${stamp}-${intake.intakeId}`;
  backupRoot = path.join(projectRoot, '.art-intake-backups', backupName);
  fs.mkdirSync(path.join(backupRoot, 'previous'), { recursive: true });

  changedTargets = [...new Set([...payloadRelatives, registryRelative, validationRelative, indexRelative])];
  for (const relative of changedTargets) {
    const target = safeJoin(projectRoot, relative);
    if (!fs.existsSync(target)) continue;
    const previous = safeJoin(path.join(backupRoot, 'previous'), relative);
    fs.mkdirSync(path.dirname(previous), { recursive: true });
    if (fs.statSync(target).isDirectory()) fs.cpSync(target, previous, { recursive: true });
    else fs.copyFileSync(target, previous);
  }

  for (const relative of payloadRelatives) {
    const source = payloadByTarget.get(relative);
    const target = safeJoin(projectRoot, relative);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.copyFileSync(source, target);
  }

  const appliedAtUtc = new Date().toISOString();
  const registry = {
    ...intake,
    appliedAtUtc,
    projectVersionObserved: observedVersion,
    sourceArchive: { ...intake.sourceArchive, projectPath: patch.immutableArchive, preservedByteForByte: true },
    runtimeBindingStatus: 'not-bound-by-this-intake',
    gameVersionChanged: false
  };
  writeJson(registryFile, registry);

  const normalizedChecks = intake.entries.filter(e => e.installationMode !== 'archive-only-alias').map(entry => ({
    id: entry.id,
    projectPath: entry.projectPath,
    expectedSha256: entry.sha256,
    actualSha256: sha256(safeJoin(projectRoot, entry.projectPath)),
    passed: sha256(safeJoin(projectRoot, entry.projectPath)) === entry.sha256
  }));
  const validation = {
    schemaVersion: 2,
    intakeId: intake.intakeId,
    validatedAtUtc: new Date().toISOString(),
    projectVersionObserved: observedVersion,
    passed: archiveHash === intake.sourceArchive.sha256 && normalizedChecks.every(check => check.passed),
    checks: {
      immutableArchiveHashPreserved: archiveHash === intake.sourceArchive.sha256,
      sourceFileCount: intake.sourceArchive.sourceFileCount,
      uniqueContentCount: intake.sourceArchive.uniqueContentCount,
      normalizedUniqueFilesInstalled: normalizedChecks.length,
      duplicateAliasesRecorded: intake.entries.filter(e => e.installationMode === 'archive-only-alias').length,
      noRuntimePathsWritten: payloadRelatives.every(relative => !relative.startsWith('assets/')),
      noPromotionalPathsWritten: payloadRelatives.every(relative => !relative.startsWith('promotional/')),
      gameVersionChanged: false
    },
    files: normalizedChecks
  };
  if (!validation.passed) fail('Generated intake validation failed.');
  writeJson(safeJoin(projectRoot, validationRelative), validation);

  let index = { schemaVersion: 1, intakes: [] };
  const indexFile = safeJoin(projectRoot, indexRelative);
  if (fs.existsSync(indexFile)) {
    index = readJson(indexFile);
    if (!Array.isArray(index.intakes)) fail('Existing art-intake-index.json has an unsupported shape.');
  }
  const summary = {
    intakeId: intake.intakeId,
    patchId: patch.id,
    appliedAtUtc,
    projectVersionObserved: observedVersion,
    archivePath: patch.immutableArchive,
    archiveSha256: archiveHash,
    registryPath: registryRelative,
    validationPath: validationRelative,
    entryCount: intake.entries.length,
    normalizedUniqueFileCount: normalizedChecks.length,
    duplicateAliasCount: intake.entries.length - normalizedChecks.length,
    runtimeBindingStatus: 'not-bound-by-this-intake'
  };
  index.intakes = index.intakes.filter(item => item.intakeId !== intake.intakeId);
  index.intakes.push(summary);
  index.intakes.sort((a, b) => String(a.appliedAtUtc).localeCompare(String(b.appliedAtUtc)));
  writeJson(indexFile, index);

  const state = { patch, intakeId: intake.intakeId, projectRoot, observedVersion, appliedAtUtc, changedTargets };
  writeJson(path.join(backupRoot, 'patch-state.json'), state);
  fs.writeFileSync(path.join(backupRoot, 'installed-targets.txt'), `${changedTargets.join('\n')}\n`);
  const rollbackModule = `import fs from 'node:fs';\nimport path from 'node:path';\nconst backupRoot = ${JSON.stringify(backupRoot)};\nconst projectRoot = ${JSON.stringify(projectRoot)};\nconst state = JSON.parse(fs.readFileSync(path.join(backupRoot, 'patch-state.json'), 'utf8'));\nfor (const relative of [...state.changedTargets].reverse()) {\n  const target = path.join(projectRoot, relative);\n  const previous = path.join(backupRoot, 'previous', relative);\n  if (fs.existsSync(previous)) {\n    fs.mkdirSync(path.dirname(target), { recursive: true });\n    fs.copyFileSync(previous, target);\n  } else if (fs.existsSync(target)) fs.rmSync(target, { recursive: true, force: true });\n}\nconst pointer = path.join(projectRoot, '.art-intake-backups', 'LAST_INTAKE');\nif (fs.existsSync(pointer) && fs.readFileSync(pointer, 'utf8').trim() === path.basename(backupRoot)) fs.rmSync(pointer, { force: true });\nconsole.log('Rolled back art intake ' + state.intakeId + '.');\n`;
  fs.writeFileSync(path.join(backupRoot, 'rollback.mjs'), rollbackModule);
  fs.writeFileSync(path.join(backupRoot, 'rollback.sh'), `#!/usr/bin/env bash\nset -euo pipefail\nnode "$(cd "$(dirname "$0")" && pwd)/rollback.mjs"\n`);
  fs.chmodSync(path.join(backupRoot, 'rollback.sh'), 0o755);
  fs.mkdirSync(path.join(projectRoot, '.art-intake-backups'), { recursive: true });
  fs.writeFileSync(path.join(projectRoot, '.art-intake-backups', 'LAST_INTAKE'), backupName);

  const validator = path.join(projectRoot, 'tools', 'validate-project.mjs');
  if (fs.existsSync(validator)) execFileSync(process.execPath, [validator], { cwd: projectRoot, stdio: 'inherit' });

  applied = true;
  console.log(`Applied intake ${intake.intakeId}.`);
  console.log(`Observed game build: v${observedVersion}; build version unchanged.`);
  console.log(`Backup and rollback: ${backupRoot}`);
} catch (error) {
  console.error(`\nArt intake failed: ${error.message}`);
  if (backupRoot && !applied) {
    try { restore(); console.error('Automatic rollback completed.'); }
    catch (restoreError) { console.error(`Automatic rollback also failed: ${restoreError.message}`); }
  }
  process.exit(1);
}
