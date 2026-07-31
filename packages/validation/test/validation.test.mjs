import test from 'node:test';
import assert from 'node:assert/strict';
import { ValidationError, assertObject, assertPositiveInteger, assertString, envelope } from '../src/index.js';

test('validation primitives accept correct values and reject malformed contracts', () => {
  assert.deepEqual(assertObject({ ok: true }, 'Payload'), { ok: true });
  assert.equal(assertString('Z02', 'Zone', 'id'), 'Z02');
  assert.equal(assertPositiveInteger(2, 'Save', 'revision'), 2);
  assert.deepEqual(envelope([1, 2]), { data: [1, 2] });
  assert.throws(() => assertObject([], 'Payload'), ValidationError);
  assert.throws(() => assertString('', 'Zone', 'id'), /Zone/);
});
