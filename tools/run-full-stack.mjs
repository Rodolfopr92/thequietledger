import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const viteBin = path.join(root, 'node_modules/vite/bin/vite.js');
if (!fs.existsSync(viteBin)) {
  console.error('Vite is not installed. Run npm install once, then npm run dev:full.');
  process.exit(1);
}

const children = [
  spawn(process.execPath, [path.join(root, 'apps/api/src/server.js')], { cwd: root, stdio: 'inherit' }),
  spawn(process.execPath, [viteBin, '--host', '127.0.0.1', '--port', '8000'], { cwd: root, stdio: 'inherit' })
];

let stopping = false;
const stop = signal => {
  if (stopping) return;
  stopping = true;
  for (const child of children) if (!child.killed) child.kill(signal);
};
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => stop(signal));
for (const child of children) {
  child.on('exit', code => {
    if (!stopping && code) {
      stop('SIGTERM');
      process.exitCode = code;
    }
  });
}
