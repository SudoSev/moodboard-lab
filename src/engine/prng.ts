export type Rng = () => number;

/** Small seeded generator. Same seed, same sequence. Returns floats in [0, 1). */
export function mulberry32(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** FNV-1a, turns a string into a seed. */
export function hashString(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193);
  return h >>> 0;
}

export const between = (rng: Rng, [lo, hi]: [number, number]): number => lo + rng() * (hi - lo);

export const pick = <T>(rng: Rng, items: readonly T[]): T =>
  items[Math.floor(rng() * items.length)];

/** Favors the first items (the list is in priority order). */
export const pickWeighted = <T>(rng: Rng, items: readonly T[]): T =>
  items[Math.floor(rng() ** 2 * items.length)];
