import type { OklchColor, ProfileRule, Role } from '../types';
import { between, type Rng } from './prng';

/** Accent stays at least this colorful so it reads as an accent, even on muted profiles. */
const MIN_ACCENT_CHROMA = 0.12;

export function assignRoles(
  rng: Rng,
  rule: ProfileRule,
  baseHue: number,
  accentHue: number,
): Record<Role, OklchColor> {
  const dark = rule.darkBackground;
  const [cLo, cHi] = rule.chroma;
  const [pLo, pHi] = rule.lightness.primary;
  const bgL = between(rng, rule.lightness.background);
  const bgC = between(rng, [0.005, 0.03]);
  return {
    primary: { l: between(rng, rule.lightness.primary), c: between(rng, rule.chroma), h: baseHue },
    accent: {
      // Deep profiles (royal, loyal) still get a light enough accent to stand out.
      l: between(rng, [Math.max(pLo, 0.6), Math.max(pHi, 0.75)]),
      c: Math.max(MIN_ACCENT_CHROMA, between(rng, [(cLo + cHi) / 2, cHi * 1.1])),
      h: accentHue,
    },
    background: { l: bgL, c: bgC, h: baseHue },
    surface: { l: dark ? bgL + 0.06 : Math.min(0.995, bgL + 0.03), c: bgC, h: baseHue },
    text: { l: dark ? 0.95 : 0.2, c: 0.015, h: baseHue },
  };
}
