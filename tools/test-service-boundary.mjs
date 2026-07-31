import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const storage = new Map();
const events = [];

const context = {
  console,
  URLSearchParams,
  Headers,
  FormData,
  AbortController,
  CustomEvent: class CustomEvent {
    constructor(type, init = {}) { this.type = type; this.detail = init.detail; }
  },
  crypto: globalThis.crypto,
  fetch: globalThis.fetch,
  location: { search: '' },
  localStorage: {
    getItem: key => storage.has(key) ? storage.get(key) : null,
    setItem: (key, value) => storage.set(key, String(value)),
    removeItem: key => storage.delete(key)
  },
  dispatchEvent: event => { events.push(event); return true; },
  setTimeout,
  clearTimeout,
  setInterval,
  clearInterval
};
context.window = context;
context.globalThis = context;
vm.createContext(context);

const files = [
  'data/build-info.js',
  'js/config.js',
  'data/atlas-canon.js',
  'data/map-foundation-data.js',
  'data/character-card-schema.js',
  'data/zone-navigation.js',
  'data/runtime-services-config.js',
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
  'js/services/service-container.js'
];

for (const file of files) {
  const source = fs.readFileSync(path.join(root, file), 'utf8');
  new vm.Script(source, { filename: file }).runInContext(context);
}

const ql = context.QuietLedger;
const health = await ql.services.start();
if (health.status !== 'ready' || health.transport !== 'local') throw new Error('Local health contract failed.');

const zones = await ql.services.atlas.listZones();
if (zones.length !== 20) throw new Error(`Expected 20 Zones, received ${zones.length}.`);

const character = await ql.services.characters.get('sample-elias-vey');
if (!character || character.name !== 'ELIAS VEY') throw new Error('Character service did not return the local sample.');

const firstSave = await ql.services.saves.write('slot-1', { route: 'atlas' });
const secondSave = await ql.services.saves.write('slot-1', { route: 'dossiers' });
if (firstSave.revision !== 1 || secondSave.revision !== 2) throw new Error('Save revision contract failed.');

const news = await ql.services.news.list();
if (news.length !== 0) throw new Error('Local news repository must begin empty.');
if (!events.some(event => event.type === 'quietledger:servicesready')) throw new Error('Service-ready event was not dispatched.');

console.log('Service boundary tests passed.');
