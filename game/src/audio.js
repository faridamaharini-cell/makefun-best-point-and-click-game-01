// Tiny synthesized sound effects (WebAudio, no audio files). Every call is
// guarded so the game stays silent — never crashing — in a headless browser.
let ctx = null;
function audio() {
  try {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}
function tone(freq, dur, type = 'sine', vol = 0.08, when = 0) {
  const ac = audio();
  if (!ac) return;
  try {
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(vol, ac.currentTime + when);
    g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + when + dur);
    o.connect(g).connect(ac.destination);
    o.start(ac.currentTime + when);
    o.stop(ac.currentTime + when + dur + 0.02);
  } catch { /* silent */ }
}
export const sfx = {
  click() { tone(660, 0.07, 'triangle', 0.05); },
  pickup() { tone(520, 0.09, 'sine', 0.07); tone(780, 0.12, 'sine', 0.06, 0.07); },
  success() { tone(523, 0.14, 'triangle', 0.08); tone(659, 0.14, 'triangle', 0.08, 0.1); tone(784, 0.22, 'triangle', 0.08, 0.2); },
  error() { tone(180, 0.18, 'sawtooth', 0.05); },
  unlock() { tone(392, 0.1, 'square', 0.05); tone(587, 0.16, 'square', 0.05, 0.09); },
  chime() { tone(880, 0.3, 'sine', 0.06); tone(1174, 0.4, 'sine', 0.05, 0.12); },
  rumble() { tone(70, 0.5, 'sawtooth', 0.07); },
};
