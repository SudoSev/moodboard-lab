import type { Palette, Role } from '../types';

const ROLES: Role[] = ['primary', 'accent', 'background', 'surface', 'text'];

export function exportTailwind(palette: Palette): string {
  return JSON.stringify(
    {
      theme: {
        extend: {
          colors: Object.fromEntries(ROLES.map((role) => [role, palette.hex[role]])),
        },
      },
    },
    null,
    2,
  );
}
