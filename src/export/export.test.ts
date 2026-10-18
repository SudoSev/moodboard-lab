import { expect, test } from 'vitest';
import { generatePalettes } from '../engine/generate';
import type { Role } from '../types';
import { exportCss } from './css';
import { exportJson } from './json';
import { exportTailwind } from './tailwind';

const [palette] = generatePalettes({ profile: 'trust', seed: 42 });

test('exports all five palette roles as CSS variables', () => {
  const css = exportCss(palette);
  for (const role of ['primary', 'accent', 'background', 'surface', 'text'] as Role[]) {
    expect(css).toContain(`--c-${role}: ${palette.hex[role]};`);
  }
});

test('exports valid JSON and Tailwind theme colors for every role', () => {
  expect(JSON.parse(exportJson(palette)).colors).toEqual(palette.hex);
  const config = JSON.parse(exportTailwind(palette));
  expect(config.theme.extend.colors).toEqual(palette.hex);
});
