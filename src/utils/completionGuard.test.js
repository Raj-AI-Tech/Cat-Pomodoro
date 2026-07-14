import test from 'node:test';
import assert from 'node:assert/strict';
import { createCompletionGuard } from './completionGuard.js';

test('allows one completion per cycle until reset', () => {
  const guard = createCompletionGuard();

  assert.equal(guard.tryComplete(), true);
  assert.equal(guard.tryComplete(), false);

  guard.reset();

  assert.equal(guard.tryComplete(), true);
});
