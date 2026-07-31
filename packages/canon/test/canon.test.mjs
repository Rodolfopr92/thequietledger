import test from 'node:test';
import assert from 'node:assert/strict';
import { getSampleCharacter, getZone, listLocations, listZones, snapshot } from '../src/index.js';

test('shared canon snapshot contains twenty Zones and current locations', () => {
  assert.equal(listZones().length, 20);
  assert.equal(getZone('Z02').id, 'Z02');
  assert.ok(listLocations('Z02').length >= 4);
  assert.equal(getSampleCharacter().name, 'ELIAS VEY');
  const first = snapshot();
  first.zones.length = 0;
  assert.equal(listZones().length, 20, 'callers must receive clones, not shared mutable canon');
});
