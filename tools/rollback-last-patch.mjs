import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pointer = path.join(root, '.patch-backups', 'LAST_PATCH');
if (!fs.existsSync(pointer)) throw new Error('No patch backup is registered.');
const stamp = fs.readFileSync(pointer, 'utf8').trim();
const backupRoot = path.join(root, '.patch-backups', stamp);
const state = JSON.parse(fs.readFileSync(path.join(backupRoot, 'patch-state.json'), 'utf8'));
for (const relative of state.files) {
  const backup = path.join(backupRoot, relative);
  const target = path.join(root, relative);
  if (fs.existsSync(backup)) {
    fs.mkdirSync(path.dirname(target), {recursive:true});
    fs.copyFileSync(backup, target);
  } else if (fs.existsSync(target)) fs.rmSync(target);
}
fs.rmSync(pointer);
execFileSync(process.execPath, [path.join(root, 'tools/validate-project.mjs')], {stdio:'inherit'});
execFileSync(process.execPath, [path.join(root, 'tools/build-preview.mjs')], {stdio:'inherit'});
console.log(`Rolled back ${state.manifest.id || 'last patch'}.`);
