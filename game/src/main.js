// main.js — Echo Tide entry point: owns the live state, the clock, and action wiring.
import { newRound, startRound, pickTile, unpickLast, clearTray, typeLetter, shuffle, submitWord, useHint, rerack, tick } from './state.js';
import { renderApp } from './render.js';
import { bindInput } from './input.js';
import { playSound } from './audio.js';
import { stageShot } from './shots.js';

const root = document.getElementById('app');
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
let state = shot ? stageShot(shot, Number(params.get('seed') || 1)) : newRound();
const draw = () => renderApp(root, state);
draw();

if (!shot) {
  const actions = {
    pick: slot => { if (pickTile(state, slot)) playSound('pick', state.muted); draw(); },
    type: ch => { if (state.screen === 'play' && typeLetter(state, ch)) playSound('pick', state.muted); draw(); },
    submit: () => { playSound(submitWord(state), state.muted); draw(); },
    enter: () => {
      if (state.screen === 'play') actions.submit();
      else { state = startRound(state); draw(); }
    },
    back: () => { unpickLast(state); draw(); },
    clear: () => { clearTray(state); draw(); },
    shuffle: () => { if (state.screen === 'play') { shuffle(state); playSound('shuffle', state.muted); } draw(); },
    hint: () => { useHint(state); draw(); },
    rerack: () => { if (rerack(state)) playSound('shuffle', state.muted); draw(); },
    start: () => { state = startRound(state); draw(); },
    mute: () => { state.muted = !state.muted; draw(); },
  };
  bindInput(root, actions);
  let last = performance.now();
  setInterval(() => {
    const now = performance.now();
    const was = state.screen;
    tick(state, (now - last) / 1000);
    last = now;
    if (state.screen === 'play' || (was === 'play' && state.screen === 'end')) {
      if (was === 'play' && state.screen === 'end') playSound('end', state.muted);
      draw();
    }
  }, 250);
}
