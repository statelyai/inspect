import type { AnyEventObject, Observer } from 'xstate';

export function toEventObject(event: AnyEventObject | string): AnyEventObject {
  if (typeof event === 'string') {
    return { type: event };
  }

  return event;
}

export const isNode =
  typeof process !== 'undefined' &&
  typeof process.versions?.node !== 'undefined' &&
  typeof document === 'undefined';

export function toObserver<T>(
  observer: Observer<T> | ((value: T) => void)
): Observer<T> {
  return typeof observer === 'function'
    ? { next: observer.bind(undefined) }
    : { next: observer.next?.bind(observer) };
}
