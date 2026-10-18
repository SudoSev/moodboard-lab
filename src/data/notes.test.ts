import { expect, test } from 'vitest';
import { NOTES } from './notes';
import { PROFILES } from './profiles';

test('provides a note, evidence level, and caveat for every profile', () => {
  for (const profile of Object.keys(PROFILES) as (keyof typeof PROFILES)[]) {
    expect(NOTES[profile].text.trim()).not.toBe('');
    expect(NOTES[profile].evidence).toMatch(/^(strong|mixed|weak)$/);
    expect(NOTES[profile].caveat.trim()).not.toBe('');
  }
});
