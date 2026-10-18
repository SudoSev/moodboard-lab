import { describe, expect, test } from 'vitest';
import { adjustTextLightness, contrastRatio, readableOn } from './contrast';

describe('contrast', () => {
  test('matches WCAG reference ratios', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBe(21);
    expect(contrastRatio('#ffffff', '#ffffff')).toBe(1);
    expect(contrastRatio('#777777', '#ffffff')).toBeCloseTo(4.478, 2);
    expect(contrastRatio('#767676', '#ffffff')).toBeCloseTo(4.543, 2);
    expect(() => contrastRatio('invalid', '#ffffff')).toThrow(TypeError);
  });

  test('adjusts only lightness until both body text pairs pass', () => {
    const text = { l: 0.5, c: 0.02, h: 210 };
    const fixed = adjustTextLightness(text, [
      { l: 0.9, c: 0.01, h: 20 },
      { l: 0.85, c: 0.02, h: 40 },
    ]);
    expect(fixed).not.toBeNull();
    expect(fixed?.c).toBe(text.c);
    expect(fixed?.h).toBe(text.h);
    expect(fixed?.l).not.toBe(text.l);
  });

  test('returns null when AA cannot be reached within the adjustment cap', () => {
    expect(adjustTextLightness({ l: 0.5, c: 0, h: 0 }, [{ l: 0.5, c: 0, h: 0 }])).toBeNull();
  });

  test('chooses a readable foreground for a fill', () => {
    expect(contrastRatio(readableOn('#f0a020'), '#f0a020')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(readableOn('#337fad'), '#337fad')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(readableOn('#2020d0'), '#2020d0')).toBeGreaterThanOrEqual(4.5);
  });
});
