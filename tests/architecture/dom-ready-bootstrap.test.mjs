import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
const read = path => fs.readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8');
test('modular bootstrap explicitly starts the persistent shell', () => {
  const main = read('apps/web/src/main.js');
  assert.match(main, /await root\.shell\.start\(\)/);
  assert.match(main, /Application shell did not activate an initial route/);
});
test('late-loaded DOM modules initialize after DOMContentLoaded', () => {
  for (const path of ['js/shell.js', 'js/atlas-controls.js', 'js/character-card.js']) {
    const source = read(path);
    assert.match(source, /document\.readyState === 'loading'/, `${path} lacks a late-load guard`);
    assert.match(source, /queueMicrotask/, `${path} lacks a completed-DOM startup path`);
  }
});
test('shell startup is idempotent and observable', () => {
  const shell = read('js/shell.js');
  assert.match(shell, /if \(setupPromise\) return setupPromise/);
  assert.match(shell, /dataset\.shellReady = 'true'/);
  assert.match(shell, /start,/);
});
test('Atlas controls do not permanently mount before their DOM exists', () => {
  const controls = read('js/atlas-controls.js');
  const lookup = controls.indexOf("const toggleButton = byId('atlasConfigToggle')");
  const mounted = controls.indexOf('mounted = true;', lookup);
  assert.ok(lookup >= 0 && mounted > lookup);
});
