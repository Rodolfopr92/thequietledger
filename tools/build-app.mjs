import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const manifestPath = path.join(root, 'apps/web/app-manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const checkOnly = process.argv.includes('--check');
const includePattern = /<!--\s*@include\s+([^\s]+)\s*-->/g;

const normalize = value => value.replace(/\r\n?/g, '\n').replace(/[ \t]+$/gm, '').trimEnd() + '\n';
const hash = value => createHash('sha256').update(value).digest('hex');

function render(relative, stack = []) {
  const normalized = relative.replaceAll('\\', '/');
  if (stack.includes(normalized)) throw new Error(`Template include cycle: ${[...stack, normalized].join(' -> ')}`);
  const absolute = path.resolve(root, normalized);
  if (!absolute.startsWith(root + path.sep)) throw new Error(`Template escaped project root: ${normalized}`);
  if (!fs.existsSync(absolute)) throw new Error(`Template not found: ${normalized}`);
  const source = fs.readFileSync(absolute, 'utf8');
  return source.replace(includePattern, (_, child) => render(child, [...stack, normalized]).trimEnd());
}

function generatedRouteRegistry() {
  const routes = manifest.routes.map(({ id, title, kind }) => ({ id, title, kind }));
  return normalize(`(() => {
  'use strict';
  const root = window.QuietLedger = window.QuietLedger || {};
  const routes = Object.freeze(${JSON.stringify(routes, null, 2)}.map(route => Object.freeze(route)));
  const byId = new Map(routes.map(route => [route.id, route]));
  root.routeRegistry = Object.freeze({
    schemaVersion: ${manifest.schemaVersion},
    applicationVersion: '${manifest.applicationVersion}',
    routes,
    ids: Object.freeze(routes.map(route => route.id)),
    has: routeId => byId.has(routeId),
    get: routeId => byId.get(routeId) || null,
    title: routeId => byId.get(routeId)?.title || String(routeId || '').toUpperCase()
  });
})();`);
}

function generatedRuntimeLoader() {
  const imports = manifest.runtimeModules.map(relative => `  await import(${JSON.stringify('../../../../' + relative)});`).join('\n');
  return normalize(`// GENERATED FILE. Edit apps/web/app-manifest.json and run node tools/build-app.mjs.
export async function loadRuntime() {
${imports}
}
`);
}

function validateDocument(document) {
  const issues = [];
  if (includePattern.test(document)) issues.push('Unresolved include marker remains in generated index.');
  includePattern.lastIndex = 0;
  const ids = [...document.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  const duplicateIds = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
  if (duplicateIds.length) issues.push(`Duplicate HTML IDs: ${duplicateIds.join(', ')}`);
  const pages = [...document.matchAll(/\bdata-page="([^"]+)"/g)].map(match => match[1]);
  const expectedPages = manifest.routes.map(route => route.id);
  if (pages.length !== expectedPages.length) issues.push(`Expected ${expectedPages.length} routed pages, generated ${pages.length}.`);
  for (const route of expectedPages) {
    if (pages.filter(page => page === route).length !== 1) issues.push(`Route ${route} must appear exactly once.`);
  }
  if ((document.match(/id="map"/g) || []).length !== 1) issues.push('Generated app must contain exactly one #map element.');
  if (!document.includes('type="module" src="apps/web/src/main.js?v=0.91"')) issues.push('Generated app is missing the modular bootstrap entry.');
  if (/<script\s+src="(?:i18n|data|js)\//.test(document)) issues.push('Generated app must not hand-maintain local runtime script tags.');

  const visualPolicy = manifest.visualPolicy || {};
  if (visualPolicy.allowRouteSpecificBackgrounds === false) {
    const routeTags = [...document.matchAll(/<section\b[^>]*\bdata-page="[^"]+"[^>]*>/g)].map(match => match[0]);
    const routeArtTags = routeTags.filter(tag => /--page-art|background(?:-image)?\s*:|assets\/art\//i.test(tag));
    if (routeArtTags.length) issues.push('Route-specific background art is forbidden by apps/web/app-manifest.json.');
    if (/--page-art/.test(document)) issues.push('Retired --page-art declarations remain in generated HTML.');
  }

  const approvedBackgroundRoot = visualPolicy.approvedGlobalBackgroundRoot;
  if (approvedBackgroundRoot) {
    const picture = document.match(/<picture\b[^>]*class="[^"]*site-background[^"]*"[^>]*>[\s\S]*?<\/picture>/)?.[0] || '';
    if (!picture) issues.push('Approved global site-background picture is missing.');
    const refs = [...picture.matchAll(/(?:src|srcset)="([^"]+)"/g)]
      .flatMap(match => match[1].split(',').map(part => part.trim().split(/\s+/)[0]).filter(Boolean));
    if (!refs.length) issues.push('Approved global site-background picture has no image references.');
    const outsidePolicy = refs.filter(reference => !reference.startsWith(approvedBackgroundRoot));
    if (outsidePolicy.length) issues.push(`Global background references outside approved root: ${outsidePolicy.join(', ')}`);
  }
  if (issues.length) throw new Error(issues.join('\n'));
}

const generated = {
  'index.html': normalize(`<!-- GENERATED FILE. Edit apps/web/index.template.html and fragment sources, then run node tools/build-app.mjs. -->\n${render(manifest.entryTemplate)}`),
  'data/app-route-registry.js': generatedRouteRegistry(),
  'apps/web/src/generated/runtime-loader.js': generatedRuntimeLoader()
};
validateDocument(generated['index.html']);

const report = {
  schemaVersion: 1,
  applicationVersion: manifest.applicationVersion,
  generatedAtUtc: null,
  routeCount: manifest.routes.length,
  shellFragmentCount: manifest.shellFragments.length,
  runtimeModuleCount: manifest.runtimeModules.length,
  outputs: Object.fromEntries(Object.entries(generated).map(([relative, value]) => [relative, { sha256: hash(value), bytes: Buffer.byteLength(value) }]))
};
generated['apps/web/src/generated/build-report.json'] = `${JSON.stringify(report, null, 2)}\n`;

let drift = false;
for (const [relative, value] of Object.entries(generated)) {
  const absolute = path.join(root, relative);
  if (checkOnly) {
    const existing = fs.existsSync(absolute) ? fs.readFileSync(absolute, 'utf8') : null;
    if (existing !== value) {
      console.error(`Generated source drift: ${relative}`);
      drift = true;
    }
  } else {
    fs.mkdirSync(path.dirname(absolute), { recursive: true });
    fs.writeFileSync(absolute, value);
  }
}
if (drift) process.exit(1);
if (!checkOnly) console.log(`Built modular application entry: ${manifest.routes.length} routes, ${manifest.runtimeModules.length} runtime modules.`);
else console.log('Generated application sources are current.');
