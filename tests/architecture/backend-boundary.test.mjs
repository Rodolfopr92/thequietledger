import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { endpointContract } from '../../packages/contracts/src/index.js';

const root = path.resolve(import.meta.dirname, '../..');

test('frontend runtime endpoint configuration matches shared API contracts', () => {
  const window = { QuietLedger: {}, QuietLedgerRuntimeServicesOverride: {} };
  window.window = window;
  const context = vm.createContext({ window, URLSearchParams, console });
  vm.runInContext(fs.readFileSync(path.join(root, 'data/runtime-services-config.js'), 'utf8'), context);
  assert.deepEqual({ ...window.QuietLedger.runtimeServicesConfig.endpoints }, { ...endpointContract });
});

test('gameplay persistence is accessed through repositories rather than feature controllers', () => {
  const serviceSource = fs.readdirSync(path.join(root, 'js/services')).filter(file => file.endsWith('.js')).map(file => fs.readFileSync(path.join(root, 'js/services', file), 'utf8')).join('\n');
  assert.doesNotMatch(serviceSource, /localStorage|sessionStorage/);
  assert.match(fs.readFileSync(path.join(root, 'js/repositories/local-storage-repository.js'), 'utf8'), /localStorage/);
});
