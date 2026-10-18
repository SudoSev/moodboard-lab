import type { Palette } from '../types';

export function exportJson(palette: Palette): string {
  return JSON.stringify(
    { name: palette.name, profile: palette.profile, colors: palette.hex },
    null,
    2,
  );
}
