// Staged states for screenshots (?shot=start|play|puzzle|end). Each one sets
// the game to a real, reachable state — the same states a player can reach
// by playing — so every screenshot is a true render of the game running.
import { talkMaro } from './world.js';

export function stageShot(s, name) {
  if (name === 'play') {
    s.screen = 'play';
    s.scene = 'cliff';
    s.inv = ['lure', 'brassKey'];
    s.flags = { tookLure: true, gotKey: true };
    s.message = 'Old Maro squints at you. “Evening, keeper. Lamp’s been dark three nights now.”';
    talkMaro(s);
    return;
  }
  if (name === 'puzzle') {
    // No dialogue here: the shot shows the puzzle itself — the clean lens,
    // the three prisms with Amber already chiming, and a full inventory.
    s.screen = 'play';
    s.scene = 'gallery';
    s.inv = ['matches', 'rag', 'litLantern'];
    s.flags = { cottageOpen: true, lanternLit: true, engineOn: true, lensClean: true, noteRead: true };
    s.prismSeq = ['amber'];
    s.message = 'The amber prism chimes, true and clear. 2 to go.';
    return;
  }
  if (name === 'end') {
    s.screen = 'ending';
    s.flags = { cottageOpen: true, gotKey: true, lanternLit: true, coalInBoiler: true, engineOn: true, lensClean: true, prismsDone: true, crystalTaken: true, crystalPlaced: true, lampLit: true, noteRead: true };
    s.inv = ['matches', 'rag'];
    s.puzzles = 7;
    s.clicks = 84;
    s.startedAt = Date.now() - 9 * 60000;
    s.endedAt = Date.now();
    return;
  }
  // default: title
  s.screen = 'title';
}
