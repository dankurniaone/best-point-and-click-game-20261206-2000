// Miri's walk: one job, move her along the ground line toward her target.
// When she arrives, the pending action in state.js runs.

import { WALK_SPEED, clamp } from './config.js';
import { currentScene, runAction } from './state.js';

/** Advance the walk by `dt` seconds. Returns true when an action fired on arrival. */
export function updateWalk(state, dt) {
  const miri = state.miri;
  if (!miri.walking) return false;
  const scene = currentScene(state);
  const target = clamp(miri.targetX, scene.walkMinX, scene.walkMaxX);
  const distance = target - miri.x;
  const step = Math.sign(distance) * WALK_SPEED * dt;
  if (Math.abs(distance) <= Math.abs(step)) {
    miri.x = target;
    miri.walking = false;
    if (state.pendingAction) {
      const pending = state.pendingAction;
      state.pendingAction = null;
      runAction(state, pending.action, pending.item);
      return true;
    }
    return false;
  }
  miri.facing = distance > 0 ? 1 : -1;
  miri.x += step;
  return false;
}
