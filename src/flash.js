// ================= cards: tap-the-answer flashcards, both directions =================
// shortcut: progress is a simple 1/3/7/16/35-day box per word kept in P.fcb; not part of the backup file, add it there if you want it moved between phones.
const FC = { set: 0, dir: 'mix', q: null };
const fcSets = () => [...TRAVEL.map(c => c[0]), 'Lesson words', 'All'];
function fcPool() {
  const seen = new Set(), out = [], add = (w, en, py) => { if (w && !seen.has(w)) { seen.add(w); out.push({ w, en, py: py || '' }); } };
  const s = fcSets()[FC.set], rows = n => TRAVEL[n][1].forEach(r => add(r[TCOL[lang]], r[0], X.han ? r[4] : ''));
  const words = () => Object.values(IT).forEach(o => add(o.w, o.en, o.py));
  if (s === 'All') { TRAVEL.forEach((_, i) => rows(i)); words(); } else if (s === 'Lesson words') words(); else rows(FC.set);
  return out;
}
function fcDeck(pool) { // due or new first, then the rest; 10 cards
  const box = ((P.fcb = P.fcb || {})[lang] = P.fcb[lang] || {}), t = today();
  const first = shuffle(pool.filter(c => !box[c.w] || isDue(box[c.w], t))), rest = shuffle(pool.filter(c => box[c.w] && !isDue(box[c.w], t)));
  return [...first, ...rest].slice(0, 10);
}
const fcTarget = c => X.han ? `<span class="hz">${esc(c.w)}</span><small class="muted">${esc(c.py)}</small>` : `<span class="wd">${esc(c.w)}</span>`;
function cards() {
  view = 'cards'; clearInterval(timer); fb.hidden = true; pn.hidden = true; chrome();
  const dirs = [['mix', 'Both ways'], ['fwd', X.short + ' → English'], ['rev', 'English → ' + X.short]];
  app.innerHTML = `<div class="stack"><h2>Cards ${esc(X.short)}</h2>
    <p class="say">Tap the right answer. Pick a set and a direction, then start. Words you miss come back sooner.</p>
    <nav class="tabs" id="fcset">${fcSets().map((n, i) => `<button data-fcset="${i}" class="${i === FC.set ? 'on' : ''}">${esc(n)}</button>`).join('')}</nav>
    <nav class="tabs">${dirs.map(d => `<button data-fcdir="${d[0]}" class="${d[0] === FC.dir ? 'on' : ''}">${esc(d[1])}</button>`).join('')}</nav>
    <div class="row"><button class="btn primary" data-fcgo>Start 10 cards</button></div></div>`;
}
function fcStep() {
  const Q = FC.q, c = Q.deck[Q.i];
  if (!c) {
    const n = Q.total - Q.miss.length;
    app.innerHTML = `<div class="card stack"><h2>${n} of ${Q.total} first time</h2><p class="say">${Q.miss.length ? 'Missed: ' + Q.miss.map(c => esc(c.w + ' = ' + c.en)).join('; ') : 'Clean round.'}</p><div class="row"><button class="btn primary" data-fcgo>Another 10</button><button class="btn" data-fcback>Change set</button></div></div>`;
    FC.q = null; document.body.classList.remove('focus'); save(); return;
  }
  const fwd = Q.dir === 'fwd' || (Q.dir === 'mix' && Q.fl[Q.i]), pool = Q.pool;
  const wrong = shuffle(pool.filter(o => o.w !== c.w && o.en !== c.en)).slice(0, 3), opts = shuffle([c, ...wrong]);
  app.innerHTML = `<div class="top"><button class="btn quiet" data-fcback>Leave</button><div class="progress"><i style="width:${Math.min(100, Q.i * 100 / Q.deck.length)}%"></i></div></div>
    <div class="stack" id="fcq"><p class="prompt">${fwd ? 'What does this mean?' : 'Which one is: ' + esc(c.en) + '?'}</p>
    ${fwd ? `<div class="row"><button class="btn quiet" data-say="${esc(c.w)}" aria-label="Listen">&#128266;</button><div>${fcTarget(c)}</div></div>` : ''}</div>`;
  if (fwd) say(c.w);
  choices($('#fcq'), opts.map(o => fwd ? `<span>${esc(o.en)}</span>` : fcTarget(o)), k => opts[k] === c, ok => {
    const box = P.fcb[lang]; box[c.w] = grade(box[c.w], ok, today());
    if (!ok && !Q.miss.includes(c)) { Q.miss.push(c); Q.deck.push(c); Q.fl.push(!fwd); }
    if (!fwd) say(c.w);
    $('#fcq').insertAdjacentHTML('beforeend', `<p class="say">${esc(c.w)}${c.py ? ' (' + esc(c.py) + ')' : ''} = ${esc(c.en)}</p><div class="row"><button class="btn primary" data-fcnext>Next</button></div>`);
  });
}
function fcStart() {
  const pool = fcPool(); if (pool.length < 4) return;
  const deck = fcDeck(pool); FC.q = { total: deck.length, deck, pool, i: 0, miss: [], dir: FC.dir, fl: deck.map(() => Math.random() < .5) };
  document.body.classList.add('focus'); fcStep();
}
document.addEventListener('click', e => {
  if (P.mode !== 'cards') return;
  const t = e.target;
  let b;
  if ((b = t.closest('[data-fcset]'))) { FC.set = +b.dataset.fcset; cards(); }
  else if ((b = t.closest('[data-fcdir]'))) { FC.dir = b.dataset.fcdir; cards(); }
  else if (t.closest('[data-fcgo]')) fcStart();
  else if (t.closest('[data-fcback]')) { FC.q = null; cards(); }
  else if (t.closest('[data-fcnext]') && FC.q) { FC.q.i++; fcStep(); }
});
