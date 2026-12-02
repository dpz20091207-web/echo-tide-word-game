// state.js — one round of Echo Tide: rack, tray, echo chain, quest, timer, found words.
import { freshRack, refillRack, shuffleRack, makeRng } from './board.js';
import { isWord, WORDS } from './words.js';
import { scoreWord } from './scoring.js';

export const ROUND_SECONDS = 90;
export const GOAL = 900;
export const QUESTS = [
  { id: 'long', text: 'Find a 6+ letter word', bonus: 150, test: w => w.length >= 6 },
  { id: 'rare', text: 'Use J, Q, X or Z', bonus: 120, test: w => /[jqxz]/.test(w) },
  { id: 'echo3', text: 'Chain 3 echoes in a row', bonus: 200, test: (w, s) => s.echoStreak >= 3 },
  { id: 'five', text: 'Find a 5-letter word', bonus: 80, test: w => w.length === 5 },
  { id: 'vowel', text: 'Word with 3 vowels', bonus: 90, test: w => (w.match(/[aeiou]/g) || []).length >= 3 },
];

export function newRound(seed = Date.now() % 100000) {
  const rng = makeRng(seed);
  return {
    rng, screen: 'start', rack: freshRack(rng), tray: [], // tray: rack slot indices, in order
    golden: Math.floor(rng() * 7), score: 0, timeLeft: ROUND_SECONDS,
    echo: '', echoStreak: 0, combo: 0, found: [], best: '', bestScore: 0,
    questIndex: 0, questsDone: 0, message: '', messageKind: '', popup: '',
    hintsLeft: 3, wordsPlayed: 0, muted: false, lastGain: 0,
  };
}
export function trayWord(s) { return s.tray.map(i => s.rack[i]).join(''); }
export function startRound(s) {
  const fresh = newRound(Math.floor(Math.random() * 100000));
  fresh.muted = s.muted; fresh.screen = 'play';
  return fresh;
}
export function pickTile(s, slot) {
  if (s.screen !== 'play' || s.tray.includes(slot)) return false;
  s.tray.push(slot); s.message = ''; return true;
}
export function unpickLast(s) { s.tray.pop(); }
export function clearTray(s) { s.tray = []; }
export function typeLetter(s, ch) {
  const slot = s.rack.findIndex((c, i) => c === ch && !s.tray.includes(i));
  return slot >= 0 ? pickTile(s, slot) : false;
}
export function shuffle(s) {
  const order = shuffleRack(s.rack.map((_, i) => i), s.rng);
  const old = s.rack.slice();
  s.rack = order.map(i => old[i]);
  s.tray = s.tray.map(slot => order.indexOf(slot));
  s.golden = order.indexOf(s.golden);
}
// Submit the tray word. Returns an event name for sound/feedback: good, echo, quest, bad, dupe.
export function submitWord(s) {
  const word = trayWord(s);
  if (word.length < 3) { s.message = 'Words need at least 3 letters.'; s.messageKind = 'bad'; return 'bad'; }
  if (s.found.some(f => f.word === word)) { s.message = word.toUpperCase() + ' already found — find a new one!'; s.messageKind = 'bad'; return 'dupe'; }
  if (!isWord(word)) { s.message = word.toUpperCase() + ' is not in the reef dictionary.'; s.messageKind = 'bad'; return 'bad'; }
  const echoHit = s.echo !== '' && word[0] === s.echo;
  s.echoStreak = echoHit ? s.echoStreak + 1 : 0;
  s.combo = echoHit ? s.combo + 1 : 0;
  const goldenTrayIndex = s.tray.indexOf(s.golden);
  let gain = scoreWord(word, goldenTrayIndex, echoHit, s.combo);
  let event = echoHit ? 'echo' : 'good';
  const quest = QUESTS[s.questIndex % QUESTS.length];
  let questNote = '';
  if (quest.test(word, s)) {
    gain += quest.bonus; s.questsDone++; s.questIndex++;
    questNote = ' Quest +' + quest.bonus + '!'; event = 'quest';
  }
  s.score += gain; s.lastGain = gain; s.wordsPlayed++;
  s.found.unshift({ word, gain, echo: echoHit });
  if (gain > s.bestScore) { s.bestScore = gain; s.best = word; }
  s.popup = '+' + gain + (echoHit ? '  ECHO ×2!' : '');
  s.message = word.toUpperCase() + ' +' + gain + '.' + questNote + ' Next echo: start with ' + word[word.length - 1].toUpperCase() + ' for ×2.';
  s.messageKind = 'good';
  s.echo = word[word.length - 1];
  s.rack = refillRack(s.rack, s.tray, s.rng);
  s.golden = Math.floor(s.rng() * s.rack.length);
  s.tray = [];
  return event;
}
// A hint: the longest dictionary word buildable from the rack, shown scrambled. Costs a hint token.
export function useHint(s) {
  if (s.hintsLeft <= 0) { s.message = 'No hints left this round.'; s.messageKind = 'bad'; return false; }
  const pool = {};
  for (const c of s.rack) pool[c] = (pool[c] || 0) + 1;
  let best = '';
  for (const w of WORDS) {
    if (w.length <= best.length || s.found.some(f => f.word === w)) continue;
    const need = {};
    let ok = true;
    for (const c of w) { need[c] = (need[c] || 0) + 1; if (need[c] > (pool[c] || 0)) { ok = false; break; } }
    if (ok) best = w;
  }
  if (!best) { s.message = 'No word hides in this rack — shuffle!'; s.messageKind = 'bad'; return false; }
  s.hintsLeft--;
  const scrambled = best.split('').sort(() => s.rng() - 0.5).join('').toUpperCase();
  s.message = 'Hint: unscramble ' + scrambled + ' (' + best.length + ' letters).';
  s.messageKind = 'hint';
  return true;
}
// Trade 5 seconds for a completely fresh rack when the letters go stale.
export function rerack(s) {
  if (s.screen !== 'play') return false;
  s.rack = freshRack(s.rng); s.tray = []; s.timeLeft = Math.max(1, s.timeLeft - 5);
  s.golden = Math.floor(s.rng() * s.rack.length);
  s.message = 'Fresh rack! (-5 seconds)'; s.messageKind = 'hint';
  return true;
}
export function tick(s, dt) {
  if (s.screen !== 'play') return;
  s.timeLeft = Math.max(0, s.timeLeft - dt);
  if (s.timeLeft <= 0) s.screen = 'end';
}
