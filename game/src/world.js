// The Clockwork Lighthouse — world data, state, puzzles, dialogue.
// Every rule lives here; render.js only paints, input.js only points.
import { PRISM_ORDER } from './config.js';

export const SAVE_KEY = 'clockwork-lighthouse-v1';

export const ITEMS = {
  lure:        { name: 'Silver Lure',   desc: 'A lucky fishing lure, bright as a minnow.' },
  brassKey:    { name: 'Brass Key',     desc: 'The keeper’s spare cottage key, warm from Maro’s pocket.' },
  oilCan:      { name: 'Oil Can',       desc: 'Lamp oil, smelling faintly of whale and rain.' },
  matches:     { name: 'Box of Matches', desc: 'A box of long matches. Still dry, somehow.' },
  lantern:     { name: 'Storm Lantern', desc: 'A sturdy lantern. Empty.' },
  filledLantern:{ name: 'Filled Lantern', desc: 'A lantern full of oil, waiting for a spark.' },
  litLantern:  { name: 'Lit Lantern',   desc: 'A warm, steady flame behind glass.' },
  rag:         { name: 'Oily Rag',      desc: 'A rag, soft enough to shine glass.' },
  coal:        { name: 'Lump of Coal',  desc: 'Black, heavy, full of sleeping fire.' },
  sunCrystal:  { name: 'Sun-Crystal',   desc: 'A crystal that holds a whole afternoon of sun.' },
};

export const SCENES = {
  cliff: {
    name: 'The Cliff Path', sub: 'Storm dusk · the lighthouse stands dark',
    hotspots: [
      { id: 'npcMaro', kind: 'npc', x: 800, y: 360, w: 110, h: 170, label: 'Old Maro', desc: 'An old fisherman, mending his nets. He looks up as you approach.' },
      { id: 'lure', kind: 'item', x: 250, y: 528, w: 90, h: 46, label: 'Something shiny', desc: 'Something silver glints between the rocks.' },
      { id: 'doorCottage', kind: 'door', x: 1090, y: 300, w: 130, h: 240, label: 'Cottage door', desc: 'The keeper’s cottage. The door is shut fast.' },
      { id: 'doorLighthouse', kind: 'nav', to: 'engine', x: 100, y: 250, w: 120, h: 280, label: 'Lighthouse door', desc: 'The iron door into the lighthouse. It stands ajar.' },
      { id: 'boat', kind: 'look', x: 640, y: 500, w: 150, h: 70, label: 'Maro’s boat', desc: 'Maro’s little boat, hauled up above the tide. Its paint is peeling, but it is loved.' },
      { id: 'sea', kind: 'look', x: 380, y: 560, w: 420, h: 64, label: 'The sea', desc: 'The sea grumbles against the rocks. Somewhere out there, a ship is due at dawn.' },
    ],
  },
  cottage: {
    name: 'Keeper’s Cottage', sub: 'Warm wood, cold hearth',
    hotspots: [
      { id: 'note', kind: 'item', x: 300, y: 300, w: 100, h: 70, label: 'Keeper’s note', desc: 'A note in a careful hand, pinned above the desk.' },
      { id: 'oilCan', kind: 'item', x: 690, y: 210, w: 70, h: 80, label: 'Oil can', desc: 'An oil can on the shelf, still half full.' },
      { id: 'matches', kind: 'item', x: 500, y: 380, w: 70, h: 44, label: 'Matches', desc: 'A box of long matches on the table.' },
      { id: 'lantern', kind: 'item', x: 940, y: 190, w: 70, h: 100, label: 'Storm lantern', desc: 'The keeper’s storm lantern, hanging by the door. Empty.' },
      { id: 'rag', kind: 'item', x: 140, y: 430, w: 90, h: 50, label: 'Oily rag', desc: 'A soft rag draped over the chair back.' },
      { id: 'fireplace', kind: 'look', x: 800, y: 380, w: 150, h: 120, label: 'Fireplace', desc: 'Cold ashes. The keeper has been gone three nights.' },
      { id: 'exit', kind: 'nav', to: 'cliff', x: 40, y: 300, w: 110, h: 240, label: 'Back outside', desc: 'The door back to the cliff path.' },
    ],
  },
  engine: {
    name: 'Engine Room', sub: 'Iron, coal-dust and silence',
    hotspots: [
      { id: 'coalPile', kind: 'item', x: 170, y: 450, w: 140, h: 90, label: 'Coal pile', desc: 'A heap of good black coal.' },
      { id: 'boiler', kind: 'prop', x: 470, y: 210, w: 230, h: 290, label: 'Boiler', desc: 'The great boiler. Cold as a well.' },
      { id: 'crank', kind: 'prop', x: 800, y: 300, w: 100, h: 100, label: 'Crank wheel', desc: 'A brass crank wheel, stiff with disuse.' },
      { id: 'gauge', kind: 'look', x: 540, y: 130, w: 110, h: 70, label: 'Pressure gauge', desc: 'The needle rests at zero. No steam, no light.' },
      { id: 'stairsUp', kind: 'nav', to: 'gallery', x: 1100, y: 240, w: 120, h: 290, label: 'Stairs up', desc: 'Spiral stairs winding up to the gallery.' },
      { id: 'exit', kind: 'nav', to: 'cliff', x: 40, y: 300, w: 110, h: 240, label: 'Back outside', desc: 'The iron door back to the cliff path.' },
    ],
  },
  gallery: {
    name: 'The Gallery', sub: 'The great lens, dulled with soot',
    hotspots: [
      { id: 'lens', kind: 'prop', x: 470, y: 110, w: 340, h: 300, label: 'The great lens', desc: 'The great lens, black with three nights of soot.' },
      { id: 'prismAmber', kind: 'prism', prism: 'amber', x: 280, y: 430, w: 80, h: 90, label: 'Amber prism', desc: 'An amber prism, humming faintly.' },
      { id: 'prismEmerald', kind: 'prism', prism: 'emerald', x: 600, y: 440, w: 80, h: 90, label: 'Emerald prism', desc: 'An emerald prism, humming faintly.' },
      { id: 'prismAzure', kind: 'prism', prism: 'azure', x: 920, y: 430, w: 80, h: 90, label: 'Azure prism', desc: 'An azure prism, humming faintly.' },
      { id: 'npcPip', kind: 'npc', x: 1060, y: 170, w: 100, h: 120, label: 'Pip', desc: 'A clockwork gull, brass feathers ticking softly.' },
      { id: 'drawer', kind: 'prop', x: 130, y: 430, w: 130, h: 90, label: 'Brass drawer', desc: 'A small brass drawer, locked tight.' },
      { id: 'ladderUp', kind: 'nav', to: 'lamp', x: 1150, y: 200, w: 100, h: 320, label: 'Ladder up', desc: 'A ladder up to the lamp room.' },
      { id: 'stairsDown', kind: 'nav', to: 'engine', x: 40, y: 300, w: 110, h: 240, label: 'Stairs down', desc: 'Spiral stairs down to the engine room.' },
    ],
  },
  lamp: {
    name: 'The Lamp Room', sub: 'High above the storm',
    hotspots: [
      { id: 'housing', kind: 'prop', x: 470, y: 190, w: 340, h: 270, label: 'Lamp housing', desc: 'The lamp housing. Its socket gapes empty.' },
      { id: 'lever', kind: 'prop', x: 900, y: 300, w: 90, h: 130, label: 'Brass lever', desc: 'A brass lever, stiff with salt.' },
      { id: 'window', kind: 'look', x: 130, y: 170, w: 220, h: 210, label: 'Window', desc: 'Through the glass: black sea, black sky. Dawn is still hours away.' },
      { id: 'ladderDown', kind: 'nav', to: 'gallery', x: 40, y: 300, w: 110, h: 240, label: 'Ladder down', desc: 'The ladder back down to the gallery.' },
    ],
  },
};

export function createWorld() {
  return {
    screen: 'title',           // title | howto | play | ending
    scene: 'cliff',
    inv: [],
    selected: null,
    flags: {},
    prismSeq: [],
    dialogue: null,            // { speaker, text, choices: [{id,label}] }
    message: 'Click a glowing spot to look, talk, or take. Your inventory waits below.',
    hover: null,               // hotspot id under the mouse
    hoverItem: null,           // inventory item id under the mouse
    clicks: 0,
    puzzles: 0,                // puzzles solved (of 7)
    startedAt: Date.now(),
    endedAt: null,
    rngSeed: 7,
    particles: [],
  };
}

// ---- inventory helpers ----
export function hasItem(s, id) { return s.inv.includes(id); }
export function giveItem(s, id) {
  if (!hasItem(s, id)) s.inv.push(id);
}
export function takeItem(s, id) {
  s.inv = s.inv.filter((i) => i !== id);
  if (s.selected === id) s.selected = null;
}
export function say(s, text) { s.message = text; }
export function solved(s, text) {
  s.puzzles += 1;
  say(s, text);
}

// ---- objectives & hints ----
export function objectives(s) {
  const f = s.flags;
  return [
    { text: 'Find a way into the keeper’s cottage', done: !!f.cottageOpen },
    { text: 'Gather oil, matches, a lantern and a rag', done: hasItem(s, 'oilCan') && hasItem(s, 'matches') && (hasItem(s, 'lantern') || hasItem(s, 'filledLantern') || hasItem(s, 'litLantern')) && hasItem(s, 'rag') },
    { text: 'Light the lantern: oil, then a match', done: !!f.lanternLit },
    { text: 'Start the engine: coal in the boiler, then the crank', done: !!f.engineOn },
    { text: 'Clean the lens, align the prisms in the keeper’s order', done: !!f.prismsDone },
    { text: 'Set the Sun-Crystal in the lamp and light it', done: !!f.lampLit },
  ];
}
export function hintFor(s) {
  const f = s.flags;
  if (!f.cottageOpen) return hasItem(s, 'brassKey')
    ? 'The cottage door is locked. You are holding the brass key — select it, then click the door.'
    : 'Something shiny glints on the cliff rocks. Old Maro looks like a man who has lost something.';
  if (!f.lanternLit) {
    if (!hasItem(s, 'oilCan') || !hasItem(s, 'matches') || (!hasItem(s, 'lantern') && !hasItem(s, 'filledLantern') && !hasItem(s, 'litLantern'))) return 'The cottage holds an oil can, matches and a storm lantern. Take them all.';
    if (hasItem(s, 'lantern')) return 'Select the oil can, then click the storm lantern in your inventory to fill it.';
    if (hasItem(s, 'filledLantern')) return 'Select the matches, then click the filled lantern to light it.';
  }
  if (!f.engineOn) return f.coalInBoiler
    ? 'The boiler has coal. Now turn the brass crank wheel.'
    : 'The engine room is dark without a lit lantern — and the boiler is empty. Feed it coal from the pile.';
  if (!f.prismsDone) return !f.lensClean
    ? 'The great lens is black with soot. The rag from the cottage will shine it.'
    : 'Pip knows the order. The keeper’s note does too: Amber, Emerald, Azure.';
  if (!f.crystalPlaced) return 'The brass drawer opened when the prisms sang true. Take what is inside.';
  if (!f.lampLit) return f.engineOn
    ? 'Set the Sun-Crystal in the lamp housing, then light it with a match.'
    : 'The lamp has no power yet. The engine below must be running first.';
  return 'The light is back. Dawn is coming.';
}

// ---- dialogue ----
function maroChoices(s) {
  const c = [];
  if (hasItem(s, 'lure')) c.push({ id: 'maro_lure', label: 'Give him the silver lure' });
  c.push({ id: 'maro_lamp', label: 'Ask about the dark lamp' });
  c.push({ id: 'maro_bye', label: '“Good luck, Maro.”' });
  return c;
}
export function talkMaro(s) {
  s.flags.metMaro = true;
  s.dialogue = s.flags.gotKey
    ? { speaker: 'Old Maro', text: 'Cottage key’s yours now, keeper. Mind the prisms — the note on his desk tells the order. Amber, Emerald, Azure, if my memory holds.', choices: [{ id: 'maro_bye', label: '“Thank you, Maro.”' }] }
    : { speaker: 'Old Maro', text: 'Evening, keeper. Lamp’s been dark three nights now. My boat nearly found the rocks last tide. The old keeper’s gone, and his cottage is locked tight.', choices: maroChoices(s) };
}
export function talkPip(s) {
  s.dialogue = { speaker: 'Pip, the clockwork gull', text: 'SQUAWK! Pip is the keeper’s clockwork gull. The prisms sing in order, little keeper. Amber first, then Emerald, then Azure. Get it wrong and they sulk.', choices: [
    { id: 'pip_lens', label: 'Ask about the great lens' },
    { id: 'pip_drawer', label: 'Ask about the brass drawer' },
    { id: 'pip_bye', label: '“Thank you, Pip.”' },
  ] };
}
export function chooseDialogue(s, id) {
  if (!s.dialogue) return;
  if (id === 'maro_bye' || id === 'pip_bye') { s.dialogue = null; say(s, 'The wind tugs at your cloak. The lamp is still dark.'); return; }
  if (id === 'maro_main') { talkMaro(s); return; }
  if (id === 'pip_main') { talkPip(s); return; }
  if (id === 'maro_lamp') {
    s.dialogue = { speaker: 'Old Maro', text: 'Engine’s cold, lens is filthy, and the Sun-Crystal’s locked in the gallery drawer. You’ll need the lot: oil, matches, coal, and a steady hand on the prisms.', choices: maroChoices(s) };
    return;
  }
  if (id === 'maro_lure') {
    takeItem(s, 'lure');
    giveItem(s, 'brassKey');
    s.flags.gotKey = true;
    solved(s, 'Maro presses the brass cottage key into your hand. “He’d want the light back.”');
    s.dialogue = { speaker: 'Old Maro', text: 'My lucky lure! Lost it on the rocks at dawn. Here — the keeper’s spare cottage key. He’d want the light back, more than I want my boat afloat.', choices: [{ id: 'maro_bye', label: '“Thank you, Maro.”' }] };
    return;
  }
  if (id === 'pip_lens') {
    s.dialogue = { speaker: 'Pip, the clockwork gull', text: 'The great lens is black with soot, black as a crow’s wing. A rag would shine it. A rag, and a little patience.', choices: [{ id: 'pip_main', label: 'Ask something else' }, { id: 'pip_bye', label: '“Thank you, Pip.”' }] };
    return;
  }
  if (id === 'pip_drawer') {
    s.dialogue = { speaker: 'Pip, the clockwork gull', text: 'The drawer opens only when the prisms sing true. Three colours, in the keeper’s order. TICK-TOCK, little keeper.', choices: [{ id: 'pip_main', label: 'Ask something else' }, { id: 'pip_bye', label: '“Thank you, Pip.”' }] };
    return;
  }
}

// ---- hotspot actions ----
export function goScene(s, to) {
  s.scene = to;
  s.dialogue = null;
  s.selected = null;
  say(s, SCENES[to].name + ' — ' + SCENES[to].sub);
}
function darkEngine(s) {
  return s.scene === 'engine' && !hasItem(s, 'litLantern');
}
export function handleHotspot(s, hs) {
  if (!hs) return;
  if (s.dialogue) { s.dialogue = null; }
  // Using a selected inventory item on a hotspot.
  if (s.selected) { useItemOn(s, s.selected, hs); return; }
  switch (hs.kind) {
    case 'nav': goScene(s, hs.to); return;
    case 'npc':
      if (hs.id === 'npcMaro') talkMaro(s); else talkPip(s);
      return;
    case 'look': say(s, hs.desc); return;
    case 'item': takeHotspotItem(s, hs); return;
    case 'prop': useProp(s, hs); return;
    case 'prism': touchPrism(s, hs); return;
    case 'door': {
      if (s.flags.cottageOpen) { goScene(s, 'cottage'); return; }
      say(s, 'Locked. The keeper’s cottage — it needs a key. Maro might know where one is.');
      return;
    }
    default: say(s, hs.desc || 'Nothing happens.');
  }
}
function takeHotspotItem(s, hs) {
  if (s.scene === 'engine' && darkEngine(s) && hs.id === 'coalPile') {
    say(s, 'It is pitch dark in here. You cannot see the coal — you need a light.');
    return;
  }
  if (hs.id === 'lure') { giveItem(s, 'lure'); s.flags.tookLure = true; say(s, 'You pick up the silver lure. It is still warm from the sun it remembers.'); return; }
  if (hs.id === 'note') {
    s.flags.noteRead = true;
    say(s, 'The note reads: “Prisms sing in order — Amber, Emerald, Azure. The drawer listens. — E.”');
    return;
  }
  const map = { oilCan: 'oilCan', matches: 'matches', lantern: 'lantern', rag: 'rag', coalPile: 'coal' };
  const item = map[hs.id];
  if (item) {
    if (hs.id === 'coalPile' && hasItem(s, 'coal')) { say(s, 'You already have all the coal you can carry.'); return; }
    if (hasItem(s, item)) { say(s, 'You already have that.'); return; }
    giveItem(s, item);
    say(s, 'You take the ' + ITEMS[item].name.toLowerCase() + '.');
  }
}
function useProp(s, hs) {
  if (s.scene === 'engine' && darkEngine(s) && (hs.id === 'boiler' || hs.id === 'crank')) {
    say(s, 'It is pitch dark in here. You need a light before you can work the engine.');
    return;
  }
  if (hs.id === 'boiler') {
    if (s.flags.engineOn) { say(s, 'The boiler roars, hot and alive. Steam hisses through the pipes.'); return; }
    say(s, s.flags.coalInBoiler ? 'The boiler is loaded with coal. It needs a turn of the crank to wake.' : 'The boiler is cold and empty. It needs coal.');
    return;
  }
  if (hs.id === 'crank') {
    if (s.flags.engineOn) { say(s, 'The engine is already running. The whole lighthouse hums.'); return; }
    if (!s.flags.coalInBoiler) { say(s, 'The crank spins freely. The boiler is empty — it needs coal first.'); return; }
    s.flags.engineOn = true;
    solved(s, 'You heave the crank — the boiler catches, the pipes shudder, and the lighthouse hums awake.');
    return;
  }
  if (hs.id === 'lens') {
    say(s, s.flags.lensClean ? 'The great lens gleams, clean as a mountain lake.' : 'The great lens is black with soot. It needs a good rag.');
    return;
  }
  if (hs.id === 'drawer') {
    if (!s.flags.prismsDone) { say(s, 'Locked tight. The drawer seems to listen — Pip says it opens when the prisms sing true.'); return; }
    if (s.flags.crystalTaken) { say(s, 'The drawer stands open and empty.'); return; }
    giveItem(s, 'sunCrystal');
    s.flags.crystalTaken = true;
    say(s, 'The drawer clicks open — inside, wrapped in velvet, the Sun-Crystal.');
    return;
  }
  if (hs.id === 'housing') {
    if (s.flags.lampLit) { say(s, 'The lamp burns bright. Its beam sweeps the sea.'); return; }
    say(s, s.flags.crystalPlaced ? 'The Sun-Crystal sits in the housing, waiting for a spark.' : 'The lamp housing. Its socket gapes empty — something should focus the light.');
    return;
  }
  if (hs.id === 'lever') {
    say(s, s.flags.lampLit ? 'The lever is already thrown. The beam turns on its own now.' : 'The lever is stiff with salt. The lamp must be lit first.');
    return;
  }
  say(s, hs.desc || 'Nothing happens.');
}
function touchPrism(s, hs) {
  if (!s.flags.lensClean) { say(s, 'The prisms are dulled with soot. Clean the great lens first.'); return; }
  if (s.flags.prismsDone) { say(s, 'The prisms hum in tune, glowing softly.'); return; }
  const want = PRISM_ORDER[s.prismSeq.length];
  if (hs.prism === want) {
    s.prismSeq.push(hs.prism);
    if (s.prismSeq.length === PRISM_ORDER.length) {
      s.flags.prismsDone = true;
      solved(s, 'Amber, Emerald, Azure — the prisms sing in tune, and somewhere below, the brass drawer clicks open.');
    } else {
      say(s, 'The ' + hs.prism + ' prism chimes, true and clear. ' + (PRISM_ORDER.length - s.prismSeq.length) + ' to go.');
    }
  } else {
    s.prismSeq = [];
    say(s, 'The prisms clunk out of tune and fall silent. Start the order again — Amber first.');
  }
}
export function useItemOn(s, itemId, hs) {
  const done = () => { s.selected = null; };
  if (hs.id === 'doorCottage') {
    if (itemId === 'brassKey') {
      s.flags.cottageOpen = true;
      say(s, 'The brass key turns with a satisfying clunk. The cottage door swings open.');
      done(); goScene(s, 'cottage');
    } else say(s, 'That does not fit the cottage lock.');
    return;
  }
  if (hs.id === 'boiler') {
    if (itemId === 'coal') {
      takeItem(s, 'coal');
      s.flags.coalInBoiler = true;
      say(s, 'You shovel the coal into the boiler. Now the crank.');
      done();
    } else say(s, 'The boiler wants coal, not that.');
    return;
  }
  if (hs.id === 'lens') {
    if (itemId === 'rag') {
      s.flags.lensClean = true;
      solved(s, 'You polish the great lens until it gleams. The prisms below catch the light.');
      done();
    } else say(s, 'That will not clean the lens.');
    return;
  }
  if (hs.id === 'housing') {
    if (itemId === 'sunCrystal') {
      takeItem(s, 'sunCrystal');
      s.flags.crystalPlaced = true;
      solved(s, 'The Sun-Crystal settles into the housing with a warm click.');
      done();
    } else if (itemId === 'matches') {
      if (!s.flags.crystalPlaced) { say(s, 'The housing is empty. A match alone will not light the sea.'); return; }
      if (!s.flags.engineOn) { say(s, 'The lamp has no power. Start the engine below first.'); return; }
      s.flags.lampLit = true;
      s.screen = 'ending';
      s.endedAt = Date.now();
      solved(s, 'The lamp catches — and the night turns to gold.');
      done();
    } else say(s, 'That does not belong in the lamp housing.');
    return;
  }
  if (hs.id === 'npcMaro' && itemId === 'lure') { talkMaro(s); chooseDialogue(s, 'maro_lure'); return; }
  say(s, 'That does not work here.');
}

// ---- combining items in the inventory ----
export function combineItems(s, a, b) {
  const pair = [a, b].sort().join('+');
  if (pair === 'lantern+oilCan') {
    takeItem(s, 'lantern'); takeItem(s, 'oilCan'); giveItem(s, 'filledLantern');
    say(s, 'You fill the storm lantern with oil. It sloshes, ready for a spark.');
    return true;
  }
  if (pair === 'filledLantern+matches') {
    takeItem(s, 'filledLantern'); giveItem(s, 'litLantern');
    s.flags.lanternLit = true;
    solved(s, 'A match flares — the lantern burns warm and steady. Now the dark engine room holds no fear.');
    return true;
  }
  if (pair === 'lantern+matches') { say(s, 'The lantern is empty. It needs oil first.'); return false; }
  say(s, 'Those two do not go together.');
  return false;
}

// ---- save / load ----
export function saveGame(s) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      scene: s.scene, inv: s.inv, flags: s.flags, prismSeq: s.prismSeq,
      clicks: s.clicks, puzzles: s.puzzles, startedAt: s.startedAt,
    }));
  } catch { /* storage unavailable: the game still plays */ }
}
export function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const d = JSON.parse(raw);
    const s = createWorld();
    s.scene = d.scene || 'cliff';
    s.inv = Array.isArray(d.inv) ? d.inv : [];
    s.flags = d.flags || {};
    s.prismSeq = d.prismSeq || [];
    s.clicks = d.clicks || 0;
    s.puzzles = d.puzzles || 0;
    s.startedAt = d.startedAt || Date.now();
    s.screen = 'play';
    s.message = 'Welcome back, keeper. The lamp is still dark.';
    return s;
  } catch { return null; }
}
export function hasSave() {
  try { return !!localStorage.getItem(SAVE_KEY); } catch { return false; }
}
