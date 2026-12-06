// Shared constants for The Last Light of Brinewick.
// One job: numbers and colours every other module agrees on.

export const VIEW_W = 1280;
export const VIEW_H = 800;
export const GROUND_Y = 648;
export const INVENTORY_Y = 706;
export const INVENTORY_H = 94;
export const DIALOGUE_Y = 560;
export const WALK_SPEED = 260;

export const PALETTE = {
  duskSkyTop: '#2b3a67',
  duskSkyMid: '#7a5a7e',
  duskSkyLow: '#e08a4e',
  seaDeep: '#1d3a4a',
  seaLight: '#3f7d8c',
  woodDark: '#5a3d28',
  woodLight: '#8a6238',
  stoneDark: '#4a4a55',
  stoneLight: '#8d8d99',
  brass: '#d9a441',
  brassDark: '#9a6f22',
  lampGlow: '#ffd98a',
  ink: '#1c1a22',
  paper: '#f4e8c8',
  paperDark: '#d8c69a',
  miriCoat: '#b8452f',
  miriScarf: '#e8b23a',
  tamCoat: '#3f5a52',
};

/** Deterministic random from a seed, so every render of a scene paints the same. */
export function seededRandom(seed) {
  let value = seed >>> 0;
  return function next() {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

/** Clamp a number into a range. */
export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
