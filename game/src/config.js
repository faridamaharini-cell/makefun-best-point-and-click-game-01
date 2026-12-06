// Shared constants for The Clockwork Lighthouse.
export const W = 1280;
export const H = 720;
export const HUD_H = 96;            // inventory strip height at the bottom
export const SCENE_H = H - HUD_H;   // playable scene height (624)

// A tiny deterministic RNG so staged screenshots are identical every run.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const COLORS = {
  ink: '#1c2138',
  parchment: '#f3e6c8',
  parchmentDark: '#d9c49a',
  gold: '#e8b64c',
  brass: '#c9973f',
  teal: '#3fa7a0',
  red: '#c65b4e',
  panel: 'rgba(12, 16, 34, 0.88)',
  panelBorder: '#e8b64c',
};

// The prism order the keeper's note teaches (also the puzzle solution).
export const PRISM_ORDER = ['amber', 'emerald', 'azure'];
export const PRISM_LABEL = { amber: 'Amber prism', emerald: 'Emerald prism', azure: 'Azure prism' };
