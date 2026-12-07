// Every object Miri can carry, and what it looks like in the inventory strip.
// One job: item data only. Combinations live in state.js.

export const ITEMS = {
  hook: {
    id: 'hook',
    name: 'Lucky hook',
    blurb: 'Tam’s brass fishing hook, bent from thirty years of luck.',
  },
  key: {
    id: 'key',
    name: 'Brass key',
    blurb: 'Heavy, warm from Tam’s pocket. It fits the lighthouse door.',
  },
  canEmpty: {
    id: 'canEmpty',
    name: 'Oil can (empty)',
    blurb: 'Light as a feather. The lamp drinks oil, not air.',
  },
  canFull: {
    id: 'canFull',
    name: 'Oil can (full)',
    blurb: 'Sloshes, dark and sweet-smelling. Enough for one long night.',
  },
  rag: {
    id: 'rag',
    name: 'Clean rag',
    blurb: 'Stiff with salt, but clean. Good for wiping soot.',
  },
  ragOiled: {
    id: 'ragOiled',
    name: 'Oiled rag',
    blurb: 'Dark with lamp oil. It will cut through the soot on the lens.',
  },
  matches: {
    id: 'matches',
    name: 'Matches',
    blurb: 'A waxed box, dry as bone. One spark is all the lamp needs.',
  },
  wick: {
    id: 'wick',
    name: 'Spare wick',
    blurb: 'A fresh cotton wick, still in its paper sleeve.',
  },
  prism: {
    id: 'prism',
    name: 'Spare prism',
    blurb: 'A glass prism, cut to throw the lamp’s beam twice as far.',
  },
};

/** The order items show in the inventory strip. */
export const INVENTORY_ORDER = ['hook', 'key', 'canEmpty', 'canFull', 'rag', 'ragOiled', 'matches', 'wick', 'prism'];
