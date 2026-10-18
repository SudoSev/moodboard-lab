import type { Palette, Role } from '../types';

const ROLES: Role[] = ['primary', 'accent', 'background', 'surface', 'text'];

export function exportCss(palette: Palette): string {
  return `:root {\n${ROLES.map((role) => `  --c-${role}: ${palette.hex[role]};`).join('\n')}\n}`;
}
