// render.js - paints the whole scene on canvas: sky, lighthouse, keeper, cat, dialogue, inventory.
import { HOTSPOTS, WORLD } from './world.js';
import { ITEMS } from './inventory.js';

function sky(ctx, state) {
  const g = ctx.createLinearGradient(0, 0, 0, 720);
  g.addColorStop(0, '#0e1a3a'); g.addColorStop(0.55, '#27406e'); g.addColorStop(1, '#4a6a9a');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = '#f4ecd2';
  for (let i = 0; i < 70; i++) {
    const x = (i * 173) % 1280, y = (i * 97) % 300;
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.beginPath(); ctx.arc(1140, 90, 38, 0, Math.PI * 2); ctx.fillStyle = '#f7f0d4'; ctx.fill();
  ctx.beginPath(); ctx.arc(1126, 80, 32, 0, Math.PI * 2); ctx.fillStyle = '#162a52'; ctx.fill();
}

function seaAndRocks(ctx, state) {
  ctx.fillStyle = '#1d3a5f'; ctx.fillRect(0, 470, 1280, 120);
  ctx.strokeStyle = 'rgba(200,220,255,0.35)'; ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    const wob = Math.sin(state.time * 1.4 + i * 1.1) * 4;
    ctx.beginPath(); ctx.moveTo(0, 492 + i * 16 + wob); ctx.lineTo(1280, 486 + i * 16 - wob); ctx.stroke();
  }
  ctx.fillStyle = '#3d4658'; ctx.fillRect(0, 560, 1280, 160);
  ctx.fillStyle = '#4a5468';
  for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.ellipse(80 + i * 130, 640 + (i % 3) * 20, 70, 22, 0, 0, Math.PI * 2); ctx.fill(); }
}

function lighthouse(ctx, state) {
  const f = state.flags;
  ctx.fillStyle = '#e8e2d2';
  ctx.beginPath(); ctx.moveTo(450, 560); ctx.lineTo(480, 210); ctx.lineTo(600, 210); ctx.lineTo(630, 560); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#b23a2e';
  ctx.beginPath(); ctx.moveTo(462, 430); ctx.lineTo(618, 430); ctx.lineTo(608, 340); ctx.lineTo(472, 340); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2a2f3a'; ctx.fillRect(465, 185, 150, 30);
  ctx.fillStyle = f.lanternLit ? '#ffd95e' : '#5a6274';
  ctx.fillRect(492, 130, 96, 58);
  ctx.fillStyle = '#2a2f3a';
  ctx.beginPath(); ctx.moveTo(480, 130); ctx.lineTo(540, 88); ctx.lineTo(600, 130); ctx.closePath(); ctx.fill();
  if (f.lanternLit) {
    const beam = ctx.createLinearGradient(540, 158, 1280, 120);
    beam.addColorStop(0, 'rgba(255,230,140,0.55)'); beam.addColorStop(1, 'rgba(255,230,140,0)');
    ctx.fillStyle = beam;
    ctx.beginPath(); ctx.moveTo(588, 140); ctx.lineTo(1280, 60); ctx.lineTo(1280, 260); ctx.lineTo(588, 176); ctx.closePath(); ctx.fill();
  }
  // Lantern Door
  ctx.fillStyle = f.doorOpen ? '#1a1208' : '#5a3d22';
  ctx.fillRect(470, 300, 120, 260);
  ctx.strokeStyle = '#2a1c0e'; ctx.lineWidth = 4; ctx.strokeRect(470, 300, 120, 260);
  if (!f.doorOpen) { ctx.fillStyle = '#c9a13b'; ctx.beginPath(); ctx.arc(570, 440, 9, 0, Math.PI * 2); ctx.fill(); }
  else { ctx.fillStyle = 'rgba(255,205,90,0.85)'; ctx.fillRect(478, 308, 104, 244); }
}

function boatAndProps(ctx, state) {
  const f = state.flags;
  ctx.fillStyle = '#7a4a26';
  ctx.beginPath(); ctx.moveTo(90, 540); ctx.lineTo(280, 540); ctx.lineTo(250, 592); ctx.lineTo(120, 592); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#5a351a'; ctx.fillRect(110, 528, 150, 14);
  ctx.strokeStyle = '#3a2410'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(240, 530); ctx.lineTo(300, 470); ctx.stroke();
  // Oil drum
  ctx.fillStyle = '#46617f'; ctx.fillRect(1080, 470, 95, 110);
  ctx.fillStyle = '#35506e'; ctx.fillRect(1080, 500, 95, 10); ctx.fillRect(1080, 540, 95, 10);
  ctx.fillStyle = '#cfe0f2'; ctx.font = 'bold 15px Georgia'; ctx.textAlign = 'center';
  ctx.fillText('OIL', 1127, 532);
  // Crate under cat
  ctx.fillStyle = '#8a6238'; ctx.fillRect(838, 575, 110, 45);
  ctx.strokeStyle = '#5a3d1e'; ctx.lineWidth = 3; ctx.strokeRect(838, 575, 110, 45);
  // Brass key on ground (after feeding, before taking)
  if (f.fedCat && !f.hasKey) {
    ctx.fillStyle = '#e8c24a'; ctx.font = '28px Georgia'; ctx.textAlign = 'center';
    ctx.fillText('KEY', 890, 625);
  }
}

function drawCat(ctx, state) {
  const { x, y } = WORLD.catPos;
  const tail = Math.sin(state.time * 2.2) * 8;
  ctx.fillStyle = '#e07b2a';
  ctx.beginPath(); ctx.ellipse(x, y, 42, 26, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 34, y - 18, 20, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + 22, y - 34); ctx.lineTo(x + 28, y - 50); ctx.lineTo(x + 36, y - 34); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + 40, y - 34); ctx.lineTo(x + 48, y - 50); ctx.lineTo(x + 52, y - 32); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#e07b2a'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 38, y - 4); ctx.quadraticCurveTo(x - 62, y - 26 + tail, x - 58, y - 44 + tail); ctx.stroke();
  ctx.fillStyle = '#1c1c22';
  ctx.beginPath(); ctx.arc(x + 40, y - 20, 3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 28, y - 20, 3, 0, Math.PI * 2); ctx.fill();
}

function drawKeeper(ctx, state) {
  const k = state.keeper;
  const bob = k.walking ? Math.abs(Math.sin(state.time * 9)) * 5 : 0;
  const x = k.x, y = k.y - bob;
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(k.x, k.y + 4, 26, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#274b73'; ctx.fillRect(x - 14, y - 62, 28, 62);
  ctx.fillStyle = '#f0c8a0'; ctx.beginPath(); ctx.arc(x, y - 76, 15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#d8b13a'; ctx.fillRect(x - 20, y - 92, 40, 9); ctx.fillRect(x - 12, y - 106, 24, 16);
  ctx.fillStyle = '#8a2f23'; ctx.fillRect(x - 14, y - 66, 28, 8);
  ctx.strokeStyle = '#1c2f47'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  const legSwing = k.walking ? Math.sin(state.time * 9) * 10 : 0;
  ctx.beginPath(); ctx.moveTo(x - 6, y); ctx.lineTo(x - 6 + legSwing, y + 22); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 6, y); ctx.lineTo(x + 6 - legSwing, y + 22); ctx.stroke();
  ctx.fillStyle = '#fff3e0'; ctx.font = 'bold 15px Georgia'; ctx.textAlign = 'center';
  ctx.fillText('Keeper Rowan', x, y - 116);
}

function hotspotGlow(ctx, state) {
  for (const h of HOTSPOTS) {
    if (h.id === 'key' && !(state.flags.fedCat && !state.flags.hasKey)) continue;
    const active = state.hover === h.id;
    ctx.strokeStyle = active ? '#ffd95e' : 'rgba(255,240,190,0.55)';
    ctx.lineWidth = active ? 4 : 2;
    ctx.setLineDash([8, 6]);
    ctx.strokeRect(h.x, h.y, h.w, h.h);
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(8,12,26,0.72)';
    const labelW = h.name.length * 9 + 16;
    ctx.fillRect(h.x + h.w / 2 - labelW / 2, h.y - 32, labelW, 24);
    ctx.fillStyle = active ? '#ffd95e' : 'rgba(255,243,214,0.95)';
    ctx.font = 'bold 16px Georgia'; ctx.textAlign = 'center';
    ctx.fillText(h.name, h.x + h.w / 2, h.y - 14);
  }
}

function dialogueBox(ctx, state) {
  ctx.fillStyle = 'rgba(8,12,26,0.88)';
  ctx.fillRect(40, 600, 1200, 72);
  ctx.strokeStyle = '#c9a13b'; ctx.lineWidth = 2; ctx.strokeRect(40, 600, 1200, 72);
  ctx.fillStyle = '#ffd95e'; ctx.font = 'bold 17px Georgia'; ctx.textAlign = 'left';
  ctx.fillText(state.speaker + ':', 60, 626);
  ctx.fillStyle = '#f2ecd8'; ctx.font = '17px Georgia';
  wrapText(ctx, state.dialogue, 60, 650, 1160, 20);
}

function wrapText(ctx, text, x, y, maxW, lh) {
  const words = text.split(' ');
  let line = '', yy = y;
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && line) { ctx.fillText(line, x, yy); line = w; yy += lh; }
    else line = test;
  }
  if (line) ctx.fillText(line, x, yy);
}

function inventoryStrip(ctx, state, inv) {
  ctx.fillStyle = 'rgba(8,12,26,0.9)';
  ctx.fillRect(0, 676, 1280, 44);
  ctx.strokeStyle = '#3a4a6b'; ctx.lineWidth = 1; ctx.strokeRect(0, 676, 1280, 44);
  ctx.fillStyle = '#aab4cc'; ctx.font = 'bold 14px Georgia'; ctx.textAlign = 'left';
  ctx.fillText('INVENTORY', 16, 704);
  inv.forEach((id, i) => {
    const x = 150 + i * 240;
    const sel = state.selectedItem === id;
    ctx.fillStyle = sel ? '#ffd95e' : '#22345c';
    ctx.fillRect(x, 682, 224, 32);
    ctx.strokeStyle = sel ? '#fff3c4' : '#5a6f9e'; ctx.lineWidth = 2; ctx.strokeRect(x, 682, 224, 32);
    ctx.fillStyle = sel ? '#1c1c22' : '#f2ecd8'; ctx.font = 'bold 16px Georgia'; ctx.textAlign = 'center';
    ctx.fillText(ITEMS[id].name, x + 112, 704);
  });
  if (state.selectedItem) {
    ctx.fillStyle = '#ffd95e'; ctx.font = '15px Georgia'; ctx.textAlign = 'right';
    ctx.fillText('Using: ' + ITEMS[state.selectedItem].name + ' - click a hotspot', 1264, 704);
  }
}

function title(ctx) {
  ctx.fillStyle = 'rgba(8,12,26,0.65)'; ctx.fillRect(24, 18, 430, 54);
  ctx.fillStyle = '#f7f0d4'; ctx.font = 'bold 26px Georgia'; ctx.textAlign = 'left';
  ctx.fillText("The Lantern Keeper's Cat", 40, 54);
}

function endingBanner(ctx) {
  ctx.fillStyle = 'rgba(8,12,26,0.8)'; ctx.fillRect(340, 250, 600, 110);
  ctx.strokeStyle = '#ffd95e'; ctx.lineWidth = 3; ctx.strokeRect(340, 250, 600, 110);
  ctx.fillStyle = '#ffd95e'; ctx.font = 'bold 34px Georgia'; ctx.textAlign = 'center';
  ctx.fillText('THE LIGHT SHINES', 640, 300);
  ctx.fillStyle = '#f2ecd8'; ctx.font = '19px Georgia';
  ctx.fillText('Gullrock is safe tonight. Miso approves.', 640, 332);
}

export function render(ctx, state, inv) {
  sky(ctx, state);
  seaAndRocks(ctx, state);
  lighthouse(ctx, state);
  boatAndProps(ctx, state);
  drawCat(ctx, state);
  drawKeeper(ctx, state);
  hotspotGlow(ctx, state);
  title(ctx);
  if (state.flags.ended) endingBanner(ctx);
  dialogueBox(ctx, state);
  inventoryStrip(ctx, state, inv);
}
