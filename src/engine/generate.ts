import { PROFILES } from '../data/profiles';
import type { GenerateInput, Harmony, OklchColor, Palette, Role } from '../types';
import { fitToGamut, toHex } from './gamut';
import { accentHue, hueDistance, normalizeHue } from './harmony';
import { makeName } from './name';
import { between, hashString, mulberry32, pick, pickWeighted } from './prng';
import { assignRoles } from './roles';
import { applyShift } from './shift';

const ROLES: Role[] = ['primary', 'accent', 'background', 'surface', 'text'];
const MIN_HUE_GAP = 20;
const NO_SHIFT = { warmth: 0, boldness: 0, brightness: 0 };

/** One batch of palettes. Same input always gives the same output. */
export function generatePalettes({ profile, seed, remix }: GenerateInput, count = 12): Palette[] {
  const rule = PROFILES[profile];
  const rng = mulberry32(hashString(profile) ^ seed);
  const taken: { hue: number; harmony: Harmony }[] = [];
  const names = new Set<string>();

  return Array.from({ length: count }, (_, i) => {
    // Step 1 and 2: base hue and harmony. Retry so a batch avoids near-twins.
    let harmony = pickWeighted(rng, rule.harmonies);
    let hue = normalizeHue(between(rng, pick(rng, rule.hueRanges)));
    for (let tries = 0; tries < 30; tries++) {
      if (taken.every((t) => t.harmony !== harmony || hueDistance(t.hue, hue) >= MIN_HUE_GAP))
        break;
      harmony = pickWeighted(rng, rule.harmonies);
      hue = normalizeHue(between(rng, pick(rng, rule.hueRanges)));
    }
    taken.push({ hue, harmony });

    // Step 3 and 4: roles, then remix shift. The shift draws no random numbers,
    // so remixing never changes which palettes a seed produces.
    const accent = rule.accentHues
      ? normalizeHue(between(rng, pick(rng, rule.accentHues)))
      : accentHue(rng, hue, harmony);
    const roles = assignRoles(rng, rule, hue, accent);
    const shifted = applyShift(roles, remix?.shift ?? NO_SHIFT);
    // Step 5: overrides go here (not built in v1).
    // Step 6: contrast fix goes here (Phase 3).

    // Step 7: gamut clamp and hex.
    const colors = {} as Record<Role, OklchColor>;
    const hex = {} as Record<Role, string>;
    for (const role of ROLES) {
      colors[role] = fitToGamut(shifted[role]);
      hex[role] = toHex(colors[role]);
    }

    // Step 8: name, note, reasoning.
    const name = makeName(rng, names);
    names.add(name);
    return {
      id: `${profile}-${seed}-${i}`,
      name,
      profile,
      harmony,
      colors,
      hex,
      contrast: [], // Phase 3
      note: { text: '', evidence: 'weak', caveat: '' }, // Phase 4 fills data/notes.ts
      reasoning: `Base hue ${Math.round(hue)}° with ${rule.accentHues ? `a signature accent at ${Math.round(accent)}°` : `a ${harmony} accent`}${rule.darkBackground ? ' on a dark background' : ''}.`,
    };
  });
}
