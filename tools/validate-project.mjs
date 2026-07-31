import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const issues = [];
const read = relative => fs.readFileSync(path.join(root, relative), 'utf8');
const exists = relative => fs.existsSync(path.join(root, relative));

// Operational and generated trees are deliberately outside repository-content QA.
// Backups contain intentional historical duplicates and must never be treated as live payload.
const ignoredValidationPrefixes = [
  '.patch-backups/',
  '.art-intake-backups/',
  'node_modules/',
  'dist/',
  'archive/',
  'art-packs/source-packages/'
];
const isIgnoredValidationPath = relative => {
  const normalized = relative.replaceAll('\\', '/').replace(/^\.\//, '');
  return ignoredValidationPrefixes.some(prefix =>
    normalized === prefix.slice(0, -1) || normalized.startsWith(prefix)
  );
};


// AVIF fallback validation.
// Some Linux Pillow builds omit AVIF. AVIF integrity and dimensions are checked
// directly from the ISO-BMFF container so valid browser assets are not rejected.
const inspectAvif = absolute => {
  const buffer = fs.readFileSync(absolute);
  if (buffer.length < 24 || buffer.toString('ascii', 4, 8) !== 'ftyp') {
    throw new Error('invalid AVIF/ISO-BMFF header');
  }
  const brands = buffer.subarray(8, Math.min(buffer.length, 96)).toString('ascii');
  if (!/(?:avif|avis|mif1|miaf)/.test(brands)) {
    throw new Error('AVIF-compatible brand missing');
  }
  for (let index = 0; index <= buffer.length - 16; index += 1) {
    if (buffer.toString('ascii', index, index + 4) !== 'ispe') continue;
    const width = buffer.readUInt32BE(index + 8);
    const height = buffer.readUInt32BE(index + 12);
    if (width > 0 && height > 0 && width < 100000 && height < 100000) return [width, height];
  }
  throw new Error('AVIF spatial-properties box (ispe) missing');
};

const validateMixedImageDimensions = (items, label) => {
  const errors = [];
  const pillowItems = {};
  for (const [absolute, expected] of Object.entries(items)) {
    if (/\.avif$/i.test(absolute)) {
      try {
        const actual = inspectAvif(absolute);
        if (actual[0] !== expected[0] || actual[1] !== expected[1]) {
          errors.push(`${absolute}: ${actual.join('x')} != ${expected.join('x')}`);
        }
      } catch (error) { errors.push(`${absolute}: ${error.message}`); }
    } else pillowItems[absolute] = expected;
  }
  if (Object.keys(pillowItems).length) {
    const script = `import json,sys\nfrom PIL import Image\nerrors=[]\nfor p,size in json.loads(sys.argv[1]).items():\n try:\n  im=Image.open(p); im.load()\n  if list(im.size)!=size: errors.append(f'{p}: {im.size} != {tuple(size)}')\n except Exception as e: errors.append(f'{p}: {e}')\nprint(chr(10).join(errors))`;
    try {
      const output = execFileSync('python3', ['-c', script, JSON.stringify(pillowItems)], { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 }).trim();
      if (output) errors.push(output);
    } catch (error) { errors.push(error.message); }
  }
  if (errors.length) issues.push(`${label}: ${errors.join('\n')}`);
};

const validateMixedImageDecode = (absoluteFiles, label) => {
  const errors = [];
  const pillowFiles = [];
  for (const absolute of absoluteFiles) {
    if (/\.avif$/i.test(absolute)) {
      try { inspectAvif(absolute); }
      catch (error) { errors.push(`${absolute}: ${error.message}`); }
    } else pillowFiles.push(absolute);
  }
  if (pillowFiles.length) {
    const script = `import json,sys\nfrom PIL import Image\nerrors=[]\nfor p in json.loads(sys.argv[1]):\n try:\n  im=Image.open(p); im.load()\n except Exception as e: errors.append(f'{p}: {e}')\nprint(chr(10).join(errors))`;
    try {
      const output = execFileSync('python3', ['-c', script, JSON.stringify(pillowFiles)], { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 }).trim();
      if (output) errors.push(output);
    } catch (error) { errors.push(error.message); }
  }
  if (errors.length) issues.push(`${label}: ${errors.join('\n')}`);
};

const jsFiles = [
  'apps/web/src/main.js', 'apps/web/src/generated/runtime-loader.js',
  'data/app-route-registry.js', 'js/app/event-bus.js', 'js/app/route-lifecycle.js', 'js/app/runtime-transport.js',
  'i18n.js', 'js/config.js', 'data/atlas-canon.js', 'data/map-foundation-data.js',
  'js/map-style.js', 'js/map-layers.js', 'js/compass.js', 'data/character-card-schema.js',
  'js/map-runtime.js', 'data/zone-navigation.js', 'data/zone-art-registry.js', 'js/atlas-page.js', 'js/character-card.js', 'js/resource-hud.js', 'js/shell.js'
];

for (const file of jsFiles) {
  try { execFileSync(process.execPath, ['--check', path.join(root, file)], { stdio: 'pipe' }); }
  catch (error) { issues.push(`${file} failed JavaScript syntax validation.`); }
}

const html = read('index.html');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
const duplicateIds = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
if (duplicateIds.length) issues.push(`Duplicate HTML IDs: ${duplicateIds.join(', ')}.`);

const pages = new Set([...html.matchAll(/data-page="([^"]+)"/g)].map(match => match[1]));
const routes = new Set([...html.matchAll(/data-route="([^"]+)"/g)].map(match => match[1]));
for (const route of routes) if (!pages.has(route)) issues.push(`Navigation route has no page: ${route}.`);
for (const required of ['home', 'atlas', 'dossiers']) if (!pages.has(required)) issues.push(`Required page is missing: ${required}.`);

if ((html.match(/id="map"/g) || []).length !== 1) issues.push('The project must contain exactly one #map element.');
const atlasCss = read('styles/atlas-page.css');
if (!/\.atlas-stage\s*>\s*#map\s*\{[^}]*position:\s*absolute[^}]*width:\s*100%[^}]*height:\s*100%/s.test(atlasCss)) {
  issues.push('The Atlas map viewport contract is missing or incomplete.');
}

const localHtmlRefs = [...html.matchAll(/\b(?:src|href)="((?!https?:|data:|#)[^"]+)"/g)].map(match => match[1]);
for (const match of html.matchAll(/\bsrcset="([^"]+)"/g)) {
  for (const candidate of match[1].split(',')) {
    const reference = candidate.trim().split(/\s+/)[0];
    if (reference && !/^(?:https?:|data:|#)/.test(reference)) localHtmlRefs.push(reference);
  }
}
for (const reference of localHtmlRefs) {
  const cleaned = reference.split(/[?#]/)[0];
  if (cleaned && !exists(cleaned)) issues.push(`Missing HTML reference: ${reference}.`);
}

for (const cssFile of fs.readdirSync(path.join(root, 'styles')).filter(file => file.endsWith('.css'))) {
  const source = read(`styles/${cssFile}`);
  if ((source.match(/\{/g) || []).length !== (source.match(/\}/g) || []).length) issues.push(`${cssFile} has unbalanced braces.`);
  for (const match of source.matchAll(/url\((?:['"])?([^)'"\s]+)(?:['"])?\)/g)) {
    const reference = match[1];
    if (/^(?:data:|https?:|#)/.test(reference)) continue;
    const resolved = path.normalize(path.join('styles', path.dirname(cssFile), reference)).replaceAll('\\', '/');
    if (!exists(resolved)) issues.push(`Missing CSS asset from ${cssFile}: ${reference}.`);
  }
}

const dossierAssets = [
  'assets/dossier/chassis.svg',
  'assets/dossier/paper-base.svg',
  'assets/dossier/ledger-overlay.svg',
  'assets/dossier/portrait-mask.svg',
  'assets/dossier/portrait-ink-frame.svg',
  'assets/dossier/occult-diagram.svg',
  'assets/dossier/chart-grid.svg',
  'assets/dossier/master/character-card-master.svg',
  'assets/dossier/README.md',
  'assets/dossier/manifest.json'
];
for (const asset of dossierAssets) if (!exists(asset)) issues.push(`Character-card asset missing: ${asset}.`);

const backgroundManifestPath = 'assets/backgrounds/new-york/manifest.json';
if (!exists(backgroundManifestPath)) issues.push(`Background manifest missing: ${backgroundManifestPath}.`);
let backgroundManifest = { variants: [] };
try { backgroundManifest = JSON.parse(read(backgroundManifestPath)); }
catch (error) { issues.push(`Background manifest is invalid JSON: ${error.message}`); }

const shellArtAssets = backgroundManifest.variants.flatMap(variant =>
  Object.values(variant.files || {}).map(file => `assets/backgrounds/new-york/${file}`)
);
for (const asset of shellArtAssets) if (!exists(asset)) issues.push(`Shell background asset missing: ${asset}.`);


const zoneArtManifestPath = 'assets/zones/greenwich-village/manifest.json';
if (!exists(zoneArtManifestPath)) issues.push(`Zone-art manifest missing: ${zoneArtManifestPath}.`);
let zoneArtManifest = { variants: [], canonicalAtlasBinding: {} };
try { zoneArtManifest = JSON.parse(read(zoneArtManifestPath)); }
catch (error) { issues.push(`Zone-art manifest is invalid JSON: ${error.message}`); }
const zoneArtFiles = [];
for (const variant of zoneArtManifest.variants || []) {
  for (const file of Object.values(variant.files || {})) {
    const relative = `assets/zones/greenwich-village/${file}`;
    zoneArtFiles.push({ relative, dimensions: variant.dimensions });
    if (!exists(relative)) issues.push(`Zone-art derivative missing: ${relative}.`);
  }
}
const expectedZoneArtDimensions = Object.fromEntries(zoneArtFiles.map(item => [path.join(root, item.relative), item.dimensions]));
validateMixedImageDimensions(expectedZoneArtDimensions, 'Zone-art dimension/decode validation');
if (zoneArtManifest.canonicalAtlasBinding?.zoneId !== 'Z02' || zoneArtManifest.canonicalAtlasBinding?.anchorKey !== 'reference.nyuWashingtonSquare') {
  issues.push('Greenwich Village artwork is not bound to canonical Z02 / NYU Washington Square.');
}
if (!read('data/zone-art-registry.js').includes('reference.nyuWashingtonSquare') || !read('data/zone-art-registry.js').includes('greenwich-village')) {
  issues.push('Runtime zone-art registry is missing the Greenwich Village binding.');
}
if (!html.includes('id="drawerArtwork"') || !read('js/atlas-page.js').includes('renderArtwork')) {
  issues.push('Atlas zone-art drawer integration is missing.');
}
if (!read('js/map-layers.js').includes('ql-zone-art-reference-ring')) {
  issues.push('Atlas art-enabled anchor ring is missing.');
}

const expectedBackgroundDimensions = {};
for (const variant of backgroundManifest.variants) {
  for (const file of Object.values(variant.files || {})) {
    expectedBackgroundDimensions[`assets/backgrounds/new-york/${file}`] = variant.dimensions;
  }
}
const absoluteBackgroundDimensions = Object.fromEntries(Object.entries(expectedBackgroundDimensions).map(([key, value]) => [path.join(root, key), value]));
validateMixedImageDimensions(absoluteBackgroundDimensions, 'Responsive background dimensions');

const occultManifestPath = 'assets/occult/manifest.json';
if (!exists(occultManifestPath)) issues.push(`Occult asset manifest missing: ${occultManifestPath}.`);
let occultManifest = { assets: [] };
try { occultManifest = JSON.parse(read(occultManifestPath)); }
catch (error) { issues.push(`Occult asset manifest is invalid JSON: ${error.message}`); }
for (const asset of occultManifest.assets || []) {
  const relative = `assets/occult/${asset.file}`;
  if (!exists(relative)) issues.push(`Occult asset missing: ${relative}.`);
  if (asset.id !== 'ouroboros-emblem' && !html.includes(path.basename(asset.file)) && !read('styles/shell.css').includes(path.basename(asset.file)) && !read('styles/home.css').includes(path.basename(asset.file))) {
    issues.push(`Occult asset is listed but not connected to HTML/CSS: ${relative}.`);
  }
}
try {
  const expected = Object.fromEntries((occultManifest.assets || []).map(asset => [path.join(root, 'assets/occult', asset.file), asset.dimensions]));
  const script = `import json,sys
from PIL import Image
items=json.loads(sys.argv[1])
errors=[]
for path,size in items.items():
 im=Image.open(path)
 if list(im.size)!=size: errors.append(f'{path}: {im.size} != {tuple(size)}')
 if im.mode not in ('RGBA','LA','P'): errors.append(f'{path}: no alpha-capable mode ({im.mode})')
 elif im.mode in ('RGBA','LA') and im.getchannel('A').getextrema()[0] != 0: errors.append(f'{path}: transparent background missing')
print(chr(10).join(errors))`;
  const output = execFileSync('python3', ['-c', script, JSON.stringify(expected)], { encoding: 'utf8' }).trim();
  if (output) issues.push(`Occult asset validation: ${output}`);
} catch (error) { issues.push(`Occult asset dimension/alpha check failed: ${error.message}`); }



// Ouroboros rendering contract: the transparent asset must not be placed on a synthetic circular plate.
const ouroboros = (occultManifest.assets || []).find(asset => asset.id === 'ouroboros-emblem');
if (!ouroboros) issues.push('Ouroboros manifest record is missing.');
else {
  for (const reference of ouroboros.runtimeVariants || []) {
    if (!exists(`assets/occult/${reference}`)) issues.push(`Ouroboros runtime variant missing: ${reference}.`);
  }
  if (exists('assets/occult/symbols/ouroboros-emblem-1024.png') || exists('assets/occult/symbols/ouroboros-emblem-1024.webp')) {
    issues.push('Unused 1024-pixel ouroboros runtime derivative is still present.');
  }
}
try {
  const variants = (ouroboros?.runtimeVariants || []).map(reference => path.join(root, 'assets/occult', reference));
  const script = `import json,sys\nfrom PIL import Image\nerrors=[]\nfor p in json.loads(sys.argv[1]):\n im=Image.open(p).convert('RGBA')\n a=im.getchannel('A')\n pts=[(0,0),(im.width-1,0),(0,im.height-1),(im.width-1,im.height-1),(im.width//2,im.height//2)]\n if any(a.getpixel(pt)!=0 for pt in pts): errors.append(f'{p}: center/corner alpha regression')\nprint(chr(10).join(errors))`;
  const output = execFileSync('python3', ['-c', script, JSON.stringify(variants)], { encoding: 'utf8' }).trim();
  if (output) issues.push(`Ouroboros transparency validation: ${output}`);
} catch (error) { issues.push(`Ouroboros transparency check failed: ${error.message}`); }



// v0.70 sidebar resource-HUD contract.
const resourceHudManifestPath = 'assets/ui/resource-hud/manifest.json';
if (!exists(resourceHudManifestPath)) issues.push(`Resource HUD manifest missing: ${resourceHudManifestPath}.`);
let resourceHudManifest = { assets: [] };
try { resourceHudManifest = JSON.parse(read(resourceHudManifestPath)); }
catch (error) { issues.push(`Resource HUD manifest is invalid JSON: ${error.message}`); }
const resourceHudExpected = {};
for (const asset of resourceHudManifest.assets || []) {
  if (!asset.transparent) issues.push(`Resource HUD asset is not marked transparent: ${asset.id}.`);
  for (const reference of Object.values(asset.files || {})) {
    const relative = `assets/ui/resource-hud/${reference}`;
    if (!exists(relative)) issues.push(`Resource HUD asset missing: ${relative}.`);
    resourceHudExpected[path.join(root, relative)] = asset.dimensions;
  }
}
try {
  const script = `import json,sys\nfrom PIL import Image\nerrors=[]\nfor p,size in json.loads(sys.argv[1]).items():\n try:\n  im=Image.open(p).convert('RGBA'); im.load()\n  if list(im.size)!=size: errors.append(f'{p}: {im.size} != {tuple(size)}')\n  if im.getchannel('A').getextrema()[0] != 0: errors.append(f'{p}: transparent background missing')\n except Exception as e: errors.append(f'{p}: {e}')\nprint(chr(10).join(errors))`;
  const output = execFileSync('python3', ['-c', script, JSON.stringify(resourceHudExpected)], { encoding: 'utf8' }).trim();
  if (output) issues.push(`Resource HUD asset validation: ${output}`);
} catch (error) { issues.push(`Resource HUD dimension/alpha check failed: ${error.message}`); }
const resourceHudCss = read('styles/resource-hud.css');
const resourceHudJs = read('js/resource-hud.js');
if (!/id="resourceHud"/.test(html) || !/class="sidebar-resource-hud"/.test(html)) issues.push('Sidebar resource HUD markup is missing.');
if (/class="operator-card"/.test(html)) issues.push('Retired operator card is still rendered.');
if (!/resource-hud-compass/.test(html) || !/compass-composite-512\.webp/.test(html)) issues.push('Resource HUD does not reuse the approved responsive compass.');
if ((html.match(/data-soul-slot=/g) || []).length !== 5) issues.push('Resource HUD must contain exactly five Soul Point sockets.');
for (const name of ['health', 'mana', 'stamina']) {
  if (!html.includes(`data-resource-meter="${name}"`)) issues.push(`Resource HUD meter missing: ${name}.`);
}
for (const name of ['insight', 'ciphers', 'ledgerCoins', 'reputation']) {
  if (!html.includes(`data-resource-value="${name}"`)) issues.push(`Resource HUD secondary value missing: ${name}.`);
}
if (!/resource-hud-bar-overlay/.test(resourceHudCss)
  || !/reservoir-cloud-volume-286x32\.webp/.test(resourceHudCss)
  || !/reservoir-depth-volume-286x32\.webp/.test(resourceHudCss)
  || !/reservoir-glass-highlight-286x32\.webp/.test(resourceHudCss)
  || !/ql-reservoir-cloud-drift/.test(resourceHudCss)) {
  issues.push('Resource HUD translucent reservoir material is missing or incomplete.');
}
if (!resourceHudManifest.materialSystem || resourceHudManifest.materialSystem.id !== 'translucent-reservoir-v1') {
  issues.push('Resource HUD translucent reservoir material manifest is missing.');
}
if ((resourceHudManifest.assets || []).some(asset => /^(health|mana|stamina)-liquid-/.test(asset.id))) {
  issues.push('Retired per-resource flat liquid assets are still declared in the Resource HUD manifest.');
}
if (!/prefers-reduced-motion/.test(resourceHudCss)) issues.push('Resource HUD reduced-motion handling is missing.');
if (!/root\.resourceHud/.test(resourceHudJs) || !/quietledger:resourceschange/.test(resourceHudJs)) issues.push('Resource HUD runtime API is missing.');
if (!html.includes('styles/resource-hud.css') || !read('apps/web/app-manifest.json').includes('js/resource-hud.js')) issues.push('Resource HUD CSS/JavaScript is not connected to the generated application graph.');
if (!exists('art-source/ui/resource-hud/manifest.json')) issues.push('Resource HUD archival source manifest is missing.');

const compassManifestPath = 'assets/compass/manifest.json';
if (!exists(compassManifestPath)) issues.push(`Compass manifest missing: ${compassManifestPath}.`);
let compassManifest = { layers: {} };
try { compassManifest = JSON.parse(read(compassManifestPath)); }
catch (error) { issues.push(`Compass manifest is invalid JSON: ${error.message}`); }
const compassRuntimeFiles = [];
for (const [layerName, layer] of Object.entries(compassManifest.layers || {})) {
  if (!layer.transparent) issues.push(`Compass layer is not marked transparent: ${layerName}.`);
  for (const reference of [...Object.values(layer.files?.png || {}), ...Object.values(layer.files?.webp || {})]) {
    if (layerName !== 'composite') compassRuntimeFiles.push(reference);
    const relative = `assets/compass/${reference}`;
    if (!exists(relative)) issues.push(`Compass asset missing: ${relative}.`);
  }
}
for (const reference of compassRuntimeFiles) {
  if (!html.includes(path.basename(reference))) issues.push(`Compass runtime asset is not connected to HTML: ${reference}.`);
}
if (!/class="compass-rose"/.test(html) || !/compass-rotor-layer/.test(html)) issues.push('Layered compass HTML is missing.');
try {
  const expected = {};
  for (const layer of Object.values(compassManifest.layers || {})) {
    for (const [reference, detail] of Object.entries(layer.validation || {})) {
      if (!reference.startsWith('png/') && !reference.startsWith('webp/')) continue;
      expected[path.join(root, 'assets/compass', reference)] = detail.dimensions;
    }
  }
  const script = `import json,sys\nfrom PIL import Image\nitems=json.loads(sys.argv[1])\nerrors=[]\nfor path,size in items.items():\n im=Image.open(path).convert('RGBA')\n if list(im.size)!=size: errors.append(f'{path}: {im.size} != {tuple(size)}')\n if im.getchannel('A').getextrema()[0] != 0: errors.append(f'{path}: transparent background missing')\nprint(chr(10).join(errors))`;
  const output = execFileSync('python3', ['-c', script, JSON.stringify(expected)], { encoding: 'utf8' }).trim();
  if (output) issues.push(`Compass asset validation: ${output}`);
} catch (error) { issues.push(`Compass dimension/alpha check failed: ${error.message}`); }

const wordmarkManifestPath = 'assets/wordmarks/manifest.json';
if (!exists(wordmarkManifestPath)) issues.push(`Wordmark manifest missing: ${wordmarkManifestPath}.`);
let wordmarkManifest = { assets: [] };
try { wordmarkManifest = JSON.parse(read(wordmarkManifestPath)); }
catch (error) { issues.push(`Wordmark manifest is invalid JSON: ${error.message}`); }
const wordmarkFiles = [];
if (wordmarkManifest.source?.file) wordmarkFiles.push(wordmarkManifest.source.file);
for (const asset of wordmarkManifest.assets || []) {
  if (!asset.transparent) issues.push(`Wordmark is not marked transparent: ${asset.title}.`);
  const files = asset.files || {};
  for (const reference of [files.master_native, files.master_2x, ...Object.values(files.png || {}), ...Object.values(files.webp || {})]) {
    if (reference) wordmarkFiles.push(reference);
  }
}
for (const reference of wordmarkFiles) {
  const relative = `assets/wordmarks/${reference}`;
  if (!exists(relative)) issues.push(`Wordmark asset missing: ${relative}.`);
}
for (const asset of wordmarkManifest.assets || []) {
  const runtimeNames = [...Object.values(asset.files?.png || {}), ...Object.values(asset.files?.webp || {})].map(reference => path.basename(reference));
  if (!runtimeNames.some(name => html.includes(name))) issues.push(`Wordmark is not connected to HTML: ${asset.title}.`);
}
try {
  const expected = {};
  for (const asset of wordmarkManifest.assets || []) {
    for (const [reference, detail] of Object.entries(asset.validation || {})) {
      expected[path.join(root, 'assets/wordmarks', reference)] = detail.dimensions;
    }
  }
  const script = `import json,sys\nfrom PIL import Image\nitems=json.loads(sys.argv[1])\nerrors=[]\nfor path,size in items.items():\n im=Image.open(path).convert('RGBA')\n if list(im.size)!=size: errors.append(f'{path}: {im.size} != {tuple(size)}')\n if im.getchannel('A').getextrema()[0] != 0: errors.append(f'{path}: transparent background missing')\nprint(chr(10).join(errors))`;
  const output = execFileSync('python3', ['-c', script, JSON.stringify(expected)], { encoding: 'utf8' }).trim();
  if (output) issues.push(`Wordmark asset validation: ${output}`);
} catch (error) { issues.push(`Wordmark dimension/alpha check failed: ${error.message}`); }

const compassRuntime = read('js/compass.js');
if (!/Math\.atan2\(dy, dx\)/.test(compassRuntime)) issues.push('Compass cursor-heading calculation is missing.');
if (!/compass\.getBoundingClientRect\(\)/.test(compassRuntime)) issues.push('Compass pivot geometry is not read for cursor tracking.');
if (!/pointerRelativeAngle/.test(compassRuntime) || !/cursorAbsoluteAngle/.test(compassRuntime)) issues.push('Compass cursor/map-bearing reconciliation contract is missing.');
if (!/shortestAngle\(state\.currentAngle/.test(compassRuntime)) issues.push('Compass shortest-path cursor interpolation is missing.');
if (!/const damping = \(response, deltaSeconds\) => 1 - Math\.exp/.test(compassRuntime)) issues.push('v0.65 time-based compass damping is missing.');
if (!/width:\s*clamp\(184px,\s*14\.6vw,\s*248px\)/.test(read('styles/ornament.css'))) issues.push('v0.65 reduced compass footprint is missing.');
if (!/id="atlasZoneAvailability">20 \/ 20 AVAILABLE/.test(html) || !/zoneIndex\.available/.test(read('js/atlas-page.js'))) issues.push('Zone availability footer or localized runtime count is missing.');
if (/CALIBRATION INDEX|TWENTY ZONES|Select a pressure profile to focus/.test(html.match(/<aside aria-label="Canonical Zone index"[\s\S]*?<\/aside>/)?.[0] || '')) issues.push('Retired Zone-index header copy remains.');
if (!/data-i18n="zoneIndex.title">ATLAS INDEX/.test(html)) issues.push('The compact Atlas Index title is missing.');
const zoneNavigationRuntime = read('data/zone-navigation.js');
const atlasPageRuntime = read('js/atlas-page.js');
const mapLayersRuntime = read('js/map-layers.js');
for (const id of ['z02-columbia','z02-nyu','z02-fordham','z02-new-school']) if (!zoneNavigationRuntime.includes(id)) issues.push(`v0.67 university location missing: ${id}.`);
if (!/locationsForZone/.test(zoneNavigationRuntime) || !/resolveLocation/.test(zoneNavigationRuntime)) issues.push('v0.67 location registry API is missing.');
if (!/zone-index-locations/.test(atlasPageRuntime) || !/selectZoneOverview/.test(atlasPageRuntime) || !/selectZoneLocation/.test(atlasPageRuntime)) issues.push('v0.67 hierarchical Atlas Index runtime is missing.');
for (const layer of ['ql-university-campus-rings','ql-university-campus-centers','ql-university-campus-names']) if (!mapLayersRuntime.includes(layer)) issues.push(`v0.67 campus map layer missing: ${layer}.`);
if (!/CUNY system/.test(zoneNavigationRuntime) || !/DISTRIBUTED INSTITUTIONAL ANCHOR/.test(zoneNavigationRuntime)) issues.push('CUNY distributed-anchor distinction is missing.');
if (/function renderZoneRecord\(zone\) \{\s*renderZoneRecord\(zone\)/s.test(atlasPageRuntime)) issues.push('Recursive renderZoneRecord regression detected.');
if (!/\['all', \['==', \['get', 'importance'\], importance\], \['!=', \['get', 'zoneId'\], 'Z02'\]\]/.test(mapLayersRuntime)) issues.push('Generic reference layers still duplicate Z02 campus markers.');


const shellCss = read('styles/shell.css');
if (!/class="site-background"/.test(html)) issues.push('Responsive picture background is missing from HTML.');
for (const file of shellArtAssets) {
  const name = path.basename(file);
  if (!html.includes(name)) issues.push(`Responsive background is not bound in HTML: ${file}.`);
}
if (!/\.site-background\s*\{[^}]*position:\s*fixed/s.test(shellCss)) issues.push('Global picture background positioning contract is missing.');
if (!/\.game-sidebar\s*\{[^}]*backdrop-filter:/s.test(shellCss)) issues.push('Sidebar translucency contract is missing.');

const masterSvg = read('assets/dossier/master/character-card-master.svg');
if (!/viewBox="0 0 2048 2800"/.test(masterSvg)) issues.push('Character-card master is not 2048×2800.');
if (/(ELIAS|NAME|OCCUPATION|AFFILIATION|INFLUENCE|NOTORIETY)/i.test(masterSvg)) issues.push('Character-card master contains baked information labels.');

try {
  const context = { window: { QuietLedger: {} } };
  vm.createContext(context);
  vm.runInContext(read('data/atlas-canon.js'), context);
  const canonIssues = context.window.QuietLedger.canon?.validate?.() || ['Canon registry did not initialize.'];
  issues.push(...canonIssues.map(issue => `Canon: ${issue}`));
  if (context.window.QuietLedger.canon?.zones?.length !== 20) issues.push('Canon registry must contain exactly 20 Zones.');
} catch (error) {
  issues.push(`Canon registry execution failed: ${error.message}`);
}

try {
  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(read('data/character-card-schema.js'), context);
  const registry = context.window.QuietLedgerCharacterCards;
  if (!registry) issues.push('Character-card schema did not initialize.');
  else {
    if (!Array.isArray(registry.sample?.fields) || registry.sample.fields.length < 1) issues.push('Character-card sample has no flexible fields.');
    const idsSeen = new Set();
    for (const field of registry.sample.fields) {
      if (idsSeen.has(field.id)) issues.push(`Duplicate character-card field ID: ${field.id}.`);
      idsSeen.add(field.id);
      if (!registry.regions.includes(field.region)) issues.push(`Invalid character-card region: ${field.region}.`);
      if (!registry.fieldTypes.includes(field.type)) issues.push(`Invalid character-card field type: ${field.type}.`);
    }
  }
} catch (error) {
  issues.push(`Character-card schema execution failed: ${error.message}`);
}

if (/archive-board|ledger-spine|board-panel/.test(html)) issues.push('Retired Archive Board structure remains in the new shell.');

// Home release-ledger contract.
const homeCss = read('styles/home.css');
const homeSection = html.match(/<section[^>]*data-page="home"[\s\S]*?<\/section>/)?.[0] || '';
if (!/class="home-release-frame"/.test(homeSection) || !/class="release-ledger"/.test(homeSection)) {
  issues.push('Home release-ledger structure is missing.');
}
if ((homeSection.match(/class="release-card/g) || []).length < 8) issues.push('Home version archive is unexpectedly incomplete.');
if (!/v0\.54/.test(homeSection) || !/Withdrawn Build/.test(homeSection)) issues.push('Withdrawn v0.54 is missing from the public version record.');
if (/activity-card|data-countdown/.test(homeSection) || /\.activity-/.test(homeCss)) issues.push('Retired Home activity-card implementation remains after the release-ledger rebuild.');
if (!/width:\s*min\(900px,\s*100%\)/.test(homeCss) || !/grid-template-columns:\s*1fr/.test(homeCss)) {
  issues.push('Home release ledger does not preserve the centered single-column responsive contract.');
}


// v0.62 Zone navigator and Zone → physical-location hierarchy.
const navigationSource = read('data/zone-navigation.js');
const navigationZoneIds = [...navigationSource.matchAll(/zoneId:\s*'(Z\d{2})'/g)].map(match => match[1]);
if (new Set(navigationZoneIds).size !== 20) issues.push('Zone navigation registry must preload exactly 20 unique Zones.');
for (const zoneId of Array.from({ length: 20 }, (_, index) => `Z${String(index + 1).padStart(2, '0')}`)) {
  if (!navigationZoneIds.includes(zoneId)) issues.push(`Zone navigation target missing: ${zoneId}.`);
}
for (const id of ['atlasZoneIndex', 'atlasZoneList', 'atlasZoneIndexToggle', 'drawerLocation', 'drawerLocationName', 'drawerNarrative']) {
  if (!html.includes(`id="${id}"`)) issues.push(`v0.62 Atlas hierarchy element missing: ${id}.`);
}
if (!read('js/atlas-page.js').includes('selectZone') || !read('js/atlas-page.js').includes('map.flyTo')) {
  issues.push('Twenty-Zone direct focus behavior is missing.');
}
if (!/height:\s*clamp\([^;]+\);[\s\S]*object-fit:\s*cover/.test(atlasCss)) {
  issues.push('Washington Square drawer crop no longer has an explicit bounded image viewport.');
}
const drawerArtFiles = [
  'assets/zones/greenwich-village/webp/washington-square-drawer-640x360.webp',
  'assets/zones/greenwich-village/webp/washington-square-drawer-960x540.webp',
  'assets/zones/greenwich-village/webp/washington-square-drawer-1440x810.webp',
  'assets/zones/greenwich-village/avif/washington-square-drawer-640x360.avif',
  'assets/zones/greenwich-village/avif/washington-square-drawer-960x540.avif',
  'assets/zones/greenwich-village/avif/washington-square-drawer-1440x810.avif',
  'assets/zones/greenwich-village/jpg/washington-square-drawer-1440x810.jpg'
];
for (const asset of drawerArtFiles) if (!exists(asset)) issues.push(`Dedicated Atlas drawer crop missing: ${asset}.`);



// v0.63 compass-direction and Atlas typography contracts.
try {
  const rotorPath = path.join(root, 'assets/compass/png/compass-rotor-1024.png');
  const script = `from PIL import Image\nimport json,sys\nim=Image.open(sys.argv[1]).convert('RGBA')\nregions={'north':(380,0,644,360),'east':(664,380,1024,644),'west':(0,380,360,644),'south':(380,664,644,1024)}\nout={}\nfor name,box in regions.items():\n c=0\n pixels=getattr(im.crop(box),'get_flattened_data',im.crop(box).getdata)()
 for r,g,b,a in pixels:\n  if a>20 and r>70 and r-g>38 and r-b>25 and g<110: c+=1\n out[name]=c\nprint(json.dumps(out))`;
  const counts = JSON.parse(execFileSync('python3', ['-c', script, rotorPath], { encoding: 'utf8' }));
  if (counts.north < 3000 || counts.east > 120 || counts.west > 120 || counts.south > 120) {
    issues.push(`Compass directional colour hierarchy regressed: ${JSON.stringify(counts)}.`);
  }
} catch (error) { issues.push(`Compass directional-colour validation failed: ${error.message}`); }
if (!/\.zone-index-copy b\s*\{[\s\S]*font-size:\s*13\.5px/.test(atlasCss)) {
  issues.push('Zone index names are not using the v0.64 compact editorial typography contract.');
}
if (!/linear-gradient\(180deg,\s*rgba\(6,11,17,\.488\),\s*rgba\(4,8,13,\.272\)\)/.test(atlasCss)) {
  issues.push('v0.64 Zone-index transparency contract is missing.');
}
if (html.includes('id="atlasDrawerTab"') || html.includes('ZONE FILE') || read('js/atlas-page.js').includes('atlasDrawerTab')) {
  issues.push('The retired Zone File tab or its JavaScript dependency is still present.');
}
if (!/width:\s*clamp\(244px,\s*16vw,\s*282px\)/.test(atlasCss) || !/min-height:\s*48px/.test(atlasCss)) {
  issues.push('v0.64 compact Zone-index geometry contract is missing.');
}
if (!/\.drawer-prose p\s*\{[\s\S]*15\.5px\/1\.64\s+var\(--ql-font-editorial\)/.test(atlasCss)) {
  issues.push('Zone dossier narrative typography contract is missing.');
}

const standalonePath = path.join(root, 'dist/index.html');
const standaloneReportPath = path.join(root, 'dist/build-report.json');
if (fs.existsSync(standalonePath)) {
  const standalone = fs.readFileSync(standalonePath, 'utf8');
  const bundleMatch = standalone.match(/<script data-build="standalone-preview">([\s\S]*?)<\/script>/);
  if (!bundleMatch) issues.push('Standalone preview is missing its embedded runtime bundle.');
  else {
    try { new vm.Script(bundleMatch[1]); }
    catch (error) { issues.push(`Standalone runtime bundle has invalid syntax: ${error.message}`); }
  }
  if (!standalone.includes('const $$ = selector')) issues.push('Standalone build corrupted the double-dollar query helper.');
  const remainingStandaloneReferences = [
    ...standalone.matchAll(/\b(?:src|href|srcset)="((?:assets|styles|js|data)\/[^"\s,]+|i18n\.js(?:[?#][^"\s,]+)?)/gi)
  ].map(match => match[1]);
  if (remainingStandaloneReferences.length) {
    issues.push(`Standalone build retains local references: ${[...new Set(remainingStandaloneReferences)].join(', ')}.`);
  }
  if (!fs.existsSync(standaloneReportPath)) issues.push('Standalone build report is missing.');
  else {
    try {
      const report = JSON.parse(fs.readFileSync(standaloneReportPath, 'utf8'));
      if (report.schemaVersion !== 2) issues.push('Standalone build report schema is not v2.');
      if (report.localReferencesRemaining?.length) {
        issues.push(`Standalone report records local references: ${report.localReferencesRemaining.join(', ')}.`);
      }
      const requiredRuntimeModules = [
        'data/build-info.js',
        'data/app-route-registry.js',
        'js/app/event-bus.js',
        'js/app/route-lifecycle.js',
        'js/app/runtime-transport.js',
        'data/runtime-services-config.js',
        'js/api/api-client.js',
        'js/services/service-container.js',
        'data/atlas-selected-pin-config.js',
        'js/atlas-selected-pin.js',
        'data/atlas-control-config.js',
        'js/atlas-controls.js',
        'data/atlas-experience-config.js',
        'js/atlas-experience.js'
      ];
      for (const module of requiredRuntimeModules) {
        if (!report.moduleGraph?.scripts?.includes(module)) {
          issues.push(`Standalone module graph omitted ${module}.`);
        }
      }
      for (const stylesheet of ['styles/atlas-selected-pin.css', 'styles/atlas-controls.css', 'styles/atlas-experience.css']) {
        if (!report.moduleGraph?.stylesheets?.includes(stylesheet)) {
          issues.push(`Standalone module graph omitted ${stylesheet}.`);
        }
      }
    } catch (error) { issues.push(`Standalone build report is invalid: ${error.message}`); }
  }
}


// v0.91 scalable application foundation plus retained v0.90 reliability contracts.
const scalableFoundationFiles = [
  'package.json',
  '.nvmrc',
  'vite.config.mjs',
  'apps/web/app-manifest.json',
  'apps/web/index.template.html',
  'apps/web/src/main.js',
  'apps/web/src/generated/runtime-loader.js',
  'apps/api/src/server.js',
  'apps/api/src/app.js',
  'apps/api/src/adapters/in-memory-state.js',
  'apps/api/src/ports/state-store.js',
  'packages/contracts/src/index.js',
  'packages/validation/src/index.js',
  'packages/canon/src/index.js',
  'packages/canon/data/atlas-canon.snapshot.json',
  'packages/game-core/src/index.js',
  'data/build-info.js',
  'data/app-route-registry.js',
  'data/runtime-services-config.js',
  'js/app/event-bus.js',
  'js/app/route-lifecycle.js',
  'js/app/runtime-transport.js',
  'js/api/contracts.js',
  'js/api/api-client.js',
  'js/repositories/local-storage-repository.js',
  'js/repositories/local-atlas-repository.js',
  'js/repositories/local-character-repository.js',
  'js/repositories/local-save-repository.js',
  'js/repositories/local-news-repository.js',
  'js/repositories/http-repositories.js',
  'js/services/atlas-service.js',
  'js/services/character-service.js',
  'js/services/save-service.js',
  'js/services/news-service.js',
  'js/services/service-container.js',
  'docs/BACKEND_READINESS_AND_SERVICE_BOUNDARY_V90.md',
  'docs/RUNTIME_RELIABILITY_V90.md',
  'docs/SCALABLE_APPLICATION_ARCHITECTURE_V91.md',
  'docs/DEVELOPMENT_WORKFLOW_V91.md',
  'tools/build-app.mjs',
  'tools/export-shared-data.mjs',
  'tools/validate-architecture.mjs',
  'tools/test-service-boundary.mjs',
  'tools/test-runtime-reliability.mjs'
];
for (const file of scalableFoundationFiles) if (!exists(file)) issues.push(`v0.91 scalable foundation file missing: ${file}.`);
if (!html.startsWith('<!-- GENERATED FILE.') || !html.includes('apps/web/src/main.js?v=0.91')) {
  issues.push('v0.91 generated modular application entry is missing.');
}
let appManifest = { routes: [], runtimeModules: [] };
try { appManifest = JSON.parse(read('apps/web/app-manifest.json')); }
catch (error) { issues.push(`Application manifest is invalid JSON: ${error.message}`); }
if (appManifest.routes?.length !== 10) issues.push('v0.91 application manifest must declare ten routes.');
for (const requiredModule of ['data/build-info.js', 'data/app-route-registry.js', 'js/app/route-lifecycle.js', 'js/app/runtime-transport.js', 'js/services/service-container.js', 'js/shell.js']) {
  if (!appManifest.runtimeModules?.includes(requiredModule)) issues.push(`v0.91 runtime graph omitted ${requiredModule}.`);
}
if (!/version:\s*root\.buildInfo\?\.version\s*\|\|\s*'0\.91'/.test(read('js/config.js'))) {
  issues.push('Application version is not centralized through v0.91 build-info.js.');
}
if (!/pendingReaffirmMoveEnd/.test(read('js/atlas-page.js')) || !/selectionSerial !== choreographySerial/.test(read('js/atlas-page.js'))) {
  issues.push('Atlas rapid-selection reaffirm cancellation contract is missing.');
}
if (!/failInitialization\(error\)/.test(read('js/map-runtime.js')) || !/STYLE_LOAD_TIMEOUT/.test(read('js/map-runtime.js')) || !/retry: \(\)/.test(read('js/map-runtime.js'))) {
  issues.push('Atlas initialization rejection and retry contract is missing.');
}
if (html.indexOf('id="drawerArtAvif"') > html.indexOf('id="drawerArtWebp"')) {
  issues.push('Atlas drawer format priority regressed: AVIF must precede WebP.');
}
if (!/window\.addEventListener\('pagehide', teardown/.test(read('js/shell.js')) || !/responsiveObserver\?\.disconnect/.test(read('js/shell.js'))) {
  issues.push('Shell timer and observer lifecycle cleanup is missing.');
}
if (!/routeLifecycle\?\.transition/.test(read('js/shell.js')) || !/class EventBus/.test(read('js/app/event-bus.js'))) {
  issues.push('Route lifecycle or application event boundary is missing.');
}
if (!/class ApiClient/.test(read('js/api/api-client.js')) || !/mode:\s*config\.mode/.test(read('js/services/service-container.js'))) {
  issues.push('Transport-neutral API client or service container contract is missing.');
}

// Decode every local image to catch truncated or corrupt artifacts.
// AVIF uses the ISO-BMFF fallback above when Pillow lacks AVIF support.
const imageFiles = [];
const walkImages = directory => {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      const relative = path.relative(root, absolute).replaceAll('\\', '/');
      if (!isIgnoredValidationPath(relative)) walkImages(absolute);
    } else if (/\.(?:png|jpe?g|webp|avif)$/i.test(entry.name)) imageFiles.push(absolute);
  }
};
walkImages(root);
validateMixedImageDecode(imageFiles, 'Image decode validation');

// Exact duplicate payloads are treated as repository dirt unless deliberately documented.
// The v0.70 HUD preserves a small set of source-derived native assets beside their
// runtime equivalents for provenance. These exact pairs are intentional and explicit.
const documentedDuplicatePairs = new Set([
  ['art-source/ui/resource-hud/master/raster/secondary-ciphers-key-native-34x43.png', 'assets/ui/resource-hud/secondary-resources/secondary-ciphers-key-34x43.png'],
  ['art-source/ui/resource-hud/master/raster/secondary-ledger-coins-native-44x48.png', 'assets/ui/resource-hud/secondary-resources/secondary-ledger-coins-44x48.png'],
  ['art-source/ui/resource-hud/master/raster/secondary-reputation-native-42x48.png', 'assets/ui/resource-hud/secondary-resources/secondary-reputation-42x48.png'],
  ['art-source/ui/resource-hud/master/raster/soul-point-active-native-48x48.png', 'assets/ui/resource-hud/soul-points/soul-point-active-48x48.png'],
  ['art-source/ui/resource-hud/master/raster/soul-point-empty-native-48x48.png', 'assets/ui/resource-hud/soul-points/soul-point-empty-48x48.png'],
  ['art-source/ui/resource-hud/master/raster/health-bar-overlay-native-360x62.png', 'assets/ui/resource-hud/vital-bars/health-bar-overlay-360x62.png'],
  ['art-source/ui/resource-hud/master/raster/mana-bar-overlay-native-360x62.png', 'assets/ui/resource-hud/vital-bars/mana-bar-overlay-360x62.png'],
  ['art-source/ui/resource-hud/master/raster/stamina-bar-overlay-native-360x62.png', 'assets/ui/resource-hud/vital-bars/stamina-bar-overlay-360x62.png']
].map(pair => pair.sort().join(' = ')));
const payloads = new Map();
const duplicatePayloads = [];
const scanFiles = directory => {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      const relative = path.relative(root, absolute).replaceAll('\\', '/');
      if (!isIgnoredValidationPath(relative)) scanFiles(absolute);
    } else {
      const relative = path.relative(root, absolute).replaceAll('\\', '/');
      if (isIgnoredValidationPath(relative)) continue;
      const hash = createHash('sha256').update(fs.readFileSync(absolute)).digest('hex');
      if (payloads.has(hash)) {
        const pair = [payloads.get(hash), relative].sort().join(' = ');
        if (!documentedDuplicatePairs.has(pair)) duplicatePayloads.push(pair);
      } else payloads.set(hash, relative);
    }
  }
};
scanFiles(root);
if (duplicatePayloads.length) issues.push(`Exact duplicate files: ${duplicatePayloads.join('; ')}.`);


// v0.60 zone art plus retained route-transition, alignment, and staged Atlas-cache contracts.
if (!/route-transition-cover/.test(read('js/shell.js')) || !/page-entering/.test(read('js/shell.js'))) {
  issues.push('Route transition orchestration is missing.');
}
if (!/\.game-workspace::before/.test(read('styles/shell.css')) || !/@keyframes ql-page-enter/.test(read('styles/shell.css'))) {
  issues.push('Route transition visual contract is missing.');
}
if (!/atlas-loading-field/.test(html) || !/atlas-calibration-instrument/.test(html)) {
  issues.push('Atlas calibration loading markup is missing.');
}
if (!/mapRoot\.classList\.add\('is-ready'\)/.test(read('js/map-runtime.js')) || !/renderedAfterCustomization/.test(read('js/map-runtime.js'))) {
  issues.push('Atlas verified styled-render reveal contract is missing.');
}
if (!/CACHE_KEY/.test(read('js/map-runtime.js')) || !/atlasLoadingPercent/.test(html) || !/--atlas-load-progress/.test(read('styles/atlas-page.css'))) {
  issues.push('Atlas staged cache-loading contract is missing.');
}
if (!/syncHomeLedgerTop/.test(read('js/shell.js')) || !/data-home-ledger-anchor/.test(html) || !/--home-ledger-top/.test(read('styles/home.css'))) {
  issues.push('Home live resource-HUD alignment contract is missing.');
}

const universityManifestPath = path.join(root, 'assets/zones/university-campuses/manifest.json');
if (!fs.existsSync(universityManifestPath)) issues.push('v0.69 university asset manifest is missing.');
else {
  const universityManifest = JSON.parse(fs.readFileSync(universityManifestPath, 'utf8'));
  if (universityManifest.assetPack !== 'quiet-ledger-university-campuses-zone-assets-v3') issues.push('v0.69 university asset pack version is not v3.');
  const expectedNative = new Map([
    ['university-campuses-zone', '1537x1023'],
    ['nyu-washington-square', '1535x1024'],
    ['columbia-university', '1672x941'],
    ['fordham-university', '1065x461'],
    ['the-new-school', '917x374']
  ]);
  for (const [artworkId, dimensions] of expectedNative) {
    const artwork = universityManifest.artworks.find(entry => entry.id === artworkId);
    if (!artwork) issues.push(`v0.69 artwork missing: ${artworkId}.`);
    else if ((artwork.nativeDimensions || []).join('x') !== dimensions) issues.push(`v0.69 native dimensions invalid: ${artworkId}.`);
  }
}
const artRegistrySource = read('data/zone-art-registry.js');
for (const required of [
  'assets/zones/university-campuses/zone/university-campuses/runtime/',
  'assets/zones/university-campuses/locations/columbia-university/',
  'assets/zones/university-campuses/locations/fordham-university/',
  'assets/zones/university-campuses/locations/the-new-school/',
  'shared academic pressure, not any single campus'
]) if (!artRegistrySource.includes(required)) issues.push(`v0.69 runtime art registry is missing: ${required}`);
if (!exists('data/asset-catalog.json')) issues.push('v0.69 asset catalog is missing.');
if (!exists('docs/PROJECT_BASELINE_AND_ART_PATCH_WORKFLOW_V69.md')) issues.push('v0.69 patch-workflow doctrine is missing.');
if (!exists('tools/apply-art-patch.mjs') || !exists('tools/rollback-last-patch.mjs')) issues.push('v0.69 patch tooling is incomplete.');
if (!exists('archive/legacy-v68-university-art.zip')) issues.push('v0.68 university-art quarantine archive is missing.');

if (issues.length) {
  console.error('Quiet Ledger validation failed:\n');
  issues.forEach(issue => console.error(`- ${issue}`));
  process.exit(1);
}

console.log('Quiet Ledger validation passed.');
console.log(`  - ${pages.size} routed pages, including Home, Atlas and Dossiers.`);
console.log('  - Atlas viewport contract and local references are valid.');
console.log('  - 20-Zone canon registry remains valid.');
console.log(`  - ${dossierAssets.length} modular dossier assets are present.`);
console.log(`  - ${(occultManifest.assets || []).length} approved occult raster assets remain validated; the ouroboros is retained as a reserve emblem.`);
console.log(`  - ${(wordmarkManifest.assets || []).length} approved multilingual wordmarks are connected.`);
console.log(`  - ${Object.keys(compassManifest.layers || {}).length} transparent compass layers and ${(resourceHudManifest.assets || []).length} resource-HUD assets are validated.`);
console.log(`  - ${shellArtAssets.length} AVIF/WebP responsive skyline files are present.`);
console.log(`  - ${zoneArtFiles.length} Greenwich Village zone-art derivatives plus the bounded Atlas drawer crop are validated.`);
console.log('  - Twenty canonical Zones preload into the translucent focus index.');
console.log('  - Home release ledger is centered, single-column, responsive, and free of retired activity markup.');
console.log('  - Character-card regions and field types are data-driven.');
console.log('  - v0.91 generated application, Vite workspace, development API and shared domain boundaries are validated.');