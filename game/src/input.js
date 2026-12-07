// Mouse and keyboard: one job, turn player input into state changes.
// Clicking a hotspot walks Miri there first, then the action runs.

import { INVENTORY_H, INVENTORY_Y, VIEW_H, VIEW_W } from './config.js';
import { INVENTORY_ORDER } from './items.js';
import { LINES } from './dialogue.js';
import {
  advanceDialogue,
  combineItems,
  createGame,
  currentScene,
  dialogueDone,
  hotspotAt,
  say,
  walkToHotspot,
} from './state.js';

/** Convert a client point on the canvas to scene coordinates. */
export function toSceneCoords(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * VIEW_W,
    y: ((clientY - rect.top) / rect.height) * VIEW_H,
  };
}

/** Which inventory slot, if any, holds the point. */
function inventorySlotAt(state, x, y) {
  if (y < INVENTORY_Y || y > INVENTORY_Y + INVENTORY_H) return null;
  let slot = 0;
  for (const id of INVENTORY_ORDER) {
    if (!state.inventory.includes(id)) continue;
    const sx = 180 + slot * 84;
    if (x >= sx && x <= sx + 70 && y >= INVENTORY_Y + 12 && y <= INVENTORY_Y + 82) return id;
    slot += 1;
  }
  return null;
}

/** Attach input handlers to the canvas. Mutates `state` in place. */
export function attachInput(canvas, state) {
  canvas.addEventListener('mousemove', (event) => {
    const point = toSceneCoords(canvas, event.clientX, event.clientY);
    state.mouse = point;
    state.hovered = hotspotAt(state, point.x, point.y);
    state.hoveredItem = inventorySlotAt(state, point.x, point.y);
  });

  canvas.addEventListener('mouseleave', () => {
    state.mouse = null;
    state.hovered = null;
    state.hoveredItem = null;
  });

  canvas.addEventListener('click', (event) => {
    const point = toSceneCoords(canvas, event.clientX, event.clientY);
    handleClick(state, point.x, point.y);
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      state.selected = null;
      state.showHelp = false;
      return;
    }
    if (event.key === 'h' || event.key === 'H') {
      state.showHelp = !state.showHelp;
      return;
    }
    if (event.key === 'Tab') {
      event.preventDefault();
      cycleHotspot(state);
      return;
    }
    const digit = parseInt(event.key, 10);
    if (digit >= 1 && digit <= 9) {
      const id = state.inventory[digit - 1];
      if (id) state.selected = state.selected === id ? null : id;
    }
  });
}

function cycleHotspot(state) {
  const scene = currentScene(state);
  const spots = scene.hotspots;
  const index = spots.indexOf(state.hovered);
  const next = spots[(index + 1) % spots.length];
  state.hovered = next;
  state.mouse = { x: next.x + next.w / 2, y: next.y + next.h / 2 };
}

function handleClick(state, x, y) {
  if (state.screen === 'title') {
    state.screen = 'play';
    say(state, LINES.intro);
    return;
  }
  if (state.won) {
    if (x >= VIEW_W / 2 - 110 && x <= VIEW_W / 2 + 110 && y >= 430 && y <= 482) {
      const fresh = createGame();
      fresh.screen = 'play';
      Object.assign(state, fresh);
      say(state, LINES.intro);
    }
    return;
  }
  if (state.showHelp) {
    state.showHelp = false;
    return;
  }
  if (!dialogueDone(state)) {
    advanceDialogue(state);
    return;
  }
  const slot = inventorySlotAt(state, x, y);
  if (slot) {
    if (state.selected && state.selected !== slot) {
      combineItems(state, state.selected, slot);
      state.selected = null;
    } else {
      state.selected = state.selected === slot ? null : slot;
    }
    return;
  }
  const spot = hotspotAt(state, x, y);
  if (spot) {
    const item = state.selected;
    state.selected = null;
    walkToHotspot(state, spot, item);
    return;
  }
  if (state.selected) state.selected = null;
  state.miri.targetX = Math.max(currentScene(state).walkMinX, Math.min(currentScene(state).walkMaxX, x));
  state.miri.walking = true;
  state.pendingAction = null;
}
