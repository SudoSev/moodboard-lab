import type { OklchColor, Role, Shift } from '../types';
import { normalizeHue } from './harmony';

type Colors = Record<Role, OklchColor>;

const ORANGE = 55;
const BLUE = 250;

export const isNeutralShift = ({ warmth, boldness, brightness }: Shift): boolean =>
  warmth === 0 && boldness === 0 && brightness === 0;

/** Signed shortest turn from a to b, -180 to 180. */
const turn = (a: number, b: number): number => ((((b - a) % 360) + 540) % 360) - 180;

function shiftColor({ l, c, h }: OklchColor, shift: Shift, isText: boolean): OklchColor {
  const limit = Math.abs(shift.warmth) * 25;
  const toward = shift.warmth > 0 ? ORANGE : BLUE;
  const step = Math.max(-limit, Math.min(limit, turn(h, toward)));
  return {
    l: isText ? l : l + shift.brightness * 0.08,
    c: c * (1 + 0.4 * shift.boldness),
    h: normalizeHue(h + step),
  };
}

export function applyShift(colors: Colors, shift: Shift): Colors {
  if (isNeutralShift(shift)) return colors;
  const out = {} as Colors;
  for (const role of Object.keys(colors) as Role[]) {
    out[role] = shiftColor(colors[role], shift, role === 'text');
  }
  return out;
}
