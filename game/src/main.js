// main.js - boot, game loop, interactions, and deterministic screenshot states (?shot=1..4).
import { newState, WORLD } from './world.js';
import { render } from './render.js';
import { bindInput, stepKeyboard, nearestHotspot } from './input.js';
import { hotspotLine, speakerFor, catLine } from './dialogue.js';
import { newInventory, addItem, removeItem, useItemOn } from './inventory.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const state = newState();
const inv = newInventory();
const input = bindInput(canvas, state, inv, null);

function say(speaker, line) { state.speaker = speaker; state.dialogue = line; }

function interact(id) {
  const f = state.flags;
  if (state.selectedItem) {
    const res = useItemOn(state.selectedItem, id, state);
    if (res.consume) removeItem(inv, res.consume);
    if (res.flag) f[res.flag] = true;
    if (state.selectedItem === 'key' && id === 'door') state.selectedItem = null;
    if (res.ok) state.selectedItem = null;
    say('Keeper Rowan', res.line);
    return;
  }
  if (id === 'cat') {
    f.metCat = true; f.talkedCount++;
    say('Miso', catLine(state));
    return;
  }
  if (id === 'key') {
    f.hasKey = true; addItem(inv, 'key');
    say('Keeper Rowan', hotspotLine('key', state));
    return;
  }
  if (id === 'door' && f.doorOpen && !f.lanternLit) {
    say('Keeper Rowan', 'Inside, the lantern reservoir is dry. Fill it from the oil drum with your wrench.');
    return;
  }
  if (id === 'boat' && f.lanternLit && !f.ended) {
    f.ended = true;
    say('Keeper Rowan', 'You push off with Miso in the bow. Behind you, Gullrock Light sweeps the dark. THE END.');
    return;
  }
  say(speakerFor(id), hotspotLine(id, state));
}

// Deterministic states for screenshots and quick testing: ?shot=1..4 or keys 1-4.
function applyShot(n) {
  const s = newState();
  const items = newInventory();
  if (n >= 2) { s.flags.metCat = true; s.flags.talkedCount = 1; s.keeper.x = 800; s.speaker = 'Miso'; s.dialogue = catLine(s); }
  if (n >= 3) {
    s.flags.fedCat = true; s.flags.hasKey = true; s.flags.doorOpen = true; s.flags.lanternLit = true;
    items.splice(items.indexOf('sardine'), 1); items.push('key');
    s.keeper.x = 520; s.speaker = 'Keeper Rowan';
    s.dialogue = 'The brass key turned, the reservoir is full, and Gullrock Light burns bright again.';
  }
  if (n >= 4) {
    s.flags.ended = true; s.keeper.x = 220; s.speaker = 'Keeper Rowan';
    s.dialogue = 'You push off with Miso in the bow. Behind you, Gullrock Light sweeps the dark. THE END.';
  }
  Object.assign(state, s);
  inv.length = 0; inv.push(...items);
}
const shotParam = new URLSearchParams(location.search).get('shot');
if (shotParam) applyShot(Math.max(1, Math.min(4, parseInt(shotParam, 10) || 1)));
window.addEventListener('keydown', (e) => {
  if (['1', '2', '3', '4'].includes(e.key)) applyShot(parseInt(e.key, 10));
  if (e.key.toLowerCase() === 'e') { const h = nearestHotspot(state); if (h) interact(h.id); }
});

let last = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  state.time += dt;
  const k = state.keeper;
  const kbMoved = stepKeyboard(state, input.keys, dt);
  if (k.targetX !== null) {
    const dx = k.targetX - k.x;
    if (Math.abs(dx) < 4) {
      k.x = k.targetX; k.targetX = null; k.walking = false;
      if (state.pendingAction) { interact(state.pendingAction); state.pendingAction = null; }
    } else {
      k.walking = true; k.facing = dx > 0 ? 1 : -1;
      k.x += Math.sign(dx) * 280 * dt;
    }
  } else if (!kbMoved) k.walking = false;
  render(ctx, state, inv);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
