import type { Profile, PsychNote } from '../types';

// These are design prompts, not predictions about how a person will respond.
export const NOTES: Record<Profile, PsychNote> = {
  trust: {
    text: 'Blue and teal are often used to suggest steadiness and clarity.',
    evidence: 'mixed',
    caveat: 'Associations vary by culture, context, and personal experience.',
  },
  loyal: {
    text: 'Deep blues can give a palette a grounded, dependable feel.',
    evidence: 'mixed',
    caveat: 'Color alone cannot create trust or loyalty.',
  },
  calm: {
    text: 'Soft, muted hues may make a composition feel less visually urgent.',
    evidence: 'weak',
    caveat: 'Calm is personal; contrast and context also shape the mood.',
  },
  warmth: {
    text: 'Coral and orange hues are commonly used to make designs feel welcoming.',
    evidence: 'mixed',
    caveat: 'Warm colors can also feel loud or intense when highly saturated.',
  },
  cozy: {
    text: 'Earthy browns and creams can suggest familiar, comfortable materials.',
    evidence: 'weak',
    caveat: 'The effect depends on imagery, culture, and individual associations.',
  },
  energy: {
    text: 'Bright yellows and oranges can give a composition a lively visual presence.',
    evidence: 'mixed',
    caveat: 'High intensity can tire the eye when used across large areas.',
  },
  excited: {
    text: 'Vivid, contrasting hues can make a design feel more animated.',
    evidence: 'weak',
    caveat: 'There is no single color recipe for excitement.',
  },
  speedy: {
    text: 'Crisp blues and cyan are often used to communicate clarity and efficiency.',
    evidence: 'mixed',
    caveat: 'Speed also depends on layout, wording, and product performance.',
  },
  bold: {
    text: 'Strong red against a dark ground creates a forceful, high-contrast look.',
    evidence: 'mixed',
    caveat: 'Red meanings shift with context and culture.',
  },
  playful: {
    text: 'Light, varied hues can make a palette feel informal and approachable.',
    evidence: 'weak',
    caveat: 'Playfulness is a design impression, not a guaranteed response.',
  },
  fresh: {
    text: 'Greens and mint shades are often associated with nature and renewal.',
    evidence: 'mixed',
    caveat: 'These associations are not universal and may feel different by context.',
  },
  creative: {
    text: 'Purple with teal offers an expressive mix of cool hues.',
    evidence: 'weak',
    caveat: 'No palette can establish creativity on its own.',
  },
  luxury: {
    text: 'Dark neutrals with restrained gold can suggest polish and exclusivity.',
    evidence: 'weak',
    caveat: 'Luxury is communicated through the whole experience, not color alone.',
  },
  royal: {
    text: 'Purple and gold have a long history of use in ceremonial designs.',
    evidence: 'mixed',
    caveat: 'Those historical meanings vary across places and periods.',
  },
  modern: {
    text: 'Quiet neutrals with one clear accent can feel restrained and current.',
    evidence: 'weak',
    caveat: 'What feels modern changes over time.',
  },
  futuristic: {
    text: 'Neon cyan and violet on a dark ground can evoke digital interfaces.',
    evidence: 'weak',
    caveat: 'This is a familiar design convention, not a universal association.',
  },
};
