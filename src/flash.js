// ================= cards: match 5 words with their English (tap either side first), words only =================
// shortcut: progress is a 1/3/7/16/35-day box per word kept in P.fcb; not in the backup file, add it there to move it between phones.
const FC = { r: null, sel: null };
const FCX = { '过': 'I have been to China', '了': 'I ate (already)', '吗': 'Do you eat?', '个': 'three people', '两': 'two people', '的': 'my tea' }; // zh grammar words: short English example under the meaning, no Chinese so it does not give the match away
function fcPool() { // lesson words plus one-word phrasebook entries
  const seen = new Set(), out = [], add = (w, en, py) => { if (w && !seen.has(w) && !seen.has('e' + en)) { seen.add(w); seen.add('e' + en); out.push({ w, en, py: py || '', x: X.han ? FCX[w] || '' : '' }); } };
  Object.values(IT).forEach(o => add(o.w, o.en, o.py));
  TRAVEL.forEach(c => c[1].forEach(r => { const w = r[TCOL[lang]]; if (/^[A-Za-z']+( [A-Za-z']+)?$/.test(r[0]) && !/\s/.test(w.trim()) && w.length <= 12) add(w, tMean(r), X.han ? r[4] : ''); }));
  return out;
}
function fcDeal() { // five words: due or new first
  const box = ((P.fcb = P.fcb || {})[lang] = P.fcb[lang] || {}), t = today(), pool = fcPool();
  const first = shuffle(pool.filter(c => !box[c.w] || isDue(box[c.w], t))), rest = shuffle(pool.filter(c => box[c.w] && !isDue(box[c.w], t)));
  return [...first, ...rest].slice(0, 5);
}
const fcL = c => X.han ? `<span class="hz">${esc(c.w)}</span><small class="muted">${esc(c.py)}</small>` : `<span class="wd">${esc(c.w)}</span>`;
function cards() {
  view = 'cards'; clearInterval(timer); fb.hidden = true; document.body.classList.add('focus');
  FC.sel = null; const set = fcDeal();
  if (set.length < 5) { app.innerHTML = '<p class="say">Not enough words yet.</p>'; return; }
  FC.r = { set, left: shuffle(set), right: shuffle(set), done: new Set(), miss: new Set() };
  fcDraw();
}
function fcDraw() {
  const R = FC.r, n = R.done.size;
  const col = (arr, side) => arr.map((c, i) => `<button class="opt fc ${R.done.has(c.w) ? 'right' : ''}" data-fc="${side}" data-i="${i}" ${R.done.has(c.w) ? 'disabled' : ''}>${side === 'l' ? fcL(c) : `<span>${esc(c.en)}</span>${c.x ? `<small class="muted">e.g. ${esc(c.x)}</small>` : ''}`}</button>`).join('');
  app.innerHTML = `<div class="top"><button class="btn quiet" data-act="home">Leave</button><div class="progress"><i style="width:${20 * n}%"></i></div></div><div class="stack"><p class="prompt">Match each ${esc(X.short)} word with its English. Tap either side first.</p>
    <div class="fcgrid"><div class="stack">${col(R.left, 'l')}</div><div class="stack">${col(R.right, 'r')}</div></div>
    ${n === 5 ? `<p class="say">${R.miss.size ? 'Tricky: ' + [...R.miss].join(', ') : 'Clean round.'}</p><div class="row"><button class="btn primary" data-fcnext>Next 5</button></div>` : ''}</div>`;
  if (FC.sel) { const b = app.querySelector(`[data-fc=${FC.sel.side}][data-i="${FC.sel.i}"]`); if (b) b.classList.add('sel'); }
}
function fcPick(side, i) { // tap either column first: word then English, or English then word
  const R = FC.r; if (!R) return;
  const get = (s, k) => (s === 'l' ? R.left : R.right)[k];
  if (side === 'l') say(get('l', i).w);
  if (!FC.sel || FC.sel.side === side) { FC.sel = { side, i }; return fcDraw(); }
  const a = get('l', side === 'l' ? i : FC.sel.i), b = get('r', side === 'r' ? i : FC.sel.i), box = P.fcb[lang];
  if (a.w === b.w) { R.done.add(a.w); box[a.w] = grade(box[a.w], !R.miss.has(a.w), today()); FC.sel = null; fcDraw(); if (R.done.size === 5) save(); }
  else { R.miss.add(a.w); box[a.w] = grade(box[a.w], false, today()); const el = app.querySelector(`[data-fc=${side}][data-i="${i}"]`); el.classList.add('wrong'); setTimeout(() => el.classList.remove('wrong'), 600); }
}
document.addEventListener('click', e => {
  if (view !== 'cards') return;
  const f = e.target.closest('[data-fc]');
  if (f && !f.disabled) fcPick(f.dataset.fc, +f.dataset.i);
  else if (e.target.closest('[data-fcnext]')) cards();
});
