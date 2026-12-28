import { expect, test } from 'vitest';
import { toObserver } from './utils';

test('preserves XState v5 receiver callback bindings', () => {
  const receivers: unknown[] = [];
  function next(this: unknown) {
    receivers.push(this);
  }
  const observer = { next };

  toObserver(next).next?.(1);
  toObserver(observer).next?.(2);

  expect(receivers[0]).toBeUndefined();
  expect(receivers[1]).toBe(observer);
});
