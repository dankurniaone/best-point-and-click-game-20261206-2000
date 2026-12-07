// The game's memory: flags, inventory, dialogue queue, and what every click does.
// One job: rules. Painting lives in render.js, scenes in scenes.js.

import { LINES, tamLines } from './dialogue.js';
import { SCENES } from './scenes.js';

export function createGame() {
  return {
    scene: 'harbor',
    screen: 'title',
    shotMode: false,
    flags: {
      hookFound: false,
      keyGiven: false,
      doorUnlocked: false,
      drawerOpen: false,
      lensClean: false,
      wickInstalled: false,
      lampLit: false,
      prismFound: false,
      prismInstalled: false,
    },
    inventory: ['canEmpty', 'rag'],
    selected: null,
    miri: { x: 200, targetX: 200, facing: 1, walking: false },
    dialogue: [],
    dialogueIndex: 0,
    dialogueShown: 0,
    pendingAction: null,
    hovered: null,
    moves: 0,
    startedAt: Date.now(),
    wonAt: null,
    won: false,
    showHelp: false,
  };
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function addItem(state, id) {
  if (!hasItem(state, id)) state.inventory.push(id);
}

export function removeItem(state, id) {
  state.inventory = state.inventory.filter((item) => item !== id);
  if (state.selected === id) state.selected = null;
}

/** Queue lines in the dialogue box. */
export function say(state, lines) {
  state.dialogue = lines;
  state.dialogueIndex = 0;
  state.dialogueShown = 0;
}

export function dialogueDone(state) {
  return state.dialogue.length === 0;
}

export function advanceDialogue(state) {
  const line = state.dialogue[state.dialogueIndex];
  if (!line) return;
  if (state.dialogueShown < line.text.length) {
    state.dialogueShown = line.text.length;
    return;
  }
  state.dialogueIndex += 1;
  state.dialogueShown = 0;
  if (state.dialogueIndex >= state.dialogue.length) state.dialogue = [];
}

export function changeScene(state, sceneId, entryX) {
  state.scene = sceneId;
  state.miri.x = entryX;
  state.miri.targetX = entryX;
  state.miri.walking = false;
  state.pendingAction = null;
  state.hovered = null;
}

/** Walk Miri to a hotspot, then run its action. */
export function walkToHotspot(state, hotspot, usedItem) {
  state.miri.targetX = hotspot.walkTo;
  state.miri.walking = true;
  state.pendingAction = { action: hotspot.action, item: usedItem ?? null, hotspot };
  state.moves += 1;
}

/** Run the action Miri arrived for. */
export function runAction(state, action, item) {
  const f = state.flags;
  switch (action) {
    case 'talkTam':
      say(state, tamLines(f));
      if (f.hookFound && !f.keyGiven) {
        removeItem(state, 'hook');
        addItem(state, 'key');
        f.keyGiven = true;
      }
      return;
    case 'searchCrates':
      if (!f.hookFound) {
        f.hookFound = true;
        addItem(state, 'hook');
        say(state, LINES.cratesFirst);
      } else say(state, LINES.cratesEmpty);
      return;
    case 'useBarrel':
      if (item === 'canEmpty') {
        removeItem(state, 'canEmpty');
        addItem(state, 'canFull');
        say(state, LINES.barrelFull);
      } else if (hasItem(state, 'canFull')) say(state, LINES.barrelFull);
      else say(state, LINES.barrelEmpty);
      return;
    case 'examineBoat':
      say(state, LINES.boat);
      return;
    case 'examineGulls':
      say(state, LINES.gulls);
      return;
    case 'goBase':
      changeScene(state, 'base', 100);
      return;
    case 'goCellar':
      changeScene(state, 'cellar', 120);
      return;
    case 'useChest':
      if (f.prismFound) say(state, LINES.chestEmpty);
      else if (item === 'hook' || item === 'key') {
        f.prismFound = true;
        addItem(state, 'prism');
        say(state, LINES.chestOpen);
      } else say(state, LINES.chestLocked);
      return;
    case 'examineBarrels':
      say(state, LINES.barrels);
      return;
    case 'examineCellarLantern':
      say(state, LINES.cellarLantern);
      return;
    case 'examineCellarWindow':
      say(state, LINES.cellarWindow);
      return;
    case 'goHarbor':
      changeScene(state, 'harbor', 1100);
      return;
    case 'useDoor':
      if (item === 'key' || f.doorUnlocked) {
        if (!f.doorUnlocked) {
          f.doorUnlocked = true;
          say(state, LINES.doorUnlocked);
        } else changeScene(state, 'workshop', 110);
      } else say(state, LINES.doorLocked);
      return;
    case 'examineNotice':
      say(state, LINES.notice);
      return;
    case 'openTackle':
      if (!hasItem(state, 'matches')) {
        addItem(state, 'matches');
        say(state, LINES.tackle);
      } else say(state, [{ who: 'Miri', text: 'Just hooks and line now. I already took the matches.' }]);
      return;
    case 'goWorkshop':
      if (f.doorUnlocked) changeScene(state, 'workshop', 110);
      else say(state, LINES.doorLocked);
      return;
    case 'useLens':
      if (item === 'ragOiled') {
        if (!f.lensClean) {
          f.lensClean = true;
          say(state, LINES.lensClean);
        } else say(state, LINES.lensClean);
      } else if (f.lensClean) say(state, LINES.lensClean);
      else say(state, LINES.lensDirty);
      return;
    case 'useDrawer':
      if (f.drawerOpen) say(state, LINES.drawerOpen);
      else if (item === 'hook' || item === 'key') {
        f.drawerOpen = true;
        addItem(state, 'wick');
        say(state, LINES.drawerOpen);
      } else say(state, LINES.drawerStuck);
      return;
    case 'examineBench':
      say(state, LINES.workbench);
      return;
    case 'examineWindow':
      say(state, LINES.workshopWindow);
      return;
    case 'goLamp':
      changeScene(state, 'lamp', 120);
      return;
    case 'useLamp':
      if (item === 'prism') {
        if (!f.wickInstalled) say(state, LINES.needWickFirst);
        else if (!f.prismInstalled) {
          f.prismInstalled = true;
          removeItem(state, 'prism');
          say(state, LINES.prismIn);
        } else say(state, LINES.prismIn);
      } else if (item === 'wick' && !f.wickInstalled) {
        f.wickInstalled = true;
        removeItem(state, 'wick');
        say(state, LINES.lampWickIn);
      } else if (item === 'matches') {
        if (!f.wickInstalled) say(state, LINES.needWickFirst);
        else if (!f.lensClean) say(state, LINES.needCleanLens);
        else {
          f.lampLit = true;
          state.won = true;
          state.wonAt = Date.now();
          say(state, f.prismInstalled ? LINES.lampLitPrism : LINES.lampLit);
        }
      } else if (item === 'canFull') {
        say(state, [{ who: 'Miri', text: 'The lamp housing takes a wick, not a pour. The oil went in at the base, long ago.' }]);
      } else if (f.wickInstalled) say(state, LINES.lampWickIn);
      else say(state, LINES.lampNoWick);
      return;
    case 'useCrank':
      say(state, LINES.crank);
      return;
    case 'examineLampWindow':
      say(state, LINES.lampWindow);
      return;
    default:
      say(state, LINES.wrongUse);
  }
}

/** Combine two inventory items, or use one on a hotspot. Returns true when it did something. */
export function useItemOn(state, itemId, hotspot) {
  if (hotspot) {
    walkToHotspot(state, hotspot, itemId);
    return true;
  }
  return false;
}

/** Combine an inventory item with another inventory item. */
export function combineItems(state, first, second) {
  const pair = [first, second].sort().join('+');
  if (pair === 'canFull+rag') {
    removeItem(state, 'rag');
    addItem(state, 'ragOiled');
    say(state, [{ who: 'Miri', text: 'I wet the rag with lamp oil. Now it will cut the soot instead of smearing it.' }]);
    return true;
  }
  say(state, LINES.wrongUse);
  return false;
}

export function currentScene(state) {
  return SCENES[state.scene];
}

/** Hotspot under a point, in scene coordinates. */
export function hotspotAt(state, x, y) {
  const scene = currentScene(state);
  for (const spot of scene.hotspots) {
    if (x >= spot.x && x <= spot.x + spot.w && y >= spot.y && y <= spot.y + spot.h) return spot;
  }
  return null;
}
