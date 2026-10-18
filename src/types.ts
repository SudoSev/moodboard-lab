export type Profile =
  | 'trust'
  | 'loyal'
  | 'calm'
  | 'warmth'
  | 'cozy'
  | 'energy'
  | 'excited'
  | 'speedy'
  | 'bold'
  | 'playful'
  | 'fresh'
  | 'creative'
  | 'luxury'
  | 'royal'
  | 'modern'
  | 'futuristic';

export type Harmony = 'analogous' | 'complementary' | 'split-complementary' | 'triad';
export type Role = 'primary' | 'accent' | 'background' | 'surface' | 'text';

/** l is 0 to 1, c is 0 to 0.4, h is 0 to 360. */
export interface OklchColor {
  l: number;
  c: number;
  h: number;
}

export interface ProfileRule {
  hueRanges: [number, number][];
  chroma: [number, number];
  lightness: { primary: [number, number]; background: [number, number] };
  harmonies: Harmony[];
  /** Fixed accent hues (for example gold on purple). Replaces the harmony's accent hue. */
  accentHues?: [number, number][];
  darkBackground: boolean;
}

/** Each value runs from -1 to 1. Zero means no change. */
export interface Shift {
  warmth: number;
  boldness: number;
  brightness: number;
}

export interface Remix {
  shift: Shift;
  /** Reserved for per-swatch editing. Not built in v1. */
  overrides?: Partial<Record<Role, OklchColor>>;
}

export interface GenerateInput {
  profile: Profile;
  seed: number;
  remix?: Remix;
}

export interface ContrastResult {
  foreground: Role;
  background: Role;
  ratio: number;
  passAA: boolean;
  passAAA: boolean;
}

export interface PsychNote {
  text: string;
  evidence: 'strong' | 'mixed' | 'weak';
  caveat: string;
}

export interface Palette {
  id: string;
  name: string;
  profile: Profile;
  harmony: Harmony;
  colors: Record<Role, OklchColor>;
  hex: Record<Role, string>;
  contrast: ContrastResult[];
  note: PsychNote;
  reasoning: string;
}
