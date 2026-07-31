import test from 'node:test';
import assert from 'node:assert/strict';
import { createQuietLedgerApi } from '../src/server.js';

async function withApi(callback) {
  const application = createQuietLedgerApi({ allowedOrigins: new Set(['*']) });
  await new Promise((resolve, reject) => {
    application.server.once('error', reject);
    application.server.listen(0, '127.0.0.1', resolve);
  });
  const address = application.server.address();
  const base = `http://127.0.0.1:${address.port}/api`;
  try { await callback(base); }
  finally { await new Promise(resolve => application.server.close(resolve)); }
}

const json = async response => ({ response, payload: await response.json() });

test('development API exposes contract-compatible health and canon endpoints', async () => {
  await withApi(async base => {
    const health = await json(await fetch(`${base}/v1/health`));
    assert.equal(health.response.status, 200);
    assert.equal(health.payload.data.status, 'ready');
    assert.equal(health.payload.data.version, '0.91');

    const zones = await json(await fetch(`${base}/v1/atlas/zones`));
    assert.equal(zones.response.status, 200);
    assert.equal(zones.payload.data.length, 20);
    assert.equal(zones.payload.data[0].id, 'Z01');

    const locations = await json(await fetch(`${base}/v1/atlas/zones/Z02/locations`));
    assert.equal(locations.response.status, 200);
    assert.ok(locations.payload.data.length >= 4);
  });
});

test('development API supports character and revisioned save adapters', async () => {
  await withApi(async base => {
    const sample = await json(await fetch(`${base}/v1/characters/sample-elias-vey`));
    assert.equal(sample.response.status, 200);
    assert.equal(sample.payload.data.name, 'ELIAS VEY');

    const character = await json(await fetch(`${base}/v1/characters/test-operative`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'TEST OPERATIVE', fields: [] })
    }));
    assert.equal(character.response.status, 200);
    assert.equal(character.payload.data.id, 'test-operative');

    const first = await json(await fetch(`${base}/v1/saves/slot-1`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ state: { route: 'atlas' } })
    }));
    const second = await json(await fetch(`${base}/v1/saves/slot-1`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ state: { route: 'dossiers' } })
    }));
    assert.equal(first.payload.data.revision, 1);
    assert.equal(second.payload.data.revision, 2);
    assert.equal(second.payload.data.state.route, 'dossiers');
  });
});

test('development API returns structured contract and not-found errors', async () => {
  await withApi(async base => {
    const invalid = await json(await fetch(`${base}/v1/saves/bad`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ state: [] })
    }));
    assert.equal(invalid.response.status, 400);
    assert.equal(invalid.payload.code, 'CONTRACT_VIOLATION');
    assert.ok(invalid.payload.requestId);

    const missing = await json(await fetch(`${base}/v1/atlas/zones/Z99`));
    assert.equal(missing.response.status, 404);
    assert.equal(missing.payload.code, 'ZONE_NOT_FOUND');
  });
});

test('development API rejects persistence adapters that do not satisfy the state-store port', () => {
  assert.throws(() => createQuietLedgerApi({ state: {} }), /missing methods/);
});
