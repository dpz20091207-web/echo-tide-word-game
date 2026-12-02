// render.js — draws every screen as HTML: start/how-to, the live round, and results.
import { QUESTS, GOAL, ROUND_SECONDS, trayWord } from './state.js';
import { letterValue, gradeFor } from './scoring.js';

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function tile(ch, opts = {}) {
  const cls = ['tile', opts.golden ? 'golden' : '', opts.used ? 'used' : '', opts.echo ? 'echo-tile' : '', opts.small ? 'small' : ''].join(' ');
  const attrs = opts.slot !== undefined ? ` data-action="pick" data-slot="${opts.slot}"` : '';
  return `<button class="${cls}"${attrs} aria-label="letter ${ch.toUpperCase()}"><span class="letter">${ch.toUpperCase()}</span><span class="value">${letterValue(ch)}${opts.golden ? '×3' : ''}</span></button>`;
}
function header(s) {
  const mins = Math.floor(s.timeLeft / 60), secs = Math.floor(s.timeLeft % 60);
  const pct = Math.min(100, Math.round(s.score / GOAL * 100));
  const timePct = Math.round(s.timeLeft / ROUND_SECONDS * 100);
  return `<header class="topbar">
    <div class="brand"><div class="logo">~</div><div><h1>ECHO TIDE</h1><p>chain words by their last letter</p></div></div>
    <div class="hud">
      <div class="hud-box"><span>SCORE</span><strong>${s.score}</strong></div>
      <div class="hud-box goal"><span>GOAL ${GOAL}</span><div class="bar"><i style="width:${pct}%"></i></div><small>${pct}% there</small></div>
      <div class="hud-box ${s.timeLeft <= 15 && s.screen === 'play' ? 'urgent' : ''}"><span>TIME</span><strong>${mins}:${String(secs).padStart(2, '0')}</strong><div class="bar time"><i style="width:${timePct}%"></i></div></div>
      <button class="icon-btn" data-action="mute" title="Sound on/off">${s.muted ? 'Sound OFF' : 'Sound ON'}</button>
    </div></header>`;
}
function foundList(s, limit = 9) {
  if (!s.found.length) return '<p class="empty">No words yet — your first word sets the echo.</p>';
  return '<ul class="found">' + s.found.slice(0, limit).map(f =>
    `<li><b>${esc(f.word.toUpperCase())}</b>${f.echo ? '<em>echo ×2</em>' : ''}<span>+${f.gain}</span></li>`).join('') + '</ul>';
}
function playScreen(s) {
  const word = trayWord(s);
  const quest = QUESTS[s.questIndex % QUESTS.length];
  const tray = s.tray.length
    ? s.tray.map((slot, i) => tile(s.rack[slot], { golden: slot === s.golden, echo: i === 0 && s.echo && s.rack[slot] === s.echo })).join('')
    : '<div class="tray-empty">Click tiles or type letters to build a word…</div>';
  const rack = s.rack.map((ch, i) => tile(ch, { slot: i, golden: i === s.golden, used: s.tray.includes(i), echo: ch === s.echo })).join('');
  return `${header(s)}
  <main class="layout">
    <section class="board card">
      <div class="echo-banner">${s.echo
        ? `<span class="echo-dot">${s.echo.toUpperCase()}</span><div><b>ECHO: start your next word with ${s.echo.toUpperCase()}</b><small>for DOUBLE points ${s.echoStreak ? '· streak ' + s.echoStreak + ' 🔥' : ''}${s.combo ? ' · combo ×' + (1 + Math.min(s.combo, 6) * 0.15).toFixed(2) : ''}</small></div>`
        : '<div><b>Play any word to set the first echo</b><small>its last letter becomes your next double-points starter</small></div>'}
        ${s.popup ? `<div class="popup">${esc(s.popup)}</div>` : ''}</div>
      <div class="tray" aria-label="current word">${tray}</div>
      <div class="word-line">${word ? `<b>${word.toUpperCase()}</b><span>${word.length} letters${s.echo && word[0] === s.echo ? ' · ECHO HIT ×2!' : ''}</span>` : '<span>3+ letters · Enter to submit</span>'}</div>
      <div class="rack" aria-label="letter rack">${rack}</div>
      <p class="rack-note">Gold tile scores ×3 · used tiles refill with fresh letters · coral tiles match your echo</p>
      <div class="controls">
        <button class="primary" data-action="submit">Submit word ⏎</button>
        <button data-action="back">⌫ Back</button>
        <button data-action="clear">Clear</button>
        <button data-action="shuffle">Shuffle ␣</button>
        <button data-action="hint">Hint (${s.hintsLeft})</button>
        <button data-action="rerack">New rack (-5s)</button>
      </div>
      <p class="message ${s.messageKind}">${esc(s.message || 'Type or click. Longer words and rare letters score more.')}</p>
    </section>
    <aside class="side">
      <section class="card quest"><span class="label">QUEST +${quest.bonus}</span><h2>${quest.text}</h2><p>${s.questsDone} quest${s.questsDone === 1 ? '' : 's'} done · next quest appears after this one</p></section>
      <section class="card"><span class="label">FOUND WORDS · ${s.found.length}</span>${foundList(s)}</section>
      <section class="card mini-how"><span class="label">THE TWIST</span><p>Every word <b>echoes</b>: its last letter must start your next word for <b>×2</b>. Chain echoes to grow your combo before the 90-second tide runs out.</p></section>
    </aside>
  </main>`;
}
function startScreen(s) {
  const demo = 'bright'.split('').map((c, i) => tile(c, { golden: i === 2 })).join('');
  return `${header(s)}
  <main class="start-layout">
    <section class="card hero">
      <span class="label">A 90-SECOND WORD-CHAIN GAME</span>
      <h2>Every word echoes.<br>Chain it or lose the tide.</h2>
      <p class="lede">Build words from 7 letter tiles. The <b>last letter</b> of each word becomes your <b>echo</b> — start the next word with it for <b>double points</b> and a growing combo.</p>
      <div class="chain"><b>BRIGHT</b><span>→ echo T →</span><b>TIDE</b><span>→ echo E →</span><b>ECHO</b><span>→ echo O →</span><b>OCEAN</b></div>
      <div class="rack demo">${demo}</div>
      <button class="primary big" data-action="start">▶ Start 90-second round</button>
      <p class="keys">Goal: reach <b>${GOAL} points</b> before time runs out.</p>
    </section>
    <aside class="side">
      <section class="card"><span class="label">HOW TO PLAY</span><ol class="how">
        <li><b>Click tiles or type</b> to build a word of 3+ letters.</li>
        <li><b>Enter</b> submits · <b>Backspace</b> undoes · <b>Space</b> shuffles · <b>Esc</b> clears.</li>
        <li>Used tiles <b>refill</b> with fresh letters — the rack never sits still.</li>
        <li>The <b>gold tile</b> scores ×3. Longer words &amp; rare letters (J Q X Z) score more.</li>
        <li>Finish <b>quests</b> for bonus points. 3 hints per round.</li></ol></section>
      <section class="card quest"><span class="label">WHY IT'S FUN</span><p>Every word <b>changes what the next word wants to be</b>: greedy long word now, or a short one that sets up an easy echo?</p></section>
    </aside>
  </main>`;
}
function endScreen(s) {
  const { grade, label } = gradeFor(s.score);
  const reached = s.score >= GOAL;
  return `${header(s)}
  <main class="end-layout">
    <section class="card hero center">
      <span class="label">${reached ? 'GOAL REACHED!' : 'THE TIDE WENT OUT'}</span>
      <div class="grade">${grade}</div><h2>${label}</h2>
      <p class="final-score">${s.score} points</p>
      <div class="stats">
        <div><span>Words</span><b>${s.found.length}</b></div>
        <div><span>Best word</span><b>${esc((s.best || '—').toUpperCase())} +${s.bestScore}</b></div>
        <div><span>Quests</span><b>${s.questsDone}</b></div>
        <div><span>Echo streak</span><b>${s.echoStreak} 🔥</b></div>
      </div>
      <button class="primary big" data-action="start">↻ Play again</button>
      <p class="keys">Tip: a short echo word now can set up a long double-points word next.</p>
    </section>
    <aside class="side"><section class="card"><span class="label">YOUR WORDS · ${s.found.length}</span>${foundList(s, 12)}</section></aside>
  </main>`;
}
export function renderApp(root, s) {
  root.innerHTML = s.screen === 'play' ? playScreen(s) : s.screen === 'end' ? endScreen(s) : startScreen(s);
}
