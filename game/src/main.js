// The Clockwork Lighthouse — bootstrap, game loop, ambient particles,
// and the ?demo=playthrough auto-play that proves the game is solvable.
import { W, H, SCENE_H, mulberry32 } from './config.js';
import { createWorld, saveGame, handleHotspot, useItemOn, chooseDialogue, combineItems, SCENES } from './world.js';
import { draw } from './render.js';
import { attachInput } from './input.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const state = createWorld();
state._ui = {};
window.__game = { state };

attachInput(canvas, state);

// ---- ambient particles (seeded, so staged frames are stable) ----
const rnd = mulberry32(20261206);
function spawnParticles() {
  state.particles = [];
  const n = state.scene === 'cliff' ? 90 : state.scene === 'lamp' ? 30 : 45;
  for (let i = 0; i < n; i++) {
    state.particles.push({
      x: rnd() * W, y: rnd() * SCENE_H,
      vx: state.scene === 'cliff' ? -1.6 - rnd() * 1.5 : (rnd() - 0.5) * 0.4,
      vy: state.scene === 'cliff' ? 3.5 + rnd() * 3 : 0.15 + rnd() * 0.3,
      size: state.scene === 'cliff' ? 1.5 : 2 + rnd() * 2,
      stretch: state.scene === 'cliff' ? 6 : 1,
      a: 0.12 + rnd() * 0.25,
      color: state.scene === 'cliff' ? '#aebfe0' : '#e8d9a8',
    });
  }
}
spawnParticles();
let lastScene = state.scene;

function frame(t) {
  if (state.scene !== lastScene) { spawnParticles(); lastScene = state.scene; }
  for (const p of state.particles) {
    p.x += p.vx; p.y += p.vy;
    if (p.y > SCENE_H) { p.y = -8; p.x = rnd() * W; }
    if (p.x < -10) p.x = W + 8;
  }
  draw(ctx, state, t);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// ---- staged screenshot states (?shot=start|play|puzzle|end) ----
const shot = params.get('shot');
if (shot) {
  stageShot(state, shot);
  document.getElementById('fallback').textContent = '';
}

// ---- demo auto-play (?demo=playthrough): the full solution, step by step,
// calling the same handlers a player's clicks call. Ends on the ending screen.
function hotspot(id) {
  return SCENES[state.scene].hotspots.find((h) => h.id === id);
}
function step(fn, ms) {
  return new Promise((resolve) => setTimeout(() => { fn(); resolve(); }, ms));
}
async function runDemo() {
  state.screen = 'play';
  const wait = 420;
  await step(() => handleHotspot(state, hotspot('lure')), wait);          // take the lure
  await step(() => handleHotspot(state, hotspot('npcMaro')), wait);        // talk to Maro
  await step(() => chooseDialogue(state, 'maro_lure'), wait);              // give lure, get key
  await step(() => { state.selected = 'brassKey'; handleHotspot(state, hotspot('doorCottage')); }, wait); // unlock cottage
  await step(() => handleHotspot(state, hotspot('oilCan')), wait);
  await step(() => handleHotspot(state, hotspot('matches')), wait);
  await step(() => handleHotspot(state, hotspot('lantern')), wait);
  await step(() => handleHotspot(state, hotspot('rag')), wait);
  await step(() => handleHotspot(state, hotspot('note')), wait);           // read the prism order
  await step(() => combineItems(state, 'oilCan', 'lantern'), wait);        // fill lantern
  await step(() => combineItems(state, 'matches', 'filledLantern'), wait); // light lantern
  await step(() => handleHotspot(state, hotspot('exit')), wait);            // back to cliff
  await step(() => handleHotspot(state, hotspot('doorLighthouse')), wait); // into engine room
  await step(() => handleHotspot(state, hotspot('coalPile')), wait);       // take coal
  await step(() => { state.selected = 'coal'; handleHotspot(state, hotspot('boiler')); }, wait); // coal in boiler
  await step(() => handleHotspot(state, hotspot('crank')), wait);          // start engine
  await step(() => handleHotspot(state, hotspot('stairsUp')), wait);       // up to gallery
  await step(() => { state.selected = 'rag'; handleHotspot(state, hotspot('lens')); }, wait); // clean lens
  await step(() => handleHotspot(state, hotspot('prismAmber')), wait);
  await step(() => handleHotspot(state, hotspot('prismEmerald')), wait);
  await step(() => handleHotspot(state, hotspot('prismAzure')), wait);    // prisms sing, drawer opens
  await step(() => handleHotspot(state, hotspot('drawer')), wait);         // take the Sun-Crystal
  await step(() => handleHotspot(state, hotspot('ladderUp')), wait);       // up to lamp room
  await step(() => { state.selected = 'sunCrystal'; handleHotspot(state, hotspot('housing')); }, wait); // set crystal
  await step(() => { state.selected = 'matches'; handleHotspot(state, hotspot('housing')); }, wait); // light the lamp
  saveGame(state);
  window.__game.demoDone = state.screen === 'ending' && !!state.flags.lampLit;
}
if (params.get('demo') === 'playthrough') {
  document.getElementById('fallback').textContent = '';
  runDemo();
}
