// Pointer input for The Clockwork Lighthouse: hover highlights, clicks,
// inventory selection and combining. All game rules live in world.js;
// this file only works out *what* the player pointed at.
import { SCENES, handleHotspot, useItemOn, chooseDialogue, talkMaro, talkPip, combineItems, saveGame, hintFor, say, hasSave, loadGame, createWorld } from './world.js';
import { sfx } from './audio.js';

function inside(r, x, y) {
  return r && x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}
function findChoice(s, x, y) {
  return (s._ui.choices || []).find((c) => inside(c, x, y));
}

export function attachInput(canvas, s) {
  function pos(ev) {
    const r = canvas.getBoundingClientRect();
    return { x: (ev.clientX - r.left) * (canvas.width / r.width), y: (ev.clientY - r.top) * (canvas.height / r.height) };
  }
  canvas.addEventListener('mousemove', (ev) => {
    const { x, y } = pos(ev);
    s.hover = null; s.hoverItem = null;
    let pointer = false;
    if (s.screen === 'play') {
      for (const slot of s._ui.invSlots || []) {
        if (inside(slot, x, y) && slot.id) { s.hoverItem = slot.id; pointer = true; }
      }
      if (s._ui.hintBtn && inside(s._ui.hintBtn, x, y)) pointer = true;
      if (!s.dialogue) {
        for (const hs of SCENES[s.scene].hotspots) {
          if (inside(hs, x, y)) { s.hover = hs.id; pointer = true; break; }
        }
      } else if (findChoice(s, x, y)) pointer = true;
    } else if (s.screen === 'title' || s.screen === 'howto') {
      if ((s._ui.titleButtons || []).some((b) => inside(b, x, y))) pointer = true;
      if (s._ui.howClose && inside(s._ui.howClose, x, y)) pointer = true;
    } else if (s.screen === 'ending') {
      if (s._ui.againBtn && inside(s._ui.againBtn, x, y)) pointer = true;
    }
    canvas.style.cursor = pointer ? 'pointer' : 'default';
  });

  canvas.addEventListener('click', (ev) => {
    const { x, y } = pos(ev);
    s.clicks += 1;
    // Title / how-to screens.
    if (s.screen === 'title' || s.screen === 'howto') {
      if (s.screen === 'howto' && s._ui.howClose && inside(s._ui.howClose, x, y)) { s.screen = 'title'; sfx.click(); return; }
      const b = (s._ui.titleButtons || []).find((bb) => inside(bb, x, y));
      if (!b) return;
      sfx.click();
      if (b.id === 'howto') { s.screen = 'howto'; return; }
      if (b.id === 'continue') {
        const loaded = loadGame();
        if (loaded) { Object.assign(s, loaded); s.screen = 'play'; }
        else { Object.assign(s, createWorld()); s.screen = 'play'; }
        return;
      }
      Object.assign(s, createWorld());
      s.screen = 'play';
      say(s, 'The lighthouse stands dark against the storm. Somewhere, a ship is due at dawn.');
      return;
    }
    // Ending screen.
    if (s.screen === 'ending') {
      if (s._ui.againBtn && inside(s._ui.againBtn, x, y)) {
        try { localStorage.removeItem('clockwork-lighthouse-v1'); } catch { /* ignore */ }
        Object.assign(s, createWorld());
        s.screen = 'title';
        sfx.click();
      }
      return;
    }
    if (s.screen !== 'play') return;
    // Dialogue choices come first.
    if (s.dialogue) {
      const ch = findChoice(s, x, y);
      if (ch) { sfx.click(); chooseDialogue(s, ch.id); saveGame(s); return; }
      s.dialogue = null; // clicking elsewhere closes the talk
      saveGame(s);
      return;
    }
    // Hint button.
    if (s._ui.hintBtn && inside(s._ui.hintBtn, x, y)) {
      sfx.click();
      say(s, 'Hint — ' + hintFor(s));
      return;
    }
    // Inventory slots.
    for (const slot of s._ui.invSlots || []) {
      if (inside(slot, x, y) && slot.id) {
        sfx.click();
        if (s.selected === slot.id) s.selected = null;
        else if (s.selected) {
          const a = s.selected, b = slot.id;
          s.selected = null;
          if (combineItems(s, a, b)) sfx.success(); else sfx.error();
        } else s.selected = slot.id;
        saveGame(s);
        return;
      }
    }
    // Scene hotspots.
    for (const hs of SCENES[s.scene].hotspots) {
      if (inside(hs, x, y)) {
        const hadItem = !!s.selected;
        sfx.click();
        handleHotspot(s, hs);
        if (s.puzzles > 0) sfx.success();
        void hadItem;
        saveGame(s);
        return;
      }
    }
  });
}
