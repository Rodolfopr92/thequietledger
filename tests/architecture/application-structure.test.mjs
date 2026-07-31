import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '../..');
const read = relative => fs.readFileSync(path.join(root, relative), 'utf8');
const manifest = JSON.parse(read('apps/web/app-manifest.json'));

test('modular templates generate one persistent shell with ten routed workspaces', () => {
  const html = read('index.html');
  assert.match(html, /^<!-- GENERATED FILE\./);
  assert.equal(manifest.routes.length, 10);
  const pages = [...html.matchAll(/data-page="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(pages, manifest.routes.map(route => route.id));
  assert.equal((html.match(/id="gameApp"/g) || []).length, 1);
  assert.equal((html.match(/id="map"/g) || []).length, 1);
  assert.match(html, /type="module" src="apps\/web\/src\/main\.js\?v=0\.91"/);
  assert.doesNotMatch(html, /<script src="(?:i18n|data|js)\//);
});

test('runtime graph preserves dependency order while removing hand-maintained index scripts', () => {
  const modules = manifest.runtimeModules;
  const before = (left, right) => assert.ok(modules.indexOf(left) < modules.indexOf(right), `${left} must load before ${right}`);
  before('data/app-route-registry.js', 'js/app/route-lifecycle.js');
  before('js/app/runtime-transport.js', 'data/runtime-services-config.js');
  before('js/api/contracts.js', 'js/services/service-container.js');
  before('js/map-runtime.js', 'js/atlas-page.js');
  before('js/atlas-page.js', 'js/shell.js');
  assert.equal(new Set(modules).size, modules.length);
});

test('source templates own every route and generated output contains no duplicate IDs', () => {
  for (const route of manifest.routes) assert.ok(fs.existsSync(path.join(root, route.template)), route.template);
  const html = read('index.html');
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  const duplicates = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
  assert.deepEqual(duplicates, []);
});

test('generated runtime imports resolve from the loader location', () => {
  const loaderPath = path.join(root, 'apps/web/src/generated/runtime-loader.js');
  const source = fs.readFileSync(loaderPath, 'utf8');
  const imports = [...source.matchAll(/await import\("([^"]+)"\)/g)].map(match => match[1]);
  assert.equal(imports.length, manifest.runtimeModules.length);
  for (const relative of imports) {
    const resolved = path.resolve(path.dirname(loaderPath), relative);
    assert.ok(resolved.startsWith(root + path.sep), `${relative} escaped the project root`);
    assert.ok(fs.existsSync(resolved), `${relative} did not resolve`);
  }
});

test('Vite keeps compiled application chunks separate from the copied runtime asset tree', () => {
  const config = read('vite.config.mjs');
  assert.match(config, /assetsDir:\s*'_app'/);
  assert.match(config, /dist\/web\/assets/);
});
