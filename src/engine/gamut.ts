import { clampChroma, formatHex, modeOklch, modeRgb, useMode as registerMode } from 'culori/fn';
import type { OklchColor } from '../types';

// culori/fn needs each color mode registered once (keeps unused modes out of the bundle).
registerMode(modeRgb);
registerMode(modeOklch);

/** Keeps lightness and hue, lowers chroma until the color fits sRGB. */
export function fitToGamut({ l, c, h }: OklchColor): OklchColor {
  const fit = clampChroma(
    { mode: 'oklch', l: Math.min(1, Math.max(0, l)), c: Math.max(0, c), h },
    'oklch',
  );
  return { l: fit.l, c: fit.c, h: fit.h ?? h };
}

export const toHex = (color: OklchColor): string => formatHex({ mode: 'oklch', ...color });
