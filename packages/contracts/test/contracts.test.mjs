import test from 'node:test';
import assert from 'node:assert/strict';
import { endpointContract, location, saveRecord, zone, zones } from '../src/index.js';

test('shared contracts match frontend transport shapes', () => {
  assert.equal(zone({ id: 'Z01', name: 'Staten Island' }).id, 'Z01');
  assert.equal(zones([{ id: 'Z01', name: 'Staten Island' }]).length, 1);
  assert.equal(location({ id: 'loc', coordinates: [-74, 40.7] }).id, 'loc');
  assert.equal(saveRecord({ slotId: 'a', revision: 1, state: {} }).revision, 1);
  assert.equal(endpointContract.health, '/v1/health');
  assert.throws(() => location({ id: 'bad', coordinates: [1] }), /coordinates/);
});
