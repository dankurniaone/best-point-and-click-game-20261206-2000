// Every word in the game: Tam's lines, Miri's thoughts, and the objective line.
// Tam remembers what Miri did. His lines change with the flags in state.js.

/** Tam's greeting, picked by what has happened so far. */
export function tamLines(flags) {
  if (flags.lampLit) {
    return [
      { who: 'Old Tam', text: 'There she burns! The fleet will see her from ten miles out.' },
      { who: 'Old Tam', text: 'You did it, keeper. Your gran would be proud of you tonight.' },
      { who: 'Miri', text: 'She was the keeper before me. I just kept the light.' },
    ];
  }
  if (flags.prismFound && !flags.lampLit) {
    return [
      { who: 'Old Tam', text: 'You found Gran’s prism, down in the cellar? She always said the beam could reach the far rocks with that glass in place.' },
      { who: 'Old Tam', text: 'Fit it in the lamp housing before you strike the match, mind. A brighter beam for a darker night.' },
      { who: 'Miri', text: 'Gran thought of everything. The fleet will see us from the far rocks tonight.' },
    ];
  }
  if (flags.keyGiven) {
    return [
      { who: 'Old Tam', text: 'Door’s yours now, Miri. Mind the drawer in the workshop.' },
      { who: 'Old Tam', text: 'It sticks something awful. A hook would pry it open, mind — or that brass key of yours, if you’re careful.' },
      { who: 'Miri', text: 'A key that opens doors and drawers. Tam’s key earns its keep.' },
    ];
  }
  if (flags.hookFound) {
    return [
      { who: 'Old Tam', text: 'You found her? My lucky hook, after all these years?' },
      { who: 'Old Tam', text: 'Hand her over, love, and the brass key to the lighthouse is yours.' },
      { who: 'Miri', text: 'A fair trade. The fleet needs that light more than I need a hook.' },
    ];
  }
  return [
    { who: 'Old Tam', text: 'The fleet comes home at dusk, Miri. No light, no harbor.' },
    { who: 'Old Tam', text: 'I’d lend you the brass key myself, but I lost my lucky hook.' },
    { who: 'Old Tam', text: 'Somewhere in those crates, I reckon. Find it and we’ll talk.' },
    { who: 'Miri', text: 'One hook, one key, one lamp. I can do this.' },
  ];
}

/** One-off lines for examining things and for failed or story uses. */
export const LINES = {
  intro: [
    { who: 'Miri', text: 'Dusk is coming and the great lamp is dark. Gran trusted me with the light.' },
    { who: 'Miri', text: 'Oil, a clean lens, a fresh wick, one match. That is the whole job.' },
    { who: 'Miri', text: 'Old Tam has the brass key. I should start with him.' },
  ],
  cratesFirst: [
    { who: 'Miri', text: 'Ropes, nets, a cracked float... and there, under the tarpaulin.' },
    { who: 'Miri', text: 'Tam’s lucky hook. Brass, bent, and still lucky, by the look of it.' },
  ],
  cratesEmpty: [{ who: 'Miri', text: 'Just rope and salt now. The hook is already in my pocket.' }],
  barrelEmpty: [{ who: 'Miri', text: 'The barrel is full of lamp oil. I need my can to carry any of it.' }],
  barrelFull: [{ who: 'Miri', text: 'The can is full. That should keep the lamp burning all night.' }],
  boat: [
    { who: 'Miri', text: 'Tam’s boat, the Gullwing. She has carried him out forty winters.' },
    { who: 'Miri', text: 'Her paint is peeling, but her hull is sound. Like Tam himself.' },
  ],
  gulls: [{ who: 'Miri', text: 'The gulls know the weather before we do. They are all facing inland. Storm coming.' }],
  notice: [
    { who: 'Notice board', text: 'FLEET RETURNS AT DUSK. ALL BOATS IN BEFORE THE TIDE TURNS.' },
    { who: 'Notice board', text: 'KEEPER’S NOTE: LAMP DARK. DO NOT SAIL WITHOUT THE LIGHT.' },
  ],
  doorLocked: [
    { who: 'Miri', text: 'Locked fast. The brass key opens it, and Tam has the key.' },
  ],
  doorUnlocked: [
    { who: 'Miri', text: 'The key turns like it remembers the lock. Inside, the workshop waits.' },
  ],
  tackle: [
    { who: 'Miri', text: 'Tam’s tackle box. He leaves it here for the keeper. Matches, dry and waxed.' },
  ],
  lensDirty: [
    { who: 'Miri', text: 'The great lens is black with soot. No light gets through that.' },
    { who: 'Miri', text: 'A rag with oil on it would cut through this. A dry rag would only smear it.' },
  ],
  lensClean: [{ who: 'Miri', text: 'Clean as a window on a still morning. The light will fly through it now.' }],
  drawerStuck: [
    { who: 'Miri', text: 'The drawer is swollen shut with damp. My fingers can’t budge it.' },
    { who: 'Miri', text: 'Something thin and strong would pry it. A hook, maybe — or the brass key.' },
  ],
  drawerOpen: [
    { who: 'Miri', text: 'There. A spare wick, still in its paper sleeve. Gran always kept one ready.' },
  ],
  workbench: [
    { who: 'Miri', text: 'Gran’s workbench. Oil stains in the shape of her hands, almost.' },
    { who: 'Miri', text: 'Everything a keeper needs is here, if you know what to look for.' },
  ],
  workshopWindow: [{ who: 'Miri', text: 'From here I can see the whole harbor. The fleet will be a line of lights soon.' }],
  lampNoWick: [
    { who: 'Miri', text: 'The lamp housing is open. The old wick is burnt down to nothing.' },
    { who: 'Miri', text: 'It needs a fresh wick before it will hold a flame.' },
  ],
  lampWickIn: [
    { who: 'Miri', text: 'The new wick sits proud in its holder. The lens is clean. One match, and we are done.' },
  ],
  lampLit: [
    { who: 'Miri', text: 'There. The flame catches, and the whole room turns to gold.' },
    { who: 'Miri', text: 'The great lamp of Brinewick burns again. The fleet can come home.' },
  ],
  lampLitPrism: [
    { who: 'Miri', text: 'There. The flame catches the prism, and the beam doubles — it will reach the far rocks tonight.' },
    { who: 'Miri', text: 'Gran’s light, brighter than ever. The fleet can come home.' },
  ],
  chestLocked: [
    { who: 'Miri', text: 'Gran’s sea-chest, locked fast. The lid is swollen shut with damp.' },
    { who: 'Miri', text: 'Something thin and strong would pry it. The brass key is thin enough.' },
  ],
  chestOpen: [
    { who: 'Miri', text: 'The brass key slips under the lid and it pops open like a mussel.' },
    { who: 'Miri', text: 'Wrapped in oilcloth: Gran’s spare prism, cut to throw the beam twice as far.' },
  ],
  chestEmpty: [{ who: 'Miri', text: 'Just oilcloth and sawdust now. The prism is already in my pack.' }],
  barrels: [
    { who: 'Miri', text: 'Barrels of lamp oil and salt pork. Gran kept the spare prism down here, out of the damp.' },
    { who: 'Miri', text: 'The sea-chest is the only thing locked. Whatever she kept safe is in there.' },
  ],
  cellarLantern: [{ who: 'Miri', text: 'A hanging lantern, still burning low. Someone keeps this cellar lit. Gran, I suppose. Always Gran.' }],
  cellarWindow: [{ who: 'Miri', text: 'The moon over the water, and far away, a line of tiny lights. The fleet is out there, waiting for us.' }],
  prismIn: [
    { who: 'Miri', text: 'The prism clicks into the housing, right behind the lens. The flame will have somewhere bright to go.' },
  ],
  crank: [
    { who: 'Miri', text: 'The crank turns the lens, so the beam sweeps the sea instead of staring at one wave.' },
    { who: 'Miri', text: 'Gran oiled it every spring. It still turns smooth as butter.' },
  ],
  lampWindow: [{ who: 'Miri', text: 'From the top of the tower the sea goes on forever. Somewhere out there, the fleet is coming.' }],
  needWickFirst: [{ who: 'Miri', text: 'No wick, no flame. The lamp needs a fresh wick first.' }],
  needCleanLens: [{ who: 'Miri', text: 'The lens is too sooty to waste a match on. Clean it first.' }],
  wrongUse: [{ who: 'Miri', text: 'That won’t work here. Think, Miri. What does this actually need?' }],
  win: [
    { who: 'Miri', text: 'The beam sweeps out over the water, and far away, the first lights answer.' },
    { who: 'Miri', text: 'The fleet is coming home. Brinewick kept its light, and I kept my promise.' },
  ],
};

/** The objective line at the top of the screen, by progress. */
export function objectiveFor(flags) {
  if (flags.lampLit) return 'The lamp burns. The fleet is coming home.';
  if (flags.wickInstalled) return 'Light the lamp with a match.';
  if (flags.lensClean && flags.drawerOpen) return 'Fit the spare wick, then light the lamp.';
  if (flags.doorUnlocked && !flags.prismFound) return 'The cellar hides something bright. Then clean the lens and find a wick.';
  if (flags.doorUnlocked) return 'Clean the lens, find a spare wick, light the lamp.';
  if (flags.keyGiven) return 'Unlock the lighthouse door and climb to the workshop.';
  if (flags.hookFound) return 'Give Tam his lucky hook and take the brass key.';
  return 'Find Tam’s lucky hook in the crates.';
}
