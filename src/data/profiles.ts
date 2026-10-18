import type { Profile, ProfileRule } from '../types';

// Hue guide (OKLCH degrees): red 25, orange 55, yellow 100, green 150, teal 185,
// cyan 210, blue 255, indigo 275, purple 310, magenta 335, pink 355.
// Negative hues wrap around. Harmonies are in priority order.
// Tuned against the color-meaning sources in docs/ARCHITECTURE.md decision D21 (symbolism is
// culture-dependent and the evidence is thin, so these are design choices, not science).
export const PROFILES: Record<Profile, ProfileRule> = {
  trust: {
    hueRanges: [
      [225, 260],
      [195, 205],
    ],
    chroma: [0.09, 0.15],
    lightness: { primary: [0.42, 0.58], background: [0.95, 0.98] },
    harmonies: ['analogous', 'complementary', 'split-complementary'],
    darkBackground: false,
  },
  loyal: {
    hueRanges: [[240, 275]],
    chroma: [0.05, 0.1],
    lightness: { primary: [0.28, 0.42], background: [0.94, 0.97] },
    harmonies: ['complementary', 'analogous'],
    darkBackground: false,
  },
  calm: {
    hueRanges: [
      [175, 215],
      [145, 165],
      [240, 260],
    ],
    chroma: [0.03, 0.07],
    lightness: { primary: [0.62, 0.75], background: [0.95, 0.98] },
    harmonies: ['analogous', 'split-complementary'],
    darkBackground: false,
  },
  warmth: {
    hueRanges: [[20, 55]],
    chroma: [0.1, 0.16],
    lightness: { primary: [0.62, 0.74], background: [0.95, 0.98] },
    harmonies: ['analogous', 'complementary', 'triad'],
    darkBackground: false,
  },
  cozy: {
    hueRanges: [[38, 65]],
    chroma: [0.06, 0.11],
    lightness: { primary: [0.4, 0.55], background: [0.93, 0.96] },
    harmonies: ['analogous'],
    darkBackground: false,
  },
  energy: {
    hueRanges: [
      [45, 70],
      [85, 105],
    ],
    chroma: [0.15, 0.2],
    lightness: { primary: [0.74, 0.84], background: [0.96, 0.99] },
    harmonies: ['analogous', 'triad', 'complementary'],
    darkBackground: false,
  },
  excited: {
    hueRanges: [
      [10, 30],
      [335, 355],
      [45, 60],
    ],
    chroma: [0.2, 0.28],
    lightness: { primary: [0.58, 0.7], background: [0.95, 0.98] },
    harmonies: ['triad', 'split-complementary', 'complementary'],
    darkBackground: false,
  },
  speedy: {
    hueRanges: [
      [225, 250],
      [195, 215],
    ],
    chroma: [0.15, 0.21],
    lightness: { primary: [0.58, 0.7], background: [0.98, 1] },
    harmonies: ['analogous', 'complementary'],
    darkBackground: false,
  },
  bold: {
    hueRanges: [
      [20, 30],
      [-5, 10],
    ],
    chroma: [0.2, 0.26],
    lightness: { primary: [0.5, 0.6], background: [0.14, 0.2] },
    harmonies: ['complementary', 'analogous', 'split-complementary'],
    darkBackground: true,
  },
  playful: {
    hueRanges: [
      [-15, 10],
      [92, 105],
      [185, 205],
    ],
    chroma: [0.09, 0.14],
    lightness: { primary: [0.84, 0.92], background: [0.97, 0.99] },
    harmonies: ['triad', 'split-complementary', 'analogous'],
    darkBackground: false,
  },
  fresh: {
    hueRanges: [
      [140, 165],
      [165, 180],
    ],
    chroma: [0.09, 0.16],
    lightness: { primary: [0.65, 0.78], background: [0.97, 0.99] },
    harmonies: ['analogous', 'complementary'],
    darkBackground: false,
  },
  creative: {
    hueRanges: [
      [295, 330],
      [180, 200],
    ],
    chroma: [0.14, 0.22],
    lightness: { primary: [0.5, 0.65], background: [0.95, 0.98] },
    harmonies: ['triad', 'split-complementary', 'complementary'],
    darkBackground: false,
  },
  luxury: {
    hueRanges: [[78, 92]],
    accentHues: [[35, 55]],
    chroma: [0.06, 0.11],
    lightness: { primary: [0.72, 0.82], background: [0.12, 0.18] },
    harmonies: ['complementary'],
    darkBackground: true,
  },
  royal: {
    hueRanges: [
      [295, 315],
      [10, 25],
    ],
    accentHues: [[80, 95]],
    chroma: [0.1, 0.18],
    lightness: { primary: [0.3, 0.42], background: [0.95, 0.97] },
    harmonies: ['complementary'],
    darkBackground: false,
  },
  modern: {
    hueRanges: [[230, 280]],
    accentHues: [
      [250, 265],
      [25, 40],
      [160, 175],
    ],
    chroma: [0.01, 0.03],
    lightness: { primary: [0.35, 0.5], background: [0.95, 0.98] },
    harmonies: ['complementary'],
    darkBackground: false,
  },
  futuristic: {
    hueRanges: [
      [195, 215],
      [285, 305],
    ],
    chroma: [0.15, 0.25],
    lightness: { primary: [0.7, 0.85], background: [0.1, 0.16] },
    harmonies: ['split-complementary', 'analogous', 'triad'],
    darkBackground: true,
  },
};
