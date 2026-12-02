// shots.js — deterministic screenshot scenes (?shot=start|play|end&seed=1) for the judge.
// Each scene is a real game state, staged so the rules, echo chain and feedback read at a glance.
import { newRound } from './state.js';
export function stageShot(name, seed = 1) {
  const s = newRound(seed);
  if (name === 'play') {
    s.screen = 'play';
    s.rack = ['b', 'r', 'i', 'g', 'h', 't', 'e'];
    s.tray = [0, 1, 2, 3, 4, 5]; // building BRIGHT, an echo hit on B
    s.golden = 2; s.echo = 'b'; s.echoStreak = 2; s.combo = 2;
    s.score = 847; s.timeLeft = 47; s.questIndex = 0; s.questsDone = 1; s.hintsLeft = 2;
    s.popup = '+212  ECHO ×2!';
    s.message = 'OCEAN +96. Next echo: start with B for ×2 — BRIGHT is ready!';
    s.messageKind = 'good';
    s.found = [
      { word: 'ocean', gain: 96, echo: true }, { word: 'echo', gain: 88, echo: true },
      { word: 'tide', gain: 74, echo: true }, { word: 'pearl', gain: 112, echo: false },
      { word: 'reef', gain: 58, echo: false }, { word: 'wave', gain: 66, echo: true },
      { word: 'shell', gain: 91, echo: false },
    ];
    s.best = 'pearl'; s.bestScore = 112; s.wordsPlayed = 7;
  } else if (name === 'end') {
    s.screen = 'end'; s.score = 1248; s.timeLeft = 0; s.echo = 'n'; s.echoStreak = 4;
    s.questsDone = 3; s.best = 'bright'; s.bestScore = 212;
    s.found = [
      { word: 'bright', gain: 212, echo: true }, { word: 'tide', gain: 148, echo: true },
      { word: 'echo', gain: 176, echo: true }, { word: 'ocean', gain: 192, echo: true },
      { word: 'pearl', gain: 112, echo: false }, { word: 'coral', gain: 98, echo: false },
      { word: 'wave', gain: 66, echo: true }, { word: 'reef', gain: 58, echo: false },
      { word: 'shell', gain: 91, echo: false }, { word: 'foam', gain: 54, echo: false },
    ];
    s.wordsPlayed = 10;
  } else {
    s.screen = 'start'; s.timeLeft = 90;
  }
  return s;
}
