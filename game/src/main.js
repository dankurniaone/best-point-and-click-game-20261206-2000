// Entry point: the loop. One job: tick the walk and the typewriter, then draw.
// Shot mode (?shot=harbor|workshop|lamp|win) stages a fixed scene and draws one frame.

import { VIEW_H, VIEW_W } from './config.js';
import { attachInput } from './input.js';
import { render } from './render.js';
import { stageShot } from './shots.js';
import { createGame, dialogueDone } from './state.js';
import { updateWalk } from './walk.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = VIEW_W;
canvas.height = VIEW_H;

const state = createGame();
window.__game = state;
attachInput(canvas, state);

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot) {
  stageShot(shot, state);
  render(ctx, state, 2.5);
} else {
  let last = performance.now();
  const status = document.getElementById('status');
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    updateWalk(state, dt);
    if (!dialogueDone(state)) {
      const line = state.dialogue[state.dialogueIndex];
      if (line && state.dialogueShown < line.text.length) {
        state.dialogueShown = Math.min(line.text.length, state.dialogueShown + dt * 55);
        status.textContent = `${line.who}: ${line.text.slice(0, state.dialogueShown)}`;
      }
    }
    render(ctx, state, now / 1000);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
