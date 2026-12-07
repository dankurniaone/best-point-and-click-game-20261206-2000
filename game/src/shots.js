// Screenshot staging for ?shot=harbor|workshop|lamp|win.
// Each shot plays the real game forward into a fixed state and freezes it, so the
// frame is what a real play session looks like and the same seed always gives it.

import { LINES, tamLines } from './dialogue.js';
import { say } from './state.js';

/** Put `state` into the named shot scene. Any other name is the harbor cover. */
export function stageShot(name, state) {
  state.screen = 'play';
  state.shotMode = true;
  state.showHelp = false;
  if (name === 'workshop') {
    state.scene = 'workshop';
    state.flags.doorUnlocked = true;
    state.flags.drawerOpen = true;
    state.flags.prismFound = true;
    state.inventory = ['ragOiled', 'wick', 'matches'];
    state.miri.x = 420;
    state.miri.targetX = 420;
    state.miri.facing = 1;
    state.hovered = { id: 'lens', x: 280, y: 380, w: 110, h: 110, label: 'Great lens', verb: 'Clean', walkTo: 330, action: 'useLens' };
    say(state, LINES.lensDirty);
    state.dialogueShown = state.dialogue[0].text.length;
    return;
  }
  if (name === 'cellar') {
    state.scene = 'cellar';
    state.flags.doorUnlocked = true;
    state.flags.prismFound = true;
    state.inventory = ['key', 'prism', 'canFull', 'rag'];
    state.miri.x = 560;
    state.miri.targetX = 560;
    state.miri.facing = 1;
    state.hovered = { id: 'seaChest', x: 700, y: 480, w: 220, h: 150, label: 'Sea-chest', verb: 'Pry open', walkTo: 780, action: 'useChest' };
    say(state, LINES.chestOpen);
    state.dialogueShown = state.dialogue[0].text.length;
    return;
  }
  if (name === 'lamp') {
    state.scene = 'lamp';
    state.flags.doorUnlocked = true;
    state.flags.drawerOpen = true;
    state.flags.lensClean = true;
    state.flags.wickInstalled = true;
    state.inventory = ['matches', 'canFull'];
    state.miri.x = 470;
    state.miri.targetX = 470;
    state.miri.facing = 1;
    state.hovered = { id: 'assembly', x: 580, y: 280, w: 130, h: 370, label: 'Lamp housing', verb: 'Use', walkTo: 640, action: 'useLamp' };
    say(state, LINES.lampWickIn);
    state.dialogueShown = state.dialogue[0].text.length;
    return;
  }
  if (name === 'win') {
    state.scene = 'lamp';
    state.flags.doorUnlocked = true;
    state.flags.drawerOpen = true;
    state.flags.lensClean = true;
    state.flags.wickInstalled = true;
    state.flags.lampLit = true;
    state.flags.prismFound = true;
    state.flags.prismInstalled = true;
    state.won = true;
    state.wonAt = state.startedAt + 4 * 60000;
    state.moves = 24;
    state.inventory = ['canFull', 'matches'];
    state.miri.x = 470;
    state.miri.targetX = 470;
    state.miri.facing = 1;
    state.dialogue = [];
    return;
  }
  state.scene = 'harbor';
  state.inventory = ['canEmpty', 'rag'];
  state.miri.x = 430;
  state.miri.targetX = 430;
  state.miri.facing = 1;
  state.hovered = { id: 'tam', x: 596, y: 480, w: 96, h: 170, label: 'Old Tam', verb: 'Talk to', walkTo: 560, action: 'talkTam' };
  say(state, tamLines(state.flags).slice(0, 2));
  state.dialogueShown = state.dialogue[0].text.length;
}
