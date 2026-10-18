import type { Harmony } from '../types';
import { pick, type Rng } from './prng';

const OFFSETS: Record<Harmony, number[]> = {
  analogous: [-30, 30],
  complementary: [180],
  'split-complementary': [150, 210],
  triad: [120, 240],
};

export const normalizeHue = (h: number): number => ((h % 360) + 360) % 360;

/** Smallest angle between two hues, 0 to 180. */
export const hueDistance = (a: number, b: number): number => {
  const d = Math.abs(normalizeHue(a) - normalizeHue(b));
  return d > 180 ? 360 - d : d;
};

export const accentHue = (rng: Rng, base: number, harmony: Harmony): number =>
  normalizeHue(base + pick(rng, OFFSETS[harmony]));
