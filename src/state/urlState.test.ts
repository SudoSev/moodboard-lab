import { afterEach, expect, test } from 'vitest';
import { readUrlState, writeUrlState } from './urlState';

afterEach(() => window.history.replaceState(null, '', '/'));

test('reads valid share state and falls back from invalid values', () => {
  expect(readUrlState('?p=royal&s=42&c=3')).toEqual({ profile: 'royal', seed: 42, card: 3 });
  expect(readUrlState('?p=nope&s=-1&c=bad')).toEqual({ profile: 'trust', seed: 1, card: null });
  expect(readUrlState('?p=trust&s=1')).toEqual({ profile: 'trust', seed: 1, card: null });
  expect(readUrlState()).toEqual({ profile: 'trust', seed: 1, card: null });
  expect(readUrlState('?p=trust&s=1&c=48').card).toBeNull();
});

test('writes and clears the selected card in the URL', () => {
  writeUrlState({ profile: 'calm', seed: 21, card: 4 });
  expect(readUrlState()).toEqual({ profile: 'calm', seed: 21, card: 4 });
  writeUrlState({ profile: 'calm', seed: 21, card: null });
  expect(new URLSearchParams(window.location.search).has('c')).toBe(false);
});
