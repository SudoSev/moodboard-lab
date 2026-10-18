import { describe, expect, test } from 'vitest';
import { PROFILES } from '../data/profiles';
import type { Profile, Role } from '../types';
import { contrastRatio } from './contrast';
import { generatePalettes } from './generate';

const profiles = Object.keys(PROFILES) as Profile[];
const roles: Role[] = ['primary', 'accent', 'background', 'surface', 'text'];

describe('generatePalettes', () => {
  test('same input and seed give identical output', () => {
    for (const profile of profiles) {
      expect(generatePalettes({ profile, seed: 7 })).toEqual(
        generatePalettes({ profile, seed: 7 }),
      );
    }
  });

  test('different seeds give different output', () => {
    expect(generatePalettes({ profile: 'trust', seed: 1 })).not.toEqual(
      generatePalettes({ profile: 'trust', seed: 2 }),
    );
  });

  test('every hex is valid sRGB, even with extreme shifts', () => {
    for (const profile of profiles) {
      for (const s of [-1, 0, 1]) {
        const remix = { shift: { warmth: s, boldness: s, brightness: s } };
        for (const p of generatePalettes({ profile, seed: 3, remix })) {
          for (const role of roles) expect(p.hex[role]).toMatch(/^#[0-9a-f]{6}$/);
        }
      }
    }
  });

  test('a shift of zero changes nothing', () => {
    const remix = { shift: { warmth: 0, boldness: 0, brightness: 0 } };
    for (const profile of profiles) {
      expect(generatePalettes({ profile, seed: 5, remix })).toEqual(
        generatePalettes({ profile, seed: 5 }),
      );
    }
  });

  test('a real shift changes the colors but keeps names and harmonies', () => {
    const plain = generatePalettes({ profile: 'warmth', seed: 5 });
    const remixed = generatePalettes({
      profile: 'warmth',
      seed: 5,
      remix: { shift: { warmth: 1, boldness: 1, brightness: 1 } },
    });
    expect(remixed.map((p) => p.hex)).not.toEqual(plain.map((p) => p.hex));
    expect(remixed.map((p) => [p.name, p.harmony])).toEqual(plain.map((p) => [p.name, p.harmony]));
  });

  test('each profile returns 12 distinct palettes with unique ids', () => {
    for (const profile of profiles) {
      const batch = generatePalettes({ profile, seed: 1 });
      expect(batch).toHaveLength(12);
      expect(new Set(batch.map((p) => p.id)).size).toBe(12);
      expect(new Set(batch.map((p) => Object.values(p.hex).join())).size).toBe(12);
    }
  });

  test('dark-background profiles get dark backgrounds', () => {
    for (const profile of profiles) {
      for (const p of generatePalettes({ profile, seed: 1 })) {
        expect(p.colors.background.l < 0.5).toBe(PROFILES[profile].darkBackground);
      }
    }
  });

  test('profiles with fixed accent hues use them', () => {
    for (const p of generatePalettes({ profile: 'royal', seed: 1 })) {
      expect(p.colors.accent.h).toBeGreaterThanOrEqual(80);
      expect(p.colors.accent.h).toBeLessThanOrEqual(95);
    }
  });

  test('reports all six contrast pairs using the final hex colors', () => {
    const [palette] = generatePalettes({ profile: 'trust', seed: 1 });
    expect(palette.contrast.map(({ foreground, background }) => [foreground, background])).toEqual([
      ['text', 'background'],
      ['text', 'surface'],
      ['primary', 'background'],
      ['accent', 'background'],
      ['text', 'primary'],
      ['text', 'accent'],
    ]);
    for (const { foreground, background, ratio } of palette.contrast) {
      expect(ratio).toBeCloseTo(contrastRatio(palette.hex[foreground], palette.hex[background]));
    }
  });

  test('body text passes AA for every profile, seed, and extreme shift', () => {
    for (const profile of profiles) {
      for (let seed = 0; seed < 20; seed++) {
        for (const value of [-1, 0, 1]) {
          const palettes = generatePalettes({
            profile,
            seed,
            remix: { shift: { warmth: value, boldness: value, brightness: value } },
          });
          for (const palette of palettes) {
            expect(palette.contrast).toHaveLength(6);
            for (const pair of palette.contrast.slice(0, 2)) expect(pair.passAA).toBe(true);
          }
        }
      }
    }
  });

  test('body text passes AA when each remix control is pushed to either extreme', () => {
    for (const profile of profiles) {
      for (const key of ['warmth', 'boldness', 'brightness'] as const) {
        for (const value of [-1, 1]) {
          const palettes = generatePalettes({
            profile,
            seed: 3,
            remix: { shift: { warmth: 0, boldness: 0, brightness: 0, [key]: value } },
          });
          for (const palette of palettes) {
            for (const pair of palette.contrast.slice(0, 2)) expect(pair.passAA).toBe(true);
          }
        }
      }
    }
  });
});
