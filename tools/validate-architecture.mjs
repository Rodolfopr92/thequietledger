import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const issues = [];
const exists = relative => fs.existsSync(path.join(root, relative));
const read = relative => fs.readFileSync(path.join(root, relative), 'utf8');

const required = [
  'package.json', '.nvmrc', 'vite.config.mjs',
  'apps/web/app-manifest.json', 'apps/web/index.template.html', 'apps/web/src/main.js',
  'apps/web/src/generated/runtime-loader.js', 'data/app-route-registry.js',
  'apps/api/src/server.js', 'apps/api/src/app.js',
  'apps/api/src/adapters/in-memory-state.js', 'apps/api/src/ports/state-store.js',
  'packages/contracts/src/index.js', 'packages/validation/src/index.js',
  'packages/canon/src/index.js', 'packages/game-core/src/index.js',
  'tools/build-app.mjs', 'tools/export-shared-data.mjs',
  'tools/build-preview.mjs', 'tools/validate-project.mjs',
  'docs/SCALABLE_APPLICATION_ARCHITECTURE_V91.md', 'docs/DEVELOPMENT_WORKFLOW_V91.md'
];
for (const relative of required) if (!exists(relative)) issues.push(`Required scalable-architecture file missing: ${relative}`);

if (!issues.length) {
  try { execFileSync(process.execPath, [path.join(root, 'tools/build-app.mjs'), '--check'], { cwd: root, stdio: 'pipe' }); }
  catch { issues.push('Generated application entry is stale. Run node tools/build-app.mjs.'); }
  try { execFileSync(process.execPath, [path.join(root, 'tools/export-shared-data.mjs'), '--check'], { cwd: root, stdio: 'pipe' }); }
  catch { issues.push('Shared canon snapshots are stale. Run node tools/export-shared-data.mjs.'); }

  const packageJson = JSON.parse(read('package.json'));
  if (packageJson.devDependencies?.vite !== '8.1.5') issues.push('Vite must be pinned to 8.1.5 for the v0.91 foundation.');
  if (!/>=22\.12\.0/.test(packageJson.engines?.node || '')) issues.push('Node engine must satisfy Vite 8 requirements.');
  if (!/assetsDir:\s*'_app'/.test(read('vite.config.mjs'))) issues.push('Vite application chunks must be separated from copied runtime assets.');
  if (!packageJson.workspaces?.includes('apps/*') || !packageJson.workspaces?.includes('packages/*')) issues.push('Root npm workspaces are incomplete.');
  for (const script of ['dev', 'dev:api', 'dev:full', 'build', 'test', 'validate', 'check']) {
    if (!packageJson.scripts?.[script]) issues.push(`Root package script missing: ${script}`);
  }

  const manifest = JSON.parse(read('apps/web/app-manifest.json'));
  if (manifest.routes.length !== 10) issues.push(`Expected 10 routes, found ${manifest.routes.length}.`);
  if (new Set(manifest.runtimeModules).size !== manifest.runtimeModules.length) issues.push('Runtime module graph contains duplicates.');
  const order = (left, right) => manifest.runtimeModules.indexOf(left) < manifest.runtimeModules.indexOf(right);
  if (!order('data/app-route-registry.js', 'js/app/route-lifecycle.js')) issues.push('Route registry must load before route lifecycle.');
  if (!order('js/app/runtime-transport.js', 'data/runtime-services-config.js')) issues.push('Runtime transport must load before service configuration.');
  if (!order('js/services/service-container.js', 'js/shell.js')) issues.push('Service container must load before the shell.');

  const loaderSource = read('apps/web/src/generated/runtime-loader.js');
  const importPaths = [...loaderSource.matchAll(/await import\("([^"]+)"\)/g)].map(match => match[1]);
  if (importPaths.length !== manifest.runtimeModules.length) issues.push('Generated runtime loader import count does not match the manifest.');
  const loaderRoot = path.join(root, 'apps/web/src/generated');
  for (const relative of importPaths) {
    const resolved = path.resolve(loaderRoot, relative);
    if (!resolved.startsWith(root + path.sep) || !fs.existsSync(resolved)) {
      issues.push(`Generated runtime import does not resolve: ${relative}`);
    }
  }

  const html = read('index.html');
  if (!html.startsWith('<!-- GENERATED FILE.')) issues.push('Root index.html is not marked as generated.');
  if (!html.includes('apps/web/src/main.js?v=0.91')) issues.push('Root entry does not use the modular bootstrap.');
  if (/<script src="(?:i18n|data|js)\//.test(html)) issues.push('Root index still hand-maintains local runtime scripts.');
  if ((html.match(/data-page="/g) || []).length !== 10) issues.push('Generated entry does not contain ten routed workspaces.');

  const runtimeConfig = read('data/runtime-services-config.js');
  for (const endpoint of ['/v1/health', '/v1/atlas/zones', '/v1/characters', '/v1/saves', '/v1/news']) {
    if (!runtimeConfig.includes(endpoint)) issues.push(`Frontend endpoint contract missing: ${endpoint}`);
    if (!read('packages/contracts/src/index.js').includes(endpoint)) issues.push(`Shared endpoint contract missing: ${endpoint}`);
  }

  const ignored = new Set(['node_modules', 'dist', '.patch-backups', '.art-intake-backups', 'assets', 'art-source', 'art-packs', 'archive']);
  const syntaxFiles = [];
  const walk = directory => {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      if (entry.isDirectory() && ignored.has(entry.name)) continue;
      const absolute = path.join(directory, entry.name);
      if (entry.isDirectory()) walk(absolute);
      else if (/\.(?:js|mjs)$/.test(entry.name)) syntaxFiles.push(absolute);
    }
  };
  walk(root);
  for (const absolute of syntaxFiles) {
    try { execFileSync(process.execPath, ['--check', absolute], { stdio: 'pipe' }); }
    catch { issues.push(`JavaScript syntax failed: ${path.relative(root, absolute).replaceAll('\\', '/')}`); }
  }
}

if (issues.length) {
  console.error('Quiet Ledger architecture validation failed:\n');
  for (const issue of issues) console.error(`- ${issue}`);
  process.exit(1);
}

console.log('Quiet Ledger scalable architecture validation passed.');
console.log('  - Generated HTML sources, route graph and runtime module graph are current.');
console.log('  - Vite workspace, frontend app, development API and shared packages are present.');
console.log('  - Shared canon snapshots and frontend/backend endpoint contracts are synchronized.');
console.log('  - JavaScript and MJS syntax passed across the scalable source tree.');
