// Everything the player sees: scenes, Miri, hotspot labels, dialogue, inventory, cursor.
// One job: draw the current state. No rules live here.

import { GROUND_Y, INVENTORY_H, INVENTORY_Y, PALETTE, VIEW_H, VIEW_W, clamp } from './config.js';
import { ITEMS, INVENTORY_ORDER } from './items.js';
import { objectiveFor } from './dialogue.js';
import { currentScene, dialogueDone } from './state.js';
import { drawMiri } from './scenes.js';

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** A small painted icon for an inventory item. */
export function drawItemIcon(ctx, id, x, y, size) {
  const s = size / 64;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.lineWidth = 3;
  if (id === 'hook') {
    ctx.strokeStyle = PALETTE.brass;
    ctx.beginPath();
    ctx.moveTo(32, 8);
    ctx.lineTo(32, 38);
    ctx.arc(32, 44, 10, Math.PI * 1.5, Math.PI * 0.4);
    ctx.stroke();
    ctx.fillStyle = PALETTE.brass;
    ctx.fillRect(26, 6, 12, 5);
  } else if (id === 'key') {
    ctx.strokeStyle = PALETTE.brass;
    ctx.beginPath();
    ctx.arc(24, 24, 12, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(34, 30);
    ctx.lineTo(52, 48);
    ctx.moveTo(46, 42);
    ctx.lineTo(52, 36);
    ctx.moveTo(50, 46);
    ctx.lineTo(56, 40);
    ctx.stroke();
  } else if (id === 'canEmpty' || id === 'canFull') {
    ctx.fillStyle = id === 'canFull' ? '#7a5a2e' : '#9a9aa8';
    ctx.beginPath();
    ctx.moveTo(12, 28);
    ctx.lineTo(28, 22);
    ctx.lineTo(44, 28);
    ctx.lineTo(44, 52);
    ctx.lineTo(12, 52);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#2e2a3a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(44, 30);
    ctx.quadraticCurveTo(58, 26, 56, 16);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(16, 24);
    ctx.quadraticCurveTo(20, 12, 30, 14);
    ctx.stroke();
    ctx.fillStyle = PALETTE.brass;
    ctx.fillRect(24, 18, 10, 6);
    if (id === 'canFull') {
      ctx.fillStyle = 'rgba(20, 14, 8, 0.55)';
      ctx.fillRect(16, 40, 24, 8);
    }
  } else if (id === 'rag' || id === 'ragOiled') {
    ctx.fillStyle = id === 'ragOiled' ? '#6b5a2e' : '#f4e8c8';
    ctx.beginPath();
    ctx.moveTo(10, 22);
    ctx.quadraticCurveTo(22, 10, 34, 16);
    ctx.quadraticCurveTo(48, 10, 54, 22);
    ctx.quadraticCurveTo(58, 38, 48, 50);
    ctx.quadraticCurveTo(34, 58, 18, 50);
    ctx.quadraticCurveTo(6, 38, 10, 22);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.3)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(16, 32);
    ctx.quadraticCurveTo(32, 26, 48, 32);
    ctx.moveTo(18, 42);
    ctx.quadraticCurveTo(32, 38, 46, 42);
    ctx.stroke();
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.beginPath();
    ctx.moveTo(40, 14);
    ctx.lineTo(54, 22);
    ctx.lineTo(44, 30);
    ctx.closePath();
    ctx.fill();
  } else if (id === 'matches') {
    ctx.fillStyle = '#b8452f';
    ctx.fillRect(12, 20, 40, 26);
    ctx.fillStyle = '#f4e8c8';
    ctx.fillRect(12, 20, 40, 10);
    ctx.fillStyle = PALETTE.ink;
    ctx.fillRect(12, 46, 40, 4);
    ctx.fillStyle = '#e8b23a';
    ctx.fillRect(18, 30, 4, 10);
    ctx.fillRect(28, 30, 4, 10);
    ctx.fillRect(38, 30, 4, 10);
  } else if (id === 'wick') {
    ctx.strokeStyle = '#f4e8c8';
    ctx.beginPath();
    ctx.moveTo(32, 10);
    ctx.lineTo(32, 52);
    ctx.stroke();
    ctx.strokeStyle = '#d8c69a';
    ctx.beginPath();
    ctx.moveTo(24, 52);
    ctx.lineTo(40, 52);
    ctx.stroke();
    ctx.fillStyle = '#d8c69a';
    ctx.fillRect(20, 14, 24, 10);
  } else if (id === 'prism') {
    ctx.fillStyle = 'rgba(216, 228, 240, 0.95)';
    ctx.beginPath();
    ctx.moveTo(32, 10);
    ctx.lineTo(54, 50);
    ctx.lineTo(10, 50);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#8fa8c8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(32, 10);
    ctx.lineTo(54, 50);
    ctx.lineTo(10, 50);
    ctx.closePath();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 233, 176, 0.9)';
    ctx.beginPath();
    ctx.moveTo(32, 22);
    ctx.lineTo(44, 44);
    ctx.stroke();
  }
  ctx.restore();
}

function drawHotspotMarkers(ctx, state, t) {
  const scene = currentScene(state);
  const showAll = state.shotMode === true;
  for (const spot of scene.hotspots) {
    const active = state.hovered === spot || showAll;
    const cx = spot.x + spot.w / 2;
    const cy = spot.y + spot.h / 2;
    const pulse = 0.6 + 0.4 * Math.sin(t * 3 + spot.x);
    ctx.fillStyle = active ? 'rgba(255, 233, 176, 0.95)' : `rgba(255, 233, 176, ${0.35 * pulse})`;
    ctx.beginPath();
    ctx.arc(cx, cy, active ? 7 : 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(28, 26, 34, 0.6)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, active ? 12 : 9, 0, Math.PI * 2);
    ctx.stroke();
    if (active) {
      const label = `${spot.verb} ${spot.label}`;
      ctx.font = '600 15px Georgia, serif';
      const w = ctx.measureText(label).width + 20;
      const lx = clamp(cx - w / 2, 8, VIEW_W - w - 8);
      const ly = clamp(cy - spot.h / 2 - 34, 8, VIEW_H - 40);
      ctx.fillStyle = 'rgba(28, 26, 34, 0.88)';
      roundRect(ctx, lx, ly, w, 26, 13);
      ctx.fill();
      ctx.fillStyle = '#ffe9b0';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, lx + w / 2, ly + 14);
    }
  }
}

function drawDialogue(ctx, state) {
  if (dialogueDone(state)) return;
  const line = state.dialogue[state.dialogueIndex];
  if (!line) return;
  const text = line.text.slice(0, state.dialogueShown);
  ctx.fillStyle = 'rgba(28, 26, 34, 0.92)';
  roundRect(ctx, 90, 596, 1100, 100, 14);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 2;
  roundRect(ctx, 90, 596, 1100, 100, 14);
  ctx.stroke();
  ctx.fillStyle = PALETTE.brass;
  ctx.font = '700 17px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(line.who, 120, 626);
  ctx.fillStyle = '#f4e8c8';
  ctx.font = '19px Georgia, serif';
  wrapText(ctx, text, 120, 654, 1040, 24);
  ctx.fillStyle = 'rgba(244, 232, 200, 0.6)';
  ctx.font = '13px Georgia, serif';
  ctx.fillText('click to continue', 1080, 686);
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let cy = y;
  for (const word of words) {
    const test = line === '' ? word : `${line} ${word}`;
    if (ctx.measureText(test).width > maxWidth && line !== '') {
      ctx.fillText(line, x, cy);
      line = word;
      cy += lineHeight;
    } else line = test;
  }
  ctx.fillText(line, x, cy);
}

function drawInventory(ctx, state) {
  ctx.fillStyle = 'rgba(28, 26, 34, 0.9)';
  ctx.fillRect(0, INVENTORY_Y, VIEW_W, INVENTORY_H);
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(0, INVENTORY_Y, VIEW_W, 2);
  ctx.fillStyle = '#f4e8c8';
  ctx.font = '700 14px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('PACK', 24, INVENTORY_Y + 26);
  ctx.font = '13px Georgia, serif';
  ctx.fillStyle = 'rgba(244, 232, 200, 0.75)';
  const hint = state.selected
    ? `Using ${ITEMS[state.selected].name}: click a thing in the scene, or another item to combine.`
    : 'Click an item to use it. Click two items to combine them.';
  ctx.fillText(hint, 24, INVENTORY_Y + 74);
  let slot = 0;
  for (const id of INVENTORY_ORDER) {
    if (!state.inventory.includes(id)) continue;
    const x = 180 + slot * 84;
    const y = INVENTORY_Y + 12;
    const selected = state.selected === id;
    ctx.fillStyle = selected ? 'rgba(217, 164, 65, 0.5)' : 'rgba(244, 232, 200, 0.12)';
    roundRect(ctx, x, y, 70, 70, 10);
    ctx.fill();
    ctx.strokeStyle = selected ? PALETTE.brass : 'rgba(244, 232, 200, 0.35)';
    ctx.lineWidth = selected ? 3 : 1;
    roundRect(ctx, x, y, 70, 70, 10);
    ctx.stroke();
    drawItemIcon(ctx, id, x + 3, y + 3, 64);
    slot += 1;
  }
  const hoveredItem = state.hoveredItem;
  if (hoveredItem) {
    ctx.fillStyle = '#ffe9b0';
    ctx.font = '600 14px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText(`${ITEMS[hoveredItem].name} — ${ITEMS[hoveredItem].blurb}`, VIEW_W - 24, INVENTORY_Y + 26);
  }
}

function drawObjective(ctx, state) {
  const text = objectiveFor(state.flags);
  ctx.font = '600 16px Georgia, serif';
  const w = ctx.measureText(text).width + 48;
  ctx.fillStyle = 'rgba(28, 26, 34, 0.85)';
  roundRect(ctx, (VIEW_W - w) / 2, 14, w, 34, 17);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 1.5;
  roundRect(ctx, (VIEW_W - w) / 2, 14, w, 34, 17);
  ctx.stroke();
  ctx.fillStyle = '#ffe9b0';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, VIEW_W / 2, 32);
}

function drawCursor(ctx, state) {
  if (state.mouse == null) return;
  const { x, y } = state.mouse;
  ctx.fillStyle = 'rgba(28, 26, 34, 0.9)';
  ctx.beginPath();
  ctx.arc(x, y, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ffe9b0';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, 9, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#ffe9b0';
  ctx.beginPath();
  ctx.arc(x, y, 2.5, 0, Math.PI * 2);
  ctx.fill();
  if (state.selected) {
    ctx.font = '600 13px Georgia, serif';
    const label = ITEMS[state.selected].name;
    const w = ctx.measureText(label).width + 16;
    ctx.fillStyle = 'rgba(28, 26, 34, 0.88)';
    roundRect(ctx, x + 14, y + 12, w, 22, 11);
    ctx.fill();
    ctx.fillStyle = '#ffe9b0';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, x + 22, y + 24);
  }
}

function drawWin(ctx, state) {
  ctx.fillStyle = 'rgba(20, 18, 32, 0.82)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  const beam = ctx.createLinearGradient(680, 345, 1280, 345);
  beam.addColorStop(0, 'rgba(255, 233, 176, 0.55)');
  beam.addColorStop(1, 'rgba(255, 233, 176, 0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(680, 320);
  ctx.lineTo(1280, 250);
  ctx.lineTo(1280, 440);
  ctx.lineTo(680, 370);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffe9b0';
  for (let i = 0; i < 7; i += 1) {
    const fx = 1020 + i * 32;
    const fy = 330 + (i % 3) * 22;
    ctx.beginPath();
    ctx.arc(fx, fy, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 233, 176, 0.35)';
    ctx.fillRect(fx - 1, fy + 8, 2, 16);
    ctx.fillStyle = '#ffe9b0';
  }
  ctx.fillStyle = PALETTE.brass;
  ctx.font = '700 54px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('The Light Burns Again', VIEW_W / 2, 220);
  ctx.fillStyle = '#f4e8c8';
  ctx.font = '21px Georgia, serif';
  ctx.fillText('The beam sweeps out over the water, and far away, the first lights answer.', VIEW_W / 2, 280);
  ctx.fillText('The fleet is coming home. Brinewick kept its light, and Miri kept her promise.', VIEW_W / 2, 314);
  const minutes = Math.max(1, Math.round((state.wonAt - state.startedAt) / 60000));
  ctx.font = '600 18px Georgia, serif';
  ctx.fillStyle = '#ffe9b0';
  const prismNote = state.flags.prismInstalled ? ' · the prism doubled the beam' : '';
  ctx.fillText(`Finished in about ${minutes} minute${minutes === 1 ? '' : 's'} · ${state.moves} moves · 5 scenes · 9 objects${prismNote}`, VIEW_W / 2, 380);
  ctx.fillStyle = PALETTE.brass;
  roundRect(ctx, VIEW_W / 2 - 110, 430, 220, 52, 12);
  ctx.fill();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '700 20px Georgia, serif';
  ctx.fillText('Play again', VIEW_W / 2, 463);
}

function drawHelp(ctx) {
  ctx.fillStyle = 'rgba(20, 18, 32, 0.88)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.fillStyle = '#f4e8c8';
  ctx.font = '700 34px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('How to play', VIEW_W / 2, 180);
  ctx.font = '19px Georgia, serif';
  const lines = [
    'Click a thing in the scene and Miri walks over to it.',
    'Click an item in your pack, then click a thing to use it on.',
    'Click two pack items, one after the other, to combine them.',
    'Talk to Old Tam. He remembers what you do for him.',
    'Keys 1 to 9 pick pack items. Tab steps through hotspots. Esc closes this box.',
  ];
  lines.forEach((line, i) => ctx.fillText(line, VIEW_W / 2, 250 + i * 40));
}

function drawTitle(ctx, state) {
  ctx.fillStyle = 'rgba(20, 18, 32, 0.55)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.fillStyle = '#f4e8c8';
  ctx.font = '700 58px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('The Last Light', VIEW_W / 2, 250);
  ctx.fillText('of Brinewick', VIEW_W / 2, 318);
  ctx.fillStyle = PALETTE.brass;
  ctx.font = '20px Georgia, serif';
  ctx.fillText('A point and click tale in five scenes', VIEW_W / 2, 368);
  ctx.fillStyle = PALETTE.brass;
  roundRect(ctx, VIEW_W / 2 - 130, 420, 260, 56, 12);
  ctx.fill();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '700 21px Georgia, serif';
  ctx.fillText('Begin the evening', VIEW_W / 2, 456);
  ctx.fillStyle = 'rgba(244, 232, 200, 0.8)';
  ctx.font = '15px Georgia, serif';
  ctx.fillText('Click anywhere to start · H for help', VIEW_W / 2, 520);
}

const SHOT_CAPTIONS = {
  harbor: 'SCENE 1 · BRINEWICK HARBOR — find Tam’s lucky hook',
  base: 'THE LIGHTHOUSE BASE — the brass key opens the door',
  cellar: 'SCENE 2 · THE CELLAR — pry the sea-chest with the brass key',
  workshop: 'SCENE 3 · THE WORKSHOP — clean the great lens',
  lamp: 'SCENE 4 · THE LAMP ROOM — fit the wick, strike the match',
};

/** A caption tag drawn by the game itself in shot mode, so each screenshot says what it shows. */
function drawShotCaption(ctx, state) {
  const text = SHOT_CAPTIONS[state.scene];
  if (!text) return;
  ctx.font = '700 14px Georgia, serif';
  const w = ctx.measureText(text).width + 28;
  ctx.fillStyle = 'rgba(28, 26, 34, 0.88)';
  roundRect(ctx, 16, 14, w, 30, 15);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 1.5;
  roundRect(ctx, 16, 14, w, 30, 15);
  ctx.stroke();
  ctx.fillStyle = '#ffe9b0';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 30, 30);
}

/** Draw one frame of the game. `t` is seconds since load. */
export function render(ctx, state, t) {
  ctx.clearRect(0, 0, VIEW_W, VIEW_H);
  const scene = currentScene(state);
  scene.paint(ctx, t, state.flags);
  const miri = state.miri;
  const bob = miri.walking ? Math.sin(t * 14) * 2 : 0;
  drawMiri(ctx, miri.x, GROUND_Y + 4 + bob, 1.5, miri.facing);
  if (!state.won) drawHotspotMarkers(ctx, state, t);
  if (!state.won) drawObjective(ctx, state);
  if (state.shotMode && !state.won) drawShotCaption(ctx, state);
  if (state.screen === 'title') {
    drawTitle(ctx, state);
    return;
  }
  if (!state.won) {
    drawInventory(ctx, state);
    drawDialogue(ctx, state);
  }
  if (state.won) drawWin(ctx, state);
  else if (state.showHelp) drawHelp(ctx);
  if (!state.won) drawCursor(ctx, state);
}
