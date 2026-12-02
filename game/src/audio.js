// audio.js — tiny WebAudio bleeps and jingles, generated in code, no sound files.
let ctx = null;
function ensure() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; } }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, at, dur, type = 'sine', gain = 0.12) {
  const ac = ensure(); if (!ac) return;
  const osc = ac.createOscillator(); const g = ac.createGain();
  osc.type = type; osc.frequency.value = freq;
  g.gain.setValueAtTime(gain, ac.currentTime + at);
  g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + at + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(ac.currentTime + at); osc.stop(ac.currentTime + at + dur + 0.02);
}
export function playSound(name, muted) {
  if (muted) return;
  if (name === 'pick') tone(660, 0, 0.07, 'triangle', 0.06);
  else if (name === 'good') { tone(523, 0, 0.12); tone(784, 0.09, 0.16); }
  else if (name === 'echo') { tone(659, 0, 0.12); tone(988, 0.08, 0.14); tone(1319, 0.16, 0.22); }
  else if (name === 'quest') { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.18, 'triangle')); }
  else if (name === 'bad') tone(196, 0, 0.18, 'sawtooth', 0.05);
  else if (name === 'end') { [784, 659, 523, 659, 784].forEach((f, i) => tone(f, i * 0.14, 0.24, 'triangle')); }
  else if (name === 'shuffle') tone(440, 0, 0.08, 'triangle', 0.05);
}
