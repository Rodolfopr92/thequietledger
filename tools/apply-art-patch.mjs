import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const patchRoot = process.argv[2] ? path.resolve(process.argv[2]) : '';
if (!patchRoot || !fs.existsSync(patchRoot)) {
  console.error('Usage: node tools/apply-art-patch.mjs /path/to/patch-folder');
  process.exit(1);
}
const manifestPath = path.join(patchRoot, 'patch-manifest.json');
const payloadRoot = path.join(patchRoot, 'payload');
if (!fs.existsSync(manifestPath) || !fs.existsSync(payloadRoot)) throw new Error('Patch requires patch-manifest.json and payload/.');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const readVersion = () => fs.readFileSync(path.join(root, 'index.html'), 'utf8').match(/CURRENT BUILD<\/small><strong>v([0-9.]+)/)?.[1] || '';
const current = readVersion();
if (manifest.requiresProjectVersion && manifest.requiresProjectVersion !== current) throw new Error(`Patch requires v${manifest.requiresProjectVersion}; current project is v${current}.`);

const files = [];
const walk = directory => fs.readdirSync(directory, { withFileTypes: true }).forEach(entry => {
  const absolute = path.join(directory, entry.name);
  if (entry.isDirectory()) walk(absolute); else files.push(absolute);
});
walk(payloadRoot);
const stamp = new Date().toISOString().replace(/[:.]/g, '-');
const backupRoot = path.join(root, '.patch-backups', stamp);
const pointer = path.join(root, '.patch-backups', 'LAST_PATCH');

const restore = () => {
  for (const source of files.slice().reverse()) {
    const relative = path.relative(payloadRoot, source);
    const target = path.join(root, relative);
    const backup = path.join(backupRoot, relative);
    if (fs.existsSync(backup)) {
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.copyFileSync(backup, target);
    } else if (fs.existsSync(target)) fs.rmSync(target, { force: true });
  }
  if (fs.existsSync(pointer) && fs.readFileSync(pointer, 'utf8').trim() === stamp) fs.rmSync(pointer);
};

for (const source of files) {
  const relative = path.relative(payloadRoot, source);
  const target = path.join(root, relative);
  if (fs.existsSync(target)) {
    const backup = path.join(backupRoot, relative);
    fs.mkdirSync(path.dirname(backup), { recursive: true });
    fs.copyFileSync(target, backup);
  }
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(source, target);
}
fs.mkdirSync(backupRoot, { recursive: true });
fs.writeFileSync(path.join(backupRoot, 'patch-state.json'), JSON.stringify({ manifest, files: files.map(file => path.relative(payloadRoot, file)) }, null, 2));
fs.mkdirSync(path.dirname(pointer), { recursive: true });
fs.writeFileSync(pointer, stamp);

try {
  execFileSync(process.execPath, [path.join(root, 'tools/validate-project.mjs')], { stdio: 'inherit' });
  execFileSync(process.execPath, [path.join(root, 'tools/build-preview.mjs')], { stdio: 'inherit' });
  console.log(`Applied ${manifest.id || 'art patch'}; backup: ${backupRoot}`);
} catch (error) {
  console.error('\nPatch validation/build failed. Restoring the pre-patch project state...');
  restore();
  console.error('Automatic rollback completed.');
  process.exit(error.status || 1);
}
