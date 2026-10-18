import type { ContrastResult, OklchColor, Role } from '../types';
import { fitToGamut, toHex } from './gamut';

const DARK = '#111111';
const LIGHT = '#ffffff';
const ADJUST_CAP = 0.2;
const STEP = 0.01;

function luminance(hex: string): number {
  const match = /^#?([\da-f]{3}|[\da-f]{6})$/i.exec(hex);
  if (!match) throw new TypeError(`Invalid sRGB hex color: ${hex}`);
  const digits = match[1].length === 3 ? [...match[1]].map((v) => v + v).join('') : match[1];
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(digits.slice(i, i + 2), 16) / 255);
  const linear = (value: number) =>
    value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
}

export function contrastRatio(foreground: string, background: string): number {
  const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

export function readableOn(hex: string): string {
  return contrastRatio(DARK, hex) >= contrastRatio(LIGHT, hex) ? DARK : LIGHT;
}

export function adjustTextLightness(
  text: OklchColor,
  backgrounds: OklchColor[],
): OklchColor | null {
  const passes = (candidate: OklchColor) => {
    const hex = toHex(fitToGamut(candidate));
    return backgrounds.every(
      (background) => contrastRatio(hex, toHex(fitToGamut(background))) >= 4.5,
    );
  };
  if (passes(text)) return text;
  for (let step = 1; step <= ADJUST_CAP / STEP; step++) {
    for (const direction of [-1, 1]) {
      const l = Math.max(0, Math.min(1, text.l + direction * STEP * step));
      if (Math.abs(l - text.l) > ADJUST_CAP) continue;
      const candidate = { ...text, l };
      if (passes(candidate)) return candidate;
    }
  }
  return null;
}

export function contrastResults(hex: Record<Role, string>): ContrastResult[] {
  const pairs: [Role, Role, number, number][] = [
    ['text', 'background', 4.5, 7],
    ['text', 'surface', 4.5, 7],
    ['primary', 'background', 3, 4.5],
    ['accent', 'background', 3, 4.5],
    ['text', 'primary', 4.5, 7],
    ['text', 'accent', 4.5, 7],
  ];
  return pairs.map(([foreground, background, aa, aaa]) => {
    const ratio = contrastRatio(hex[foreground], hex[background]);
    return { foreground, background, ratio, passAA: ratio >= aa, passAAA: ratio >= aaa };
  });
}
