// input.js - mouse and keyboard: click to walk, hover labels, E to interact.
import { HOTSPOTS, WORLD } from './world.js';

export function hotspotAt(state, mx, my) {
  for (const h of HOTSPOTS) {
    if (h.id === 'key' && !(state.flags.fedCat && !state.flags.hasKey)) continue;
    if (mx >= h.x && mx <= h.x + h.w && my >= h.y && my <= h.y + h.h) return h;
  }
  return null;
}

export function inventoryAt(mx, my, inv) {
  if (my < 682 || my > 714) return null;
  for (let i = 0; i < inv.length; i++) {
    const x = 150 + i * 240;
    if (mx >= x && mx <= x + 224) return inv[i];
  }
  return null;
}

export function bindInput(canvas, state, inv, onInteract) {
  const keys = {};
  function toGame(e) {
    const r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) * (WORLD.width / r.width), y: (e.clientY - r.top) * (WORLD.height / r.height) };
  }
  canvas.addEventListener('mousemove', (e) => {
    const p = toGame(e);
    const h = hotspotAt(state, p.x, p.y);
    state.hover = h ? h.id : null;
    canvas.style.cursor = h ? 'pointer' : 'default';
    canvas.title = h ? h.verb + ' ' + h.name : '';
  });
  canvas.addEventListener('click', (e) => {
    const p = toGame(e);
    const item = inventoryAt(p.x, p.y, inv);
    if (item) { state.selectedItem = state.selectedItem === item ? null : item; return; }
    const h = hotspotAt(state, p.x, p.y);
    if (h) {
      state.keeper.targetX = h.walkX;
      state.pendingAction = h.id;
    } else {
      state.keeper.targetX = Math.max(40, Math.min(1240, p.x));
      state.pendingAction = null;
    }
  });
  window.addEventListener('keydown', (e) => { keys[e.key.toLowerCase()] = true; });
  window.addEventListener('keyup', (e) => { keys[e.key.toLowerCase()] = false; });
  return { keys, onInteract };
}

export function stepKeyboard(state, keys, dt) {
  const speed = 260;
  let moved = false;
  if (keys['a'] || keys['arrowleft']) { state.keeper.x -= speed * dt; state.keeper.facing = -1; moved = true; }
  if (keys['d'] || keys['arrowright']) { state.keeper.x += speed * dt; state.keeper.facing = 1; moved = true; }
  if (moved) { state.keeper.targetX = null; state.keeper.walking = true; }
  state.keeper.x = Math.max(40, Math.min(1240, state.keeper.x));
  return moved;
}

export function nearestHotspot(state) {
  let best = null, bestD = 1e9;
  for (const h of HOTSPOTS) {
    if (h.id === 'key' && !(state.flags.fedCat && !state.flags.hasKey)) continue;
    const d = Math.abs(state.keeper.x - h.walkX);
    if (d < bestD) { bestD = d; best = h; }
  }
  return bestD < 90 ? best : null;
}
