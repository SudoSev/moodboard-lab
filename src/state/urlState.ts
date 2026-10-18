import type { Profile } from '../types';

const PROFILES: Profile[] = [
  'trust',
  'loyal',
  'calm',
  'warmth',
  'cozy',
  'energy',
  'excited',
  'speedy',
  'bold',
  'playful',
  'fresh',
  'creative',
  'luxury',
  'royal',
  'modern',
  'futuristic',
];

export interface UrlState {
  profile: Profile;
  seed: number;
  card: number | null;
}

export function readUrlState(search = window.location.search): UrlState {
  const params = new URLSearchParams(search);
  const rawSeed = params.get('s');
  const seed = rawSeed === null || rawSeed.trim() === '' ? Number.NaN : Number(rawSeed);
  const rawCard = params.get('c');
  const card = rawCard === null || rawCard.trim() === '' ? Number.NaN : Number(rawCard);
  const profile = params.get('p') as Profile;
  return {
    profile: PROFILES.includes(profile) ? profile : 'trust',
    seed: Number.isSafeInteger(seed) && seed >= 0 ? seed : 1,
    card: Number.isInteger(card) && card >= 0 && card < 48 ? card : null,
  };
}

export function writeUrlState(state: UrlState): void {
  const params = new URLSearchParams(window.location.search);
  params.set('p', state.profile);
  params.set('s', String(state.seed));
  if (state.card === null) params.delete('c');
  else params.set('c', String(state.card));
  window.history.pushState(
    null,
    '',
    `${window.location.pathname}?${params}${window.location.hash}`,
  );
}
