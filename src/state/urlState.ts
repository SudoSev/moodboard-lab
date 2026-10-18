import type { Profile, Shift } from '../types';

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
  shift: Shift;
  card: number | null;
}

function readShift(params: URLSearchParams, key: string): number {
  const raw = params.get(key);
  const value = raw === null ? 0 : Number(raw);
  return Number.isFinite(value) && value >= -1 && value <= 1 ? value : 0;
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
    shift: {
      warmth: readShift(params, 'w'),
      boldness: readShift(params, 'b'),
      brightness: readShift(params, 'l'),
    },
    card: Number.isInteger(card) && card >= 0 && card < 48 ? card : null,
  };
}

export function writeUrlState(state: UrlState, replace = false): void {
  const params = new URLSearchParams(window.location.search);
  params.set('p', state.profile);
  params.set('s', String(state.seed));
  for (const [key, value] of Object.entries({
    w: state.shift.warmth,
    b: state.shift.boldness,
    l: state.shift.brightness,
  })) {
    if (value === 0) params.delete(key);
    else params.set(key, String(value));
  }
  if (state.card === null) params.delete('c');
  else params.set('c', String(state.card));
  const url = `${window.location.pathname}?${params}${window.location.hash}`;
  if (replace) window.history.replaceState(null, '', url);
  else window.history.pushState(null, '', url);
}
