import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '../..');
const read = relative => fs.readFileSync(path.join(root, relative), 'utf8');
const manifest = JSON.parse(read('apps/web/app-manifest.json'));

test('only the approved responsive New York artwork may serve as the global page background', () => {
  assert.equal(manifest.visualPolicy?.allowRouteSpecificBackgrounds, false);
  assert.equal(manifest.visualPolicy?.approvedGlobalBackgroundRoot, 'assets/backgrounds/new-york/');

  for (const route of manifest.routes) {
    const template = read(route.template);
    assert.doesNotMatch(template, /--page-art|background(?:-image)?\s*:|assets\/art\//i, `${route.id} contains route-specific background art`);
  }

  const shellCss = read('styles/shell.css');
  assert.doesNotMatch(shellCss, /--page-art/);

  const siteBackground = read('apps/web/src/templates/shell/site-background.html');
  const references = [...siteBackground.matchAll(/(?:src|srcset)="([^"]+)"/g)]
    .flatMap(match => match[1].split(',').map(part => part.trim().split(/\s+/)[0]).filter(Boolean));
  assert.ok(references.length > 0);
  for (const reference of references) assert.ok(reference.startsWith(manifest.visualPolicy.approvedGlobalBackgroundRoot), reference);

  const generated = read('index.html');
  assert.doesNotMatch(generated, /--page-art|assets\/art\/(?:court_night|sanctum_bedford|subway_night)\.webp/);
});
