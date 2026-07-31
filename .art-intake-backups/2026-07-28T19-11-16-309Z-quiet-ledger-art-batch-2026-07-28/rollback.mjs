import fs from 'node:fs';
import path from 'node:path';
const backupRoot = "/home/dl/quiet ledger browser game/.art-intake-backups/2026-07-28T19-11-16-309Z-quiet-ledger-art-batch-2026-07-28";
const projectRoot = "/home/dl/quiet ledger browser game";
const state = JSON.parse(fs.readFileSync(path.join(backupRoot, 'patch-state.json'), 'utf8'));
for (const relative of [...state.changedTargets].reverse()) {
  const target = path.join(projectRoot, relative);
  const previous = path.join(backupRoot, 'previous', relative);
  if (fs.existsSync(previous)) {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.copyFileSync(previous, target);
  } else if (fs.existsSync(target)) fs.rmSync(target, { recursive: true, force: true });
}
const pointer = path.join(projectRoot, '.art-intake-backups', 'LAST_INTAKE');
if (fs.existsSync(pointer) && fs.readFileSync(pointer, 'utf8').trim() === path.basename(backupRoot)) fs.rmSync(pointer, { force: true });
console.log('Rolled back art intake ' + state.intakeId + '.');
