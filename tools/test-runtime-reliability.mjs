import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const rootPath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const atlasSource = fs.readFileSync(path.join(rootPath, 'js/atlas-page.js'), 'utf8');
for (const required of [
  'pendingReaffirmMoveEnd',
  'pendingReaffirmTimer',
  'clearPendingReaffirm(map)',
  'selectionSerial !== choreographySerial'
]) {
  if (!atlasSource.includes(required)) throw new Error(`Atlas cancellation regression: ${required} missing.`);
}

const scheduled = [];
const listeners = new Map();
const classList = () => ({ add() {}, remove() {}, toggle() {}, contains() { return false; } });
const nodes = {
  map: {
    classList: classList(),
    style: { setProperty() {} },
    setAttribute() {},
    addEventListener() {},
    getBoundingClientRect() { return { width: 1200, height: 800 }; }
  },
  loading: { hidden: false, classList: classList(), style: { setProperty() {} } },
  error: { hidden: true },
  atlasLoadingStatus: { textContent: '' },
  atlasLoadingBar: {},
  atlasLoadingPercent: { textContent: '' },
  atlasCacheState: { textContent: '' }
};

let mapInstances = 0;
class FakeMap {
  constructor() {
    mapInstances += 1;
    this.removed = false;
    this.handlers = new Map();
    this.touchZoomRotate = { disableRotation() {} };
    this.keyboard = { disableRotation() {} };
  }
  addControl() {}
  on(type, handler) { this.handlers.set(type, handler); }
  once(type, handler) { this.handlers.set(type, handler); }
  remove() { this.removed = true; }
  resize() {}
  setMinZoom() {}
  cameraForBounds() { return { zoom: 8 }; }
  getZoom() { return 8; }
  jumpTo() {}
}

const context = {
  console,
  Promise,
  Error,
  CustomEvent: class CustomEvent { constructor(type, init = {}) { this.type = type; this.detail = init.detail; } },
  performance: { now: () => 0 },
  sessionStorage: { getItem: () => null, setItem() {} },
  document: {
    getElementById: id => nodes[id] || null,
    body: { classList: classList() },
    documentElement: { classList: classList() }
  },
  addEventListener(type, handler) { listeners.set(type, handler); },
  removeEventListener(type) { listeners.delete(type); },
  dispatchEvent() {},
  setTimeout(handler, delay) {
    const token = { handler, delay, active: true };
    scheduled.push(token);
    return token;
  },
  clearTimeout(token) { if (token) token.active = false; },
  maplibregl: {
    Map: FakeMap,
    ScaleControl: class ScaleControl {}
  }
};
context.window = context;
context.globalThis = context;
context.QuietLedger = {
  config: {
    baseStyleUrl: 'fake-style',
    playableBounds: [[0, 0], [1, 1]],
    panBounds: [[0, 0], [1, 1]],
    maxZoom: 11,
    featureFlags: { sharpen: true }
  },
  utils: {
    debounce: fn => fn,
    warnOnce() {}
  },
  mapStyle: {},
  mapLayers: {},
  compass: { setup: () => () => {} }
};
vm.createContext(context);
new vm.Script(fs.readFileSync(path.join(rootPath, 'js/map-runtime.js'), 'utf8'), {
  filename: 'js/map-runtime.js'
}).runInContext(context);

const first = context.QuietLedger.mapRuntime.init();
const watchdog = scheduled.find(timer => timer.delay === 15000 && timer.active);
if (!watchdog) throw new Error('Style-load watchdog was not scheduled.');
watchdog.active = false;
watchdog.handler();

let rejection = null;
try { await first; } catch (error) { rejection = error; }
if (rejection?.code !== 'STYLE_LOAD_TIMEOUT') throw new Error('Style timeout did not reject with STYLE_LOAD_TIMEOUT.');
if (mapInstances !== 1) throw new Error('Unexpected first map instance count.');

const second = context.QuietLedger.mapRuntime.init();
if (mapInstances !== 2) throw new Error('Atlas did not create a fresh map after failed initialization.');
context.QuietLedger.mapRuntime.reset();
second.catch(() => {});

console.log('Runtime reliability tests passed.');
