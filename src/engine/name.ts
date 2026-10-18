import { ADJECTIVES, NOUNS } from '../data/names';
import { pick, type Rng } from './prng';

/** Picks an unused "Adjective Noun" name. Gives up after a few tries and accepts a repeat. */
export function makeName(rng: Rng, used: ReadonlySet<string>): string {
  let name = '';
  for (let i = 0; i < 10; i++) {
    name = `${pick(rng, ADJECTIVES)} ${pick(rng, NOUNS)}`;
    if (!used.has(name)) break;
  }
  return name;
}
