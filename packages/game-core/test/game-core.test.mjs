import test from 'node:test';
import assert from 'node:assert/strict';
import { CommandRegistry, GameCommandError, createGameCore } from '../src/index.js';

test('game-core command boundary is deterministic without inventing gameplay rules', async () => {
  const registry = new CommandRegistry();
  registry.register('test.echo', command => ({ echoed: command.payload }));
  assert.deepEqual(await registry.execute({ type: 'test.echo', payload: 4 }), { echoed: 4 });
  await assert.rejects(() => registry.execute({ type: 'unknown' }), error => error instanceof GameCommandError && error.code === 'UNKNOWN_COMMAND');
  assert.equal(createGameCore().status, 'foundation-no-gameplay-rules');
});
