import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const checkOnly = process.argv.includes('--check');

const context = { window: {}, console };
context.window.window = context.window;
context.window.QuietLedger = {};
vm.createContext(context);

for (const relative of [
  'data/atlas-canon.js',
  'data/map-foundation-data.js',
  'data/zone-navigation.js',
  'data/character-card-schema.js'
]) {
  vm.runInContext(fs.readFileSync(path.join(root, relative), 'utf8'), context, { filename: relative });
}

const ql = context.window.QuietLedger;
const characterCards = context.window.QuietLedgerCharacterCards;
const canonSnapshot = {
  schemaVersion: 1,
  generatedFrom: [
    'data/atlas-canon.js',
    'data/map-foundation-data.js',
    'data/zone-navigation.js'
  ],
  zones: ql.canon?.zones || [],
  locations: ql.zoneNavigation?.allLocations || []
};
const sampleCharacter = {
  schemaVersion: characterCards?.schemaVersion || 1,
  id: 'sample-elias-vey',
  ...(characterCards?.sample || {})
};

const outputs = [
  ['packages/canon/data/atlas-canon.snapshot.json', canonSnapshot],
  ['packages/canon/data/sample-character.snapshot.json', sampleCharacter]
];
let drift = false;
for (const [relative, value] of outputs) {
  const absolute = path.join(root, relative);
  const serialized = `${JSON.stringify(value, null, 2)}\n`;
  if (checkOnly) {
    if (!fs.existsSync(absolute) || fs.readFileSync(absolute, 'utf8') !== serialized) {
      console.error(`Shared data snapshot drift: ${relative}`);
      drift = true;
    }
  } else {
    fs.mkdirSync(path.dirname(absolute), { recursive: true });
    fs.writeFileSync(absolute, serialized);
  }
}
if (drift) process.exit(1);
console.log(`${checkOnly ? 'Verified' : 'Exported'} ${canonSnapshot.zones.length} Zones, ${canonSnapshot.locations.length} locations, and the sample character.`);
