// input.js — keyboard and mouse controls, wired to state actions through callbacks.
export function bindInput(root, actions) {
  root.addEventListener('click', e => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const a = el.dataset.action;
    if (a === 'pick') actions.pick(Number(el.dataset.slot));
    else if (actions[a]) actions[a]();
  });
  window.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (/^[a-zA-Z]$/.test(e.key)) actions.type(e.key.toLowerCase());
    else if (e.key === 'Enter') { e.preventDefault(); actions.enter(); }
    else if (e.key === 'Backspace') { e.preventDefault(); actions.back(); }
    else if (e.key === ' ') { e.preventDefault(); actions.shuffle(); }
    else if (e.key === 'Escape') actions.clear();
  });
}
