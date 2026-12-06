// The Clockwork Lighthouse — everything the player sees, painted on one canvas.
// All art is procedural (gradients, shapes, light); no image files are loaded.
import { W, H, HUD_H, SCENE_H, COLORS, PRISM_LABEL } from './config.js';
import { SCENES, ITEMS, objectives, hintFor } from './world.js';

function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
function text(c, s, x, y, font, color, align = 'left') {
  c.font = font; c.fillStyle = color; c.textAlign = align; c.textBaseline = 'alphabetic';
  c.fillText(s, x, y);
}
function wrapText(c, s, x, y, maxW, lh, font, color) {
  c.font = font; c.fillStyle = color; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
  const words = s.split(' ');
  let line = '';
  let yy = y;
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (c.measureText(test).width > maxW && line) { c.fillText(line, x, yy); line = w; yy += lh; }
    else line = test;
  }
  c.fillText(line, x, yy);
  return yy;
}
function glow(c, x, y, r, color, alpha) {
  const g = c.createRadialGradient(x, y, 4, x, y, r);
  g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)');
  c.globalAlpha = alpha; c.fillStyle = g;
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
  c.globalAlpha = 1;
}

// ---- item icons (inventory + world pickups) ----
export function drawItemIcon(c, id, x, y, s) {
  c.save(); c.translate(x, y);
  const u = s / 48;
  c.lineWidth = 2 * u; c.strokeStyle = '#2a2f45';
  if (id === 'lure') {
    c.fillStyle = '#dfe6f2'; c.beginPath(); c.ellipse(24 * u, 22 * u, 16 * u, 7 * u, -0.4, 0, Math.PI * 2); c.fill(); c.stroke();
    c.fillStyle = COLORS.gold; c.beginPath(); c.arc(36 * u, 16 * u, 4 * u, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#8a93b8'; c.beginPath(); c.moveTo(10 * u, 28 * u); c.quadraticCurveTo(6 * u, 40 * u, 14 * u, 40 * u); c.stroke();
  } else if (id === 'brassKey') {
    c.strokeStyle = COLORS.brass; c.lineWidth = 4 * u;
    c.beginPath(); c.arc(16 * u, 16 * u, 8 * u, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.moveTo(22 * u, 22 * u); c.lineTo(38 * u, 38 * u); c.stroke();
    c.beginPath(); c.moveTo(32 * u, 32 * u); c.lineTo(38 * u, 26 * u); c.moveTo(36 * u, 36 * u); c.lineTo(42 * u, 30 * u); c.stroke();
  } else if (id === 'oilCan') {
    c.fillStyle = '#7a6a4f'; rr(c, 10 * u, 18 * u, 24 * u, 22 * u, 4 * u); c.fill(); c.stroke();
    c.fillStyle = '#5d4f3a'; c.fillRect(14 * u, 10 * u, 10 * u, 8 * u);
    c.strokeStyle = '#5d4f3a'; c.lineWidth = 3 * u; c.beginPath(); c.moveTo(34 * u, 20 * u); c.lineTo(44 * u, 10 * u); c.stroke();
  } else if (id === 'matches') {
    c.fillStyle = '#b0492f'; rr(c, 8 * u, 14 * u, 32 * u, 20 * u, 3 * u); c.fill(); c.stroke();
    c.fillStyle = COLORS.parchment; c.fillRect(12 * u, 19 * u, 24 * u, 10 * u);
    c.fillStyle = COLORS.red; text(c, 'MATCHES', 24 * u, 27 * u, `bold ${7 * u}px Georgia`, COLORS.red, 'center');
  } else if (id === 'lantern' || id === 'filledLantern' || id === 'litLantern') {
    c.strokeStyle = '#2a2f45'; c.lineWidth = 2.5 * u;
    c.fillStyle = id === 'litLantern' ? '#ffe9a8' : '#cfe0ea';
    rr(c, 14 * u, 14 * u, 20 * u, 26 * u, 5 * u); c.fill(); c.stroke();
    c.fillStyle = '#3a3f55'; c.fillRect(12 * u, 8 * u, 24 * u, 7 * u); c.fillRect(18 * u, 40 * u, 12 * u, 4 * u);
    if (id === 'filledLantern') { c.fillStyle = '#c9973f'; c.fillRect(17 * u, 30 * u, 14 * u, 7 * u); }
    if (id === 'litLantern') { glow(c, 24 * u, 27 * u, 26 * u, 'rgba(255, 200, 90, 0.9)', 0.8); c.fillStyle = '#ff9d2e'; c.beginPath(); c.ellipse(24 * u, 27 * u, 4 * u, 8 * u, 0, 0, Math.PI * 2); c.fill(); }
  } else if (id === 'rag') {
    c.fillStyle = '#7d8aa8'; c.beginPath(); c.moveTo(8 * u, 14 * u); c.quadraticCurveTo(24 * u, 8 * u, 40 * u, 16 * u); c.quadraticCurveTo(44 * u, 30 * u, 36 * u, 38 * u); c.quadraticCurveTo(20 * u, 42 * u, 10 * u, 32 * u); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = '#5d6a88'; c.beginPath(); c.moveTo(12 * u, 24 * u); c.quadraticCurveTo(24 * u, 20 * u, 36 * u, 26 * u); c.stroke();
  } else if (id === 'coal') {
    c.fillStyle = '#1e212b'; c.beginPath(); c.moveTo(10 * u, 34 * u); c.lineTo(16 * u, 14 * u); c.lineTo(30 * u, 10 * u); c.lineTo(40 * u, 24 * u); c.lineTo(34 * u, 38 * u); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#3a3f55'; c.beginPath(); c.moveTo(20 * u, 18 * u); c.lineTo(26 * u, 16 * u); c.lineTo(28 * u, 24 * u); c.closePath(); c.fill();
  } else if (id === 'sunCrystal') {
    c.fillStyle = '#ffd76a'; c.beginPath(); c.moveTo(24 * u, 6 * u); c.lineTo(36 * u, 20 * u); c.lineTo(30 * u, 40 * u); c.lineTo(18 * u, 40 * u); c.lineTo(12 * u, 20 * u); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#fff3c4'; c.beginPath(); c.moveTo(24 * u, 6 * u); c.lineTo(30 * u, 20 * u); c.lineTo(24 * u, 40 * u); c.lineTo(18 * u, 20 * u); c.closePath(); c.fill();
    glow(c, 24 * u, 24 * u, 24 * u, 'rgba(255, 215, 106, 0.8)', 0.7);
  }
  c.restore();
}

// ---- characters ----
function drawWren(c, x, y, lit, t) {
  c.save(); c.translate(x, y);
  const bob = Math.sin(t / 500) * 2;
  if (lit) glow(c, 0, -20, 70, 'rgba(255, 200, 90, 0.55)', 0.7);
  c.fillStyle = '#3b4a6b'; // cloak
  c.beginPath(); c.moveTo(-16, 30); c.quadraticCurveTo(-20, -18 + bob, 0, -26 + bob); c.quadraticCurveTo(20, -18 + bob, 16, 30); c.closePath(); c.fill();
  c.strokeStyle = '#232a44'; c.lineWidth = 2; c.stroke();
  c.fillStyle = '#e8b64c'; c.fillRect(-14, 28, 28, 4); // hem
  c.fillStyle = '#f0c98f'; c.beginPath(); c.arc(0, -34 + bob, 11, 0, Math.PI * 2); c.fill(); // face
  c.fillStyle = '#5a3d24'; c.beginPath(); c.arc(0, -38 + bob, 11, Math.PI, 0); c.fill(); // hair
  c.fillStyle = '#3b4a6b'; c.beginPath(); c.moveTo(-12, -40 + bob); c.quadraticCurveTo(0, -56 + bob, 12, -40 + bob); c.closePath(); c.fill(); // hood
  c.fillStyle = '#232a44'; c.beginPath(); c.arc(-4, -34 + bob, 1.6, 0, Math.PI * 2); c.arc(4, -34 + bob, 1.6, 0, Math.PI * 2); c.fill();
  c.restore();
}
function drawMaro(c, x, y, t) {
  c.save(); c.translate(x, y);
  const bob = Math.sin(t / 600 + 2) * 1.5;
  c.fillStyle = '#6b4a2f'; c.beginPath(); c.moveTo(-20, 40); c.quadraticCurveTo(-24, -20 + bob, 0, -28 + bob); c.quadraticCurveTo(24, -20 + bob, 20, 40); c.closePath(); c.fill(); // coat
  c.fillStyle = '#e8b64c'; c.fillRect(-20, 38, 40, 4);
  c.fillStyle = '#e0a878'; c.beginPath(); c.arc(0, -38 + bob, 12, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#e8e2d4'; c.beginPath(); c.arc(0, -28 + bob, 10, 0, Math.PI); c.fill(); // beard
  c.fillStyle = '#4a3220'; c.beginPath(); c.ellipse(0, -48 + bob, 16, 5, 0, 0, Math.PI * 2); c.fill(); // hat
  c.fillRect(-3, -62 + bob, 6, 14);
  c.strokeStyle = '#8a93b8'; c.lineWidth = 2; c.beginPath(); c.moveTo(18, 0); c.lineTo(34, 44); c.stroke(); // fishing rod
  c.restore();
}
function drawPip(c, x, y, t) {
  c.save(); c.translate(x, y);
  const bob = Math.sin(t / 400) * 2;
  glow(c, 0, 0, 46, 'rgba(232, 182, 76, 0.35)', 0.6);
  c.fillStyle = '#c9973f'; c.beginPath(); c.ellipse(0, 0 + bob, 20, 26, 0, 0, Math.PI * 2); c.fill(); // body
  c.strokeStyle = '#8a6a25'; c.lineWidth = 2; c.stroke();
  c.fillStyle = '#c9973f'; c.beginPath(); c.arc(10, -26 + bob, 11, 0, Math.PI * 2); c.fill(); // head
  c.fillStyle = '#e8b64c'; c.beginPath(); c.moveTo(20, -28 + bob); c.lineTo(32, -24 + bob); c.lineTo(20, -21 + bob); c.closePath(); c.fill(); // beak
  c.fillStyle = '#1c2138'; c.beginPath(); c.arc(13, -29 + bob, 2.4, 0, Math.PI * 2); c.fill(); // eye
  c.fillStyle = '#a8812f'; c.beginPath(); c.ellipse(-14, -4 + bob, 12, 6, -0.7, 0, Math.PI * 2); c.fill(); // wing
  c.strokeStyle = '#8a6a25'; c.beginPath(); c.moveTo(-6, 24); c.lineTo(-6, 34); c.moveTo(6, 24); c.lineTo(6, 34); c.stroke(); // legs
  c.restore();
}

// ---- scene painters ----
function sky(c, top, mid, bot) {
  const g = c.createLinearGradient(0, 0, 0, SCENE_H);
  g.addColorStop(0, top); g.addColorStop(0.6, mid); g.addColorStop(1, bot);
  c.fillStyle = g; c.fillRect(0, 0, W, SCENE_H);
}
function stars(c, seed, n) {
  let a = seed;
  const rnd = () => { a = (a * 16807) % 2147483647; return a / 2147483647; };
  c.fillStyle = 'rgba(255,255,255,0.8)';
  for (let i = 0; i < n; i++) { const x = rnd() * W, y = rnd() * 200, r = rnd() * 1.6 + 0.5; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); }
}
function lighthouse(c, x, baseY, h, lit, t) {
  const wTop = 46, wBot = 78;
  const g = c.createLinearGradient(x - wBot, 0, x + wBot, 0);
  g.addColorStop(0, '#3a3f55'); g.addColorStop(0.5, '#565d7d'); g.addColorStop(1, '#2c3048');
  c.fillStyle = g;
  c.beginPath(); c.moveTo(x - wBot / 2, baseY); c.lineTo(x - wTop / 2, baseY - h); c.lineTo(x + wTop / 2, baseY - h); c.lineTo(x + wBot / 2, baseY); c.closePath(); c.fill();
  c.fillStyle = '#e8b64c';
  for (let i = 0; i < 3; i++) { const yy = baseY - h + 30 + i * (h / 3.4); c.fillRect(x - wTop / 2 - 4 + (yy - (baseY - h)) * 0.06, yy, wTop + 8 - (yy - (baseY - h)) * 0.12, 14); }
  c.fillStyle = '#232a44'; c.fillRect(x - 34, baseY - h - 26, 68, 30); // lamp room
  if (lit) {
    glow(c, x, baseY - h - 12, 60, 'rgba(255, 220, 120, 0.95)', 0.9);
    c.fillStyle = '#ffe9a8'; c.beginPath(); c.arc(x, baseY - h - 12, 12, 0, Math.PI * 2); c.fill();
    const ang = Math.sin(t / 1400) * 0.5;
    c.save(); c.translate(x, baseY - h - 12); c.rotate(ang);
    const bg = c.createLinearGradient(0, 0, 420, 0);
    bg.addColorStop(0, 'rgba(255, 230, 140, 0.55)'); bg.addColorStop(1, 'rgba(255, 230, 140, 0)');
    c.fillStyle = bg; c.beginPath(); c.moveTo(0, -8); c.lineTo(420, -70); c.lineTo(420, 70); c.lineTo(0, 8); c.closePath(); c.fill();
    c.restore();
  } else {
    c.fillStyle = '#4a5068'; c.beginPath(); c.arc(x, baseY - h - 12, 10, 0, Math.PI * 2); c.fill();
  }
  c.fillStyle = '#1c2138'; c.beginPath(); c.moveTo(x - 40, baseY - h - 26); c.lineTo(x, baseY - h - 52); c.lineTo(x + 40, baseY - h - 26); c.closePath(); c.fill();
}

const PAINTERS = {
  cliff(c, s, t) {
    sky(c, '#1a2040', '#4a3560', '#c96f3f');
    stars(c, 11, 70);
    // moon
    glow(c, 1080, 90, 70, 'rgba(240, 230, 200, 0.5)', 0.7);
    c.fillStyle = '#f0e6c8'; c.beginPath(); c.arc(1080, 90, 26, 0, Math.PI * 2); c.fill();
    // sea
    c.fillStyle = '#1d2f4d'; c.fillRect(0, 470, W, 154);
    c.strokeStyle = 'rgba(140, 180, 220, 0.5)'; c.lineWidth = 2;
    for (let i = 0; i < 6; i++) {
      const yy = 490 + i * 22, off = Math.sin(t / 900 + i) * 14;
      c.beginPath(); c.moveTo(0, yy);
      for (let x = 0; x <= W; x += 80) c.quadraticCurveTo(x + 40, yy - 8 + Math.sin(t / 700 + x / 90 + i) * 5, x + 80, yy);
      c.stroke();
      void off;
    }
    // distant lighthouse silhouette on the point
    lighthouse(c, 170, 470, 300, !!s.flags.lampLit, t);
    // rocks
    c.fillStyle = '#2c3048';
    c.beginPath(); c.moveTo(0, 624); c.lineTo(0, 560); c.quadraticCurveTo(120, 500, 260, 560); c.quadraticCurveTo(420, 610, 560, 570); c.lineTo(560, 624); c.closePath(); c.fill();
    c.fillStyle = '#3a3f55';
    c.beginPath(); c.moveTo(700, 624); c.lineTo(700, 580); c.quadraticCurveTo(900, 540, 1120, 580); c.lineTo(1280, 560); c.lineTo(1280, 624); c.closePath(); c.fill();
    // cottage (right)
    c.fillStyle = '#4a3626'; rr(c, 1060, 330, 170, 190, 6); c.fill();
    c.fillStyle = '#2c1e14'; c.beginPath(); c.moveTo(1040, 334); c.lineTo(1145, 260); c.lineTo(1250, 334); c.closePath(); c.fill();
    c.fillStyle = s.flags.cottageOpen ? '#ffd76a' : '#3a2c1c'; c.fillRect(1120, 400, 60, 100); // door
    c.fillStyle = '#ffd76a'; c.fillRect(1080, 360, 34, 30); c.fillRect(1180, 360, 34, 30); // windows glow
    c.strokeStyle = '#1c2138'; c.lineWidth = 2; c.strokeRect(1080, 360, 34, 30); c.strokeRect(1180, 360, 34, 30);
    // boat
    c.fillStyle = '#6b4a2f'; c.beginPath(); c.moveTo(640, 520); c.lineTo(790, 520); c.lineTo(770, 552); c.lineTo(660, 552); c.closePath(); c.fill();
    c.fillStyle = '#8a5a35'; c.fillRect(700, 470, 8, 52);
    // lure glint
    if (!s.flags.tookLure) { const p = 0.6 + Math.sin(t / 300) * 0.4; glow(c, 295, 545, 26, 'rgba(220, 235, 255, 0.9)', p); drawItemIcon(c, 'lure', 272, 522, 46); }
    drawMaro(c, 855, 420, t);
    drawWren(c, 560, 470, s.inv.includes('litLantern'), t);
  },
  cottage(c, s, t) {
    c.fillStyle = '#3a2c1e'; c.fillRect(0, 0, W, SCENE_H);
    c.fillStyle = '#4a3626'; c.fillRect(0, 420, W, 204); // floor
    c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 2;
    for (let y = 440; y < SCENE_H; y += 34) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    glow(c, 880, 430, 180, 'rgba(255, 170, 80, 0.16)', 0.8); // hearth glow
    // fireplace
    c.fillStyle = '#5d5648'; rr(c, 800, 360, 160, 160, 8); c.fill();
    c.fillStyle = '#1c1210'; rr(c, 830, 420, 100, 100, 6); c.fill();
    c.fillStyle = '#6b6f75'; c.beginPath(); c.arc(880, 500, 14, 0, Math.PI * 2); c.arc(860, 510, 10, 0, Math.PI * 2); c.fill();
    // desk + note
    c.fillStyle = '#6b4a2f'; rr(c, 280, 360, 180, 90, 6); c.fill(); c.fillRect(292, 450, 12, 60); c.fillRect(436, 450, 12, 60);
    c.fillStyle = COLORS.parchment; rr(c, 310, 306, 90, 62, 3); c.fill();
    c.strokeStyle = '#2a2f45'; c.lineWidth = 1.5;
    for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(318, 320 + i * 11); c.lineTo(392, 320 + i * 11); c.stroke(); }
    // shelf + oil can
    c.fillStyle = '#5d4a35'; c.fillRect(660, 280, 140, 12);
    if (!s.inv.includes('oilCan') && !s.inv.includes('filledLantern') && !s.inv.includes('litLantern')) drawItemIcon(c, 'oilCan', 690, 212, 56);
    // table + matches
    c.fillStyle = '#6b4a2f'; rr(c, 470, 400, 150, 60, 6); c.fill(); c.fillRect(482, 460, 12, 50); c.fillRect(596, 460, 12, 50);
    if (!s.inv.includes('matches')) drawItemIcon(c, 'matches', 500, 372, 52);
    // lantern hook
    c.strokeStyle = '#8a6a25'; c.lineWidth = 3; c.beginPath(); c.moveTo(960, 150); c.lineTo(960, 185); c.stroke();
    if (!s.inv.includes('lantern') && !s.inv.includes('filledLantern') && !s.inv.includes('litLantern')) drawItemIcon(c, 'lantern', 936, 186, 60);
    // chair + rag
    c.fillStyle = '#5d3a22'; c.fillRect(150, 430, 90, 14); c.fillRect(158, 444, 10, 66); c.fillRect(222, 444, 10, 66);
    if (!s.inv.includes('rag')) drawItemIcon(c, 'rag', 140, 420, 56);
    // door
    c.fillStyle = '#2c1e14'; rr(c, 40, 300, 110, 220, 6); c.fill();
    c.fillStyle = COLORS.gold; c.beginPath(); c.arc(130, 410, 6, 0, Math.PI * 2); c.fill();
    drawWren(c, 620, 470, s.inv.includes('litLantern'), t);
  },
  engine(c, s, t) {
    const dark = !s.inv.includes('litLantern');
    c.fillStyle = '#232838'; c.fillRect(0, 0, W, SCENE_H);
    c.fillStyle = '#2c3048'; c.fillRect(0, 470, W, 154);
    // pipes
    c.strokeStyle = '#4a5068'; c.lineWidth = 18;
    c.beginPath(); c.moveTo(0, 120); c.lineTo(760, 120); c.lineTo(760, 210); c.stroke();
    c.beginPath(); c.moveTo(980, 0); c.lineTo(980, 470); c.stroke();
    c.strokeStyle = '#5d6a88'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(0, 112); c.lineTo(760, 112); c.stroke();
    // boiler
    const g = c.createLinearGradient(470, 210, 700, 500);
    g.addColorStop(0, '#5d6a88'); g.addColorStop(1, '#2c3048');
    c.fillStyle = g; rr(c, 470, 210, 230, 290, 40); c.fill();
    c.strokeStyle = '#1c2138'; c.lineWidth = 3; rr(c, 470, 210, 230, 290, 40); c.stroke();
    c.fillStyle = '#1c2138'; c.beginPath(); c.arc(585, 330, 46, 0, Math.PI * 2); c.fill();
    if (s.flags.engineOn) {
      glow(c, 585, 330, 70, 'rgba(255, 140, 50, 0.9)', 0.8 + Math.sin(t / 200) * 0.15);
      c.fillStyle = '#ff9d2e'; c.beginPath(); c.arc(585, 330, 34, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#ffd76a'; c.beginPath(); c.arc(585, 330, 18, 0, Math.PI * 2); c.fill();
    } else if (s.flags.coalInBoiler) {
      c.fillStyle = '#1e212b'; c.beginPath(); c.arc(585, 330, 30, 0, Math.PI * 2); c.fill();
    }
    // gauge
    c.fillStyle = COLORS.parchment; c.beginPath(); c.arc(595, 165, 34, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#2a2f45'; c.lineWidth = 3; c.beginPath(); c.arc(595, 165, 34, 0, Math.PI * 2); c.stroke();
    const na = s.flags.engineOn ? -0.6 : 2.4;
    c.beginPath(); c.moveTo(595, 165); c.lineTo(595 + Math.cos(na) * 26, 165 + Math.sin(na) * 26); c.stroke();
    // coal pile
    c.fillStyle = '#14161f';
    c.beginPath(); c.moveTo(160, 540); c.quadraticCurveTo(200, 450, 260, 460); c.quadraticCurveTo(310, 470, 320, 540); c.closePath(); c.fill();
    c.fillStyle = '#2a2f45'; c.beginPath(); c.arc(210, 500, 10, 0, Math.PI * 2); c.arc(250, 485, 12, 0, Math.PI * 2); c.arc(280, 505, 9, 0, Math.PI * 2); c.fill();
    // crank wheel
    c.strokeStyle = COLORS.brass; c.lineWidth = 8;
    c.beginPath(); c.arc(850, 350, 42, 0, Math.PI * 2); c.stroke();
    c.lineWidth = 5;
    for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2 + (s.flags.engineOn ? t / 800 : 0.4); c.beginPath(); c.moveTo(850, 350); c.lineTo(850 + Math.cos(a) * 42, 350 + Math.sin(a) * 42); c.stroke(); }
    c.fillStyle = COLORS.brass; c.beginPath(); c.arc(850, 350, 10, 0, Math.PI * 2); c.fill();
    // stairs + door
    c.fillStyle = '#3a3f55'; for (let i = 0; i < 6; i++) c.fillRect(1100, 520 - i * 42, 120 - i * 8, 16);
    c.fillStyle = '#2c1e14'; rr(c, 40, 300, 110, 220, 6); c.fill();
    drawWren(c, 640, 480, s.inv.includes('litLantern'), t);
    if (dark) {
      const dg = c.createRadialGradient(640, 430, 60, 640, 430, 620);
      dg.addColorStop(0, 'rgba(5, 8, 20, 0)'); dg.addColorStop(1, 'rgba(5, 8, 20, 0.82)');
      c.fillStyle = dg; c.fillRect(0, 0, W, SCENE_H);
    }
  },
  gallery(c, s, t) {
    c.fillStyle = '#2c3048'; c.fillRect(0, 0, W, SCENE_H);
    c.fillStyle = '#3a3f55'; c.fillRect(0, 470, W, 154);
    // arched windows
    for (const wx of [120, 1060]) {
      c.fillStyle = '#10142a'; rr(c, wx, 80, 130, 220, 60); c.fill();
      c.strokeStyle = '#565d7d'; c.lineWidth = 4; rr(c, wx, 80, 130, 220, 60); c.stroke();
      c.beginPath(); c.moveTo(wx + 65, 80); c.lineTo(wx + 65, 300); c.moveTo(wx, 190); c.lineTo(wx + 130, 190); c.stroke();
    }
    // the great lens
    const lx = 640, ly = 260;
    glow(c, lx, ly, 190, s.flags.lensClean ? 'rgba(160, 220, 255, 0.35)' : 'rgba(60, 60, 70, 0.4)', 0.8);
    c.fillStyle = s.flags.lensClean ? '#bfe3f2' : '#3a3a44';
    c.beginPath(); c.arc(lx, ly, 140, 0, Math.PI * 2); c.fill();
    c.strokeStyle = COLORS.brass; c.lineWidth = 10; c.beginPath(); c.arc(lx, ly, 140, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = s.flags.lensClean ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.4)'; c.lineWidth = 3;
    for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(lx, ly, 30 + i * 24, 0, Math.PI * 2); c.stroke(); }
    if (!s.flags.lensClean) {
      c.fillStyle = 'rgba(20, 20, 26, 0.55)';
      c.beginPath(); c.arc(lx - 40, ly - 30, 60, 0, Math.PI * 2); c.arc(lx + 50, ly + 40, 50, 0, Math.PI * 2); c.fill();
    } else {
      c.fillStyle = 'rgba(255,255,255,0.85)';
      c.beginPath(); c.ellipse(lx - 50, ly - 60, 26, 12, -0.6, 0, Math.PI * 2); c.fill();
    }
    // prisms on pedestals
    const prismCols = { amber: '#e8a13c', emerald: '#3fae7a', azure: '#4a90d9' };
    const prismXs = { amber: 320, emerald: 640, azure: 960 };
    for (const p of ['amber', 'emerald', 'azure']) {
      const px = prismXs[p], lit = s.prismSeq.includes(p) || s.flags.prismsDone;
      c.fillStyle = '#565d7d'; c.fillRect(px - 40, 500, 80, 24);
      if (lit) glow(c, px, 470, 60, prismCols[p], 0.8);
      c.fillStyle = prismCols[p];
      c.beginPath(); c.moveTo(px, 420); c.lineTo(px + 30, 480); c.lineTo(px - 30, 480); c.closePath(); c.fill();
      c.strokeStyle = '#1c2138'; c.lineWidth = 2; c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.5)';
      c.beginPath(); c.moveTo(px, 420); c.lineTo(px + 12, 480); c.lineTo(px - 4, 480); c.closePath(); c.fill();
    }
    // drawer
    c.fillStyle = '#8a6a25'; rr(c, 130, 430, 130, 90, 6); c.fill();
    c.strokeStyle = '#5d4a1a'; c.lineWidth = 2; rr(c, 130, 430, 130, 90, 6); c.stroke();
    c.fillStyle = COLORS.brass; c.beginPath(); c.arc(195, 475, 8, 0, Math.PI * 2); c.fill();
    if (s.flags.prismsDone) { c.fillStyle = '#2c1e14'; c.fillRect(140, 440, 110, 30); if (!s.flags.crystalTaken) { drawItemIcon(c, 'sunCrystal', 160, 436, 44); } }
    drawPip(c, 1110, 220, t);
    // ladder
    c.strokeStyle = '#8a6a25'; c.lineWidth = 6;
    c.beginPath(); c.moveTo(1160, 520); c.lineTo(1160, 200); c.moveTo(1200, 520); c.lineTo(1200, 200); c.stroke();
    c.lineWidth = 4;
    for (let y = 230; y < 520; y += 36) { c.beginPath(); c.moveTo(1160, y); c.lineTo(1200, y); c.stroke(); }
    drawWren(c, 430, 560, s.inv.includes('litLantern'), t);
  },
  lamp(c, s, t) {
    const lit = !!s.flags.lampLit;
    sky(c, lit ? '#2a3a6b' : '#0d1024', lit ? '#c96f3f' : '#1a2040', lit ? '#e8a13c' : '#0d1024');
    stars(c, 23, lit ? 20 : 90);
    // windows with dawn / night
    for (const wx of [100, 960]) {
      const g = c.createLinearGradient(0, 120, 0, 420);
      if (lit) { g.addColorStop(0, '#e8a13c'); g.addColorStop(1, '#f3e6c8'); }
      else { g.addColorStop(0, '#10142a'); g.addColorStop(1, '#1d2f4d'); }
      c.fillStyle = g; rr(c, wx, 120, 200, 300, 8); c.fill();
      c.strokeStyle = '#565d7d'; c.lineWidth = 5; rr(c, wx, 120, 200, 300, 8); c.stroke();
      c.beginPath(); c.moveTo(wx + 100, 120); c.lineTo(wx + 100, 420); c.moveTo(wx, 270); c.lineTo(wx + 200, 270); c.stroke();
    }
    // floor
    c.fillStyle = '#2c3048'; c.fillRect(0, 470, W, 154);
    // lamp housing
    const hx = 640, hy = 320;
    if (lit) {
      glow(c, hx, hy, 260, 'rgba(255, 220, 120, 0.9)', 0.9);
      const ang = t / 1200;
      c.save(); c.translate(hx, hy); c.rotate(Math.sin(ang) * 0.6);
      const bg = c.createLinearGradient(0, 0, 500, 0);
      bg.addColorStop(0, 'rgba(255, 230, 140, 0.6)'); bg.addColorStop(1, 'rgba(255, 230, 140, 0)');
      c.fillStyle = bg; c.beginPath(); c.moveTo(0, -14); c.lineTo(500, -110); c.lineTo(500, 110); c.lineTo(0, 14); c.closePath(); c.fill();
      c.restore();
    }
    c.fillStyle = '#3a3f55'; rr(c, hx - 90, hy + 60, 180, 90, 10); c.fill(); // base
    c.strokeStyle = COLORS.brass; c.lineWidth = 8; rr(c, hx - 110, hy - 110, 220, 200, 20); c.stroke();
    if (s.flags.crystalPlaced || lit) {
      c.fillStyle = lit ? '#fff3c4' : '#ffd76a';
      c.beginPath(); c.moveTo(hx, hy - 80); c.lineTo(hx + 55, hy - 10); c.lineTo(hx + 30, hy + 70); c.lineTo(hx - 30, hy + 70); c.lineTo(hx - 55, hy - 10); c.closePath(); c.fill();
      c.strokeStyle = '#8a6a25'; c.lineWidth = 3; c.stroke();
      if (lit) glow(c, hx, hy, 90, 'rgba(255, 240, 180, 0.95)', 0.9);
    } else {
      c.fillStyle = '#1c2138'; c.beginPath(); c.arc(hx, hy, 52, 0, Math.PI * 2); c.fill();
      text(c, 'EMPTY', hx, hy + 6, 'bold 20px Georgia', '#565d7d', 'center');
    }
    // lever
    c.strokeStyle = COLORS.brass; c.lineWidth = 7;
    c.beginPath(); c.moveTo(945, 430); c.lineTo(945 + (lit ? -30 : 30), 330); c.stroke();
    c.fillStyle = COLORS.red; c.beginPath(); c.arc(945 + (lit ? -30 : 30), 330, 12, 0, Math.PI * 2); c.fill();
    drawWren(c, 420, 560, true, t);
  },
};

function drawHotspotGlow(c, hs, t, hovered) {
  const cx = hs.x + hs.w / 2, cy = hs.y + hs.h / 2;
  const pulse = 0.45 + Math.sin(t / 350) * 0.18;
  const alpha = hovered ? 0.95 : pulse;
  c.save();
  c.strokeStyle = hovered ? '#ffe9a8' : COLORS.gold;
  c.globalAlpha = alpha;
  c.lineWidth = hovered ? 4 : 2.5;
  c.setLineDash([10, 7]);
  rr(c, hs.x, hs.y, hs.w, hs.h, 12); c.stroke();
  c.setLineDash([]);
  c.globalAlpha = hovered ? 0.28 : 0.12;
  c.fillStyle = COLORS.gold;
  rr(c, hs.x, hs.y, hs.w, hs.h, 12); c.fill();
  c.restore();
  // label tag
  c.save();
  c.font = 'bold 15px Georgia';
  const tw = c.measureText(hs.label).width + 18;
  const lx = Math.max(8, Math.min(W - tw - 8, cx - tw / 2));
  const ly = hs.y - 30 < 8 ? hs.y + hs.h + 8 : hs.y - 30;
  c.globalAlpha = hovered ? 1 : 0.85;
  c.fillStyle = COLORS.panel; rr(c, lx, ly, tw, 24, 12); c.fill();
  c.strokeStyle = COLORS.gold; c.lineWidth = 1.5; rr(c, lx, ly, tw, 24, 12); c.stroke();
  text(c, hs.label, lx + tw / 2, ly + 17, 'bold 15px Georgia', '#f3e6c8', 'center');
  c.restore();
}

function drawHUD(c, s, t) {
  // inventory strip
  c.fillStyle = '#0d1024'; c.fillRect(0, SCENE_H, W, HUD_H);
  c.fillStyle = '#232a44'; c.fillRect(0, SCENE_H, W, 3);
  text(c, 'INVENTORY', 16, SCENE_H + 22, 'bold 13px Georgia', '#8a93b8');
  s._ui.invSlots = [];
  const slotY = SCENE_H + 26, slotS = 62, gap = 8;
  for (let i = 0; i < 8; i++) {
    const x = 16 + i * (slotS + gap);
    const item = s.inv[i];
    c.fillStyle = s.selected === item ? 'rgba(232,182,76,0.35)' : '#171c33';
    rr(c, x, slotY, slotS, slotS, 8); c.fill();
    c.strokeStyle = s.selected === item ? COLORS.gold : '#3a3f55'; c.lineWidth = s.selected === item ? 3 : 1.5;
    rr(c, x, slotY, slotS, slotS, 8); c.stroke();
    if (item) drawItemIcon(c, item, x + 7, slotY + 7, 48);
    s._ui.invSlots.push({ id: item || null, x, y: slotY, w: slotS, h: slotS });
  }
  // hovered item name
  if (s.hoverItem && ITEMS[s.hoverItem]) text(c, ITEMS[s.hoverItem].name, 16, SCENE_H + 92, 'italic 14px Georgia', COLORS.parchment);
  else if (s.selected) text(c, 'Using: ' + ITEMS[s.selected].name + ' — click a glowing spot, or click the item again to put it away.', 16, SCENE_H + 92, 'italic 14px Georgia', COLORS.gold);
  else text(c, 'Click an item to pick it up, then click a glowing spot to use it. Two items can be combined.', 16, SCENE_H + 92, 'italic 14px Georgia', '#8a93b8');
  // objectives panel (right side of HUD)
  const ox = 700, ow = 560;
  c.fillStyle = 'rgba(12,16,34,0.6)'; rr(c, ox, SCENE_H + 8, ow, HUD_H - 16, 8); c.fill();
  text(c, 'OBJECTIVES', ox + 14, SCENE_H + 26, 'bold 12px Georgia', COLORS.gold);
  const objs = objectives(s);
  const cur = objs.findIndex((o) => !o.done);
  objs.slice(0, 3).forEach((o, i) => {
    const idx = objs.indexOf(o);
    const y = SCENE_H + 46 + i * 16;
    c.fillStyle = o.done ? '#3fae7a' : (idx === cur ? COLORS.gold : '#8a93b8');
    c.beginPath(); c.arc(ox + 20, y - 4, 4, 0, Math.PI * 2); c.fill();
    text(c, (o.done ? '✓ ' : '· ') + o.text, ox + 30, y, '13px Georgia', o.done ? '#9aa3c0' : '#e8e2d4');
  });
  // hint button
  const hx = 1264 - 18, hy = SCENE_H + 8 + 10;
  c.fillStyle = COLORS.gold; c.beginPath(); c.arc(hx, hy, 13, 0, Math.PI * 2); c.fill();
  text(c, '?', hx, hy + 5, 'bold 16px Georgia', '#1c2138', 'center');
  s._ui.hintBtn = { x: hx - 14, y: hy - 14, w: 28, h: 28 };
}

function drawDialogue(c, s, t) {
  const d = s.dialogue;
  if (!d) return;
  const bx = 90, bw = W - 180;
  // Wrap the text first, then size the box to fit it: speaker, text lines,
  // then the choices, anchored so the box ends just above the inventory strip.
  c.font = '17px Georgia';
  const words = d.text.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (c.measureText(test).width > bw - 48 && line) { lines.push(line); line = w; }
    else line = test;
  }
  lines.push(line);
  const bh = 40 + lines.length * 22 + 12 + d.choices.length * 36 + 14;
  const by = Math.max(320, 610 - bh);
  c.fillStyle = COLORS.panel; rr(c, bx, by, bw, bh, 12); c.fill();
  c.strokeStyle = COLORS.gold; c.lineWidth = 2; rr(c, bx, by, bw, bh, 12); c.stroke();
  text(c, d.speaker, bx + 24, by + 30, 'bold 18px Georgia', COLORS.gold);
  c.font = '17px Georgia'; c.fillStyle = COLORS.parchment; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
  lines.forEach((ln, i) => c.fillText(ln, bx + 24, by + 58 + i * 22));
  s._ui.choices = [];
  let cy = by + 58 + lines.length * 22 + 10;
  d.choices.forEach((ch) => {
    c.fillStyle = '#232a44'; rr(c, bx + 24, cy, bw - 48, 30, 8); c.fill();
    c.strokeStyle = '#565d7d'; c.lineWidth = 1.5; rr(c, bx + 24, cy, bw - 48, 30, 8); c.stroke();
    text(c, '▸ ' + ch.label, bx + 38, cy + 20, '16px Georgia', '#e8e2d4');
    s._ui.choices.push({ id: ch.id, x: bx + 24, y: cy, w: bw - 48, h: 30 });
    cy += 36;
  });
}

function drawMessage(c, s) {
  if (!s.message) return;
  c.save();
  c.font = 'italic 17px Georgia';
  const tw = Math.min(c.measureText(s.message).width + 28, W - 40);
  const x = (W - tw) / 2, y = SCENE_H - 44;
  c.fillStyle = 'rgba(12,16,34,0.82)'; rr(c, x, y, tw, 32, 16); c.fill();
  c.strokeStyle = 'rgba(232,182,76,0.5)'; c.lineWidth = 1; rr(c, x, y, tw, 32, 16); c.stroke();
  text(c, s.message, W / 2, y + 21, 'italic 17px Georgia', COLORS.parchment, 'center');
  c.restore();
}

function drawSceneChrome(c, s, t) {
  const sc = SCENES[s.scene];
  // scene title
  c.fillStyle = 'rgba(12,16,34,0.7)'; rr(c, 12, 10, 330, 52, 10); c.fill();
  text(c, sc.name, 26, 32, 'bold 20px Georgia', COLORS.parchment);
  text(c, sc.sub, 26, 52, 'italic 13px Georgia', '#b9c0d8');
  // Hotspot glows stay visible even while talking, so the scene always
  // reads as a point & click game: painted scene, character, usable spots.
  for (const hs of sc.hotspots) {
      if (hs.id === 'lure' && s.flags.tookLure) continue;
      if ((hs.id === 'oilCan' || hs.id === 'lantern') && (s.inv.includes('oilCan') || s.inv.includes('lantern') || s.inv.includes('filledLantern') || s.inv.includes('litLantern')) && hs.id === 'oilCan') continue;
      if (hs.id === 'oilCan' && (s.inv.includes('oilCan') || s.inv.includes('filledLantern') || s.inv.includes('litLantern'))) continue;
      if (hs.id === 'lantern' && (s.inv.includes('lantern') || s.inv.includes('filledLantern') || s.inv.includes('litLantern'))) continue;
      if (hs.id === 'matches' && s.inv.includes('matches')) continue;
      if (hs.id === 'rag' && s.inv.includes('rag')) continue;
      if (hs.id === 'note' && s.flags.noteRead) continue;
      drawHotspotGlow(c, hs, t, s.hover === hs.id);
  }
  // particles
  for (const p of s.particles) {
    c.globalAlpha = p.a;
    c.fillStyle = p.color;
    c.fillRect(p.x, p.y, p.size, p.size * (p.stretch || 1));
  }
  c.globalAlpha = 1;
}

export function drawTitle(c, s, t, showHow) {
  sky(c, '#141a38', '#3a2c55', '#8a4a30');
  stars(c, 31, 120);
  lighthouse(c, 1010, 560, 380, false, t);
  // sea + rocks
  c.fillStyle = '#1d2f4d'; c.fillRect(0, 520, W, 200);
  c.fillStyle = '#2c3048'; c.beginPath(); c.moveTo(0, 720); c.lineTo(0, 600); c.quadraticCurveTo(300, 540, 640, 600); c.lineTo(1280, 580); c.lineTo(1280, 720); c.closePath(); c.fill();
  glow(c, 1010, 160, 120, 'rgba(255, 200, 90, 0.25)', 0.7);
  text(c, 'THE CLOCKWORK', 90, 190, 'bold 64px Georgia', COLORS.parchment);
  text(c, 'LIGHTHOUSE', 90, 258, 'bold 64px Georgia', COLORS.gold);
  text(c, 'A point & click adventure — the lamp is dark, a ship is due at dawn,', 92, 310, 'italic 20px Georgia', '#d9d2c0');
  text(c, 'and only you can bring the light back.', 92, 338, 'italic 20px Georgia', '#d9d2c0');
  drawWren(c, 300, 560, false, t);
  // buttons
  s._ui.titleButtons = [];
  const labels = [];
  labels.push({ id: 'new', label: 'Begin the night' });
  try { if (localStorage.getItem('clockwork-lighthouse-v1')) labels.push({ id: 'continue', label: 'Continue your story' }); } catch { /* ignore */ }
  labels.push({ id: 'howto', label: 'How to play' });
  labels.forEach((b, i) => {
    const y = 400 + i * 62;
    c.fillStyle = 'rgba(12,16,34,0.85)'; rr(c, 90, y, 340, 48, 10); c.fill();
    c.strokeStyle = COLORS.gold; c.lineWidth = 2; rr(c, 90, y, 340, 48, 10); c.stroke();
    text(c, b.label, 260, y + 31, 'bold 20px Georgia', COLORS.parchment, 'center');
    s._ui.titleButtons.push({ id: b.id, x: 90, y, w: 340, h: 48 });
  });
  text(c, 'Five rooms. Seven puzzles. One dawn.', 92, 620, 'italic 16px Georgia', '#b9c0d8');
  if (showHow) {
    c.fillStyle = 'rgba(5,8,20,0.75)'; c.fillRect(0, 0, W, H);
    c.fillStyle = COLORS.panel; rr(c, 340, 130, 600, 460, 14); c.fill();
    c.strokeStyle = COLORS.gold; c.lineWidth = 2; rr(c, 340, 130, 600, 460, 14); c.stroke();
    text(c, 'How to play', 370, 175, 'bold 26px Georgia', COLORS.gold);
    const lines = [
      'Click a glowing spot to look at it, talk to someone,',
      'pick something up, or walk through a door.',
      '',
      'Click an item in your inventory to hold it, then',
      'click a glowing spot to use it there.',
      '',
      'Click one inventory item, then another, to try',
      'combining them — oil and a lantern, for instance.',
      '',
      'Talk to everyone. Read everything. The “?” button',
      'in the corner always knows the next step.',
      '',
      'Your progress saves itself as you play.',
    ];
    let y = 210;
    for (const ln of lines) { text(c, ln, 370, y, '17px Georgia', COLORS.parchment); y += 26; }
    c.fillStyle = '#232a44'; rr(c, 560, 520, 160, 42, 10); c.fill();
    c.strokeStyle = COLORS.gold; rr(c, 560, 520, 160, 42, 10); c.stroke();
    text(c, 'Understood', 640, 548, 'bold 18px Georgia', COLORS.parchment, 'center');
    s._ui.howClose = { x: 560, y: 520, w: 160, h: 42 };
  }
}

export function drawEnding(c, s, t) {
  sky(c, '#2a3a6b', '#c96f3f', '#e8a13c');
  // rising sun
  glow(c, 640, 300, 220, 'rgba(255, 220, 130, 0.95)', 0.9);
  c.fillStyle = '#ffe9a8'; c.beginPath(); c.arc(640, 300, 70, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#1d2f4d'; c.fillRect(0, 520, W, 200);
  c.strokeStyle = 'rgba(255, 230, 160, 0.6)'; c.lineWidth = 2;
  for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(0, 540 + i * 30); c.lineTo(W, 540 + i * 30); c.stroke(); }
  lighthouse(c, 1010, 560, 380, true, t);
  // a little ship, safe at last
  c.fillStyle = '#3a2c1e'; c.beginPath(); c.moveTo(220, 560); c.lineTo(380, 560); c.lineTo(360, 590); c.lineTo(240, 590); c.closePath(); c.fill();
  c.fillStyle = '#f3e6c8'; c.fillRect(290, 500, 10, 62); c.beginPath(); c.moveTo(300, 505); c.lineTo(350, 530); c.lineTo(300, 555); c.closePath(); c.fill();
  drawWren(c, 420, 600, true, t);
  drawMaro(c, 770, 600, t);
  c.fillStyle = 'rgba(12,16,34,0.72)'; rr(c, 240, 60, 800, 210, 14); c.fill();
  c.strokeStyle = COLORS.gold; c.lineWidth = 2; rr(c, 240, 60, 800, 210, 14); c.stroke();
  text(c, 'DAWN BREAKS', 640, 125, 'bold 52px Georgia', COLORS.gold, 'center');
  text(c, 'The lamp is lit. Its beam finds the little ship, and the ship finds the shore.', 640, 165, 'italic 20px Georgia', COLORS.parchment, 'center');
  text(c, 'Old Maro waves from the rocks. Somewhere inside the lighthouse, Pip ticks happily.', 640, 195, 'italic 20px Georgia', COLORS.parchment, 'center');
  const mins = Math.max(1, Math.round(((s.endedAt || Date.now()) - s.startedAt) / 60000));
  text(c, `You solved ${s.puzzles} puzzles in ${s.clicks} clicks, in about ${mins} minute${mins === 1 ? '' : 's'}.`, 640, 235, '18px Georgia', '#d9d2c0', 'center');
  c.fillStyle = '#232a44'; rr(c, 540, 620, 200, 48, 10); c.fill();
  c.strokeStyle = COLORS.gold; c.lineWidth = 2; rr(c, 540, 620, 200, 48, 10); c.stroke();
  text(c, 'Play again', 640, 650, 'bold 20px Georgia', COLORS.parchment, 'center');
  s._ui.againBtn = { x: 540, y: 620, w: 200, h: 48 };
}

export function draw(c, s, t) {
  s._ui = s._ui || {};
  s._ui.choices = []; s._ui.invSlots = []; s._ui.titleButtons = [];
  c.clearRect(0, 0, W, H);
  if (s.screen === 'title' || s.screen === 'howto') { drawTitle(c, s, t, s.screen === 'howto'); return; }
  if (s.screen === 'ending') { drawEnding(c, s, t); return; }
  PAINTERS[s.scene](c, s, t);
  drawSceneChrome(c, s, t);
  drawHUD(c, s, t);
  drawDialogue(c, s, t);
  if (!s.dialogue) drawMessage(c, s); // the dialogue box carries its own words
}
