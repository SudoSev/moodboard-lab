import { afterEach, expect, test } from 'vitest';
import { readUrlState, writeUrlState } from './urlState';

afterEach(() => window.history.replaceState(null, '', '/'));

test('reads valid share state and falls back from invalid values', () => {
  const shift = { warmth: 0, boldness: 0, brightness: 0 };
  expect(readUrlState('?p=royal&s=42&c=3&w=0.4&b=-0.2&l=1')).toEqual({
    profile: 'royal',
    seed: 42,
    shift: { warmth: 0.4, boldness: -0.2, brightness: 1 },
    card: 3,
  });
  expect(readUrlState('?p=nope&s=-1&c=bad&w=2&b=-0.2&l=nope')).toEqual({
    profile: 'trust',
    seed: 1,
    shift: { warmth: 0, boldness: -0.2, brightness: 0 },
    card: null,
  });
  expect(readUrlState('?p=trust&s=1')).toEqual({ profile: 'trust', seed: 1, shift, card: null });
  expect(readUrlState()).toEqual({ profile: 'trust', seed: 1, shift, card: null });
  expect(readUrlState('?p=trust&s=1&c=48').card).toBeNull();
});

test('writes and clears the selected card in the URL', () => {
  const state = {
    profile: 'calm' as const,
    seed: 21,
    shift: { warmth: 0, boldness: 0, brightness: 0 },
    card: 4,
  };
  writeUrlState(state);
  expect(readUrlState()).toEqual(state);
  writeUrlState({ ...state, card: null });
  expect(new URLSearchParams(window.location.search).has('c')).toBe(false);
});

test('round-trips remix values and replaces history while sliders change', () => {
  const state = {
    profile: 'calm' as const,
    seed: 21,
    shift: { warmth: 0.5, boldness: -1, brightness: 0 },
    card: 4,
  };
  writeUrlState(state, true);
  expect(readUrlState()).toEqual(state);
  expect(new URLSearchParams(window.location.search).has('l')).toBe(false);
});
