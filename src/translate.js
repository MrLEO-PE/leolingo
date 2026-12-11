
// ================= translate mode (works offline: everything is searched on the phone) =================
const TQ = { q: '', cat: 0 };
const hanPy = n => { const D = ['líng', 'yī', 'èr', 'sān', 'sì', 'wǔ', 'liù', 'qī', 'bā', 'jiǔ'], t = Math.floor(n / 10), o = n % 10;
  return [t > 1 ? D[t] : '', t ? 'shí' : '', o ? D[o] : ''].filter(Boolean).join(' '); };
function tIndex() { // travel phrases first, then every survival line, then every learned word of this language
  const out = [], seen = new Set(), add = (w, en, py, cat) => { const k = w + '|' + en; if (w && en && !seen.has(k)) { seen.add(k); out.push({ w, en, py: py || '', cat }); } };
  TRAVEL.forEach(([cat, rows]) => rows.forEach(r => add(r[TCOL[lang]], r[0], X.han ? r[4] : '', cat)));
  X.tabs.forEach(t => t[1].forEach(sec => sec[1].forEach(r => add(r[0].replace(/^(Leo|Her):\s*/, ''), r[1], X.han ? r[2] : '', t[0] + ': ' + sec[0]))));
  Object.values(IT).forEach(it => add(it.w, it.en, it.py, 'Learn'));
  return out;
}
const fold = s => plain(norm(s || ''));
const trRow = r => `<div class="tr"><button class="sr" data-say="${esc(r.w)}"><b${X.han ? ' class="han"' : ''}>${esc(r.w)}${r.py ? `<small>${esc(r.py)}</small>` : ''}</b><span>${esc(r.en)}</span><i class="spk" aria-hidden="true">&#128266;</i></button>` +
  `<button class="btn quiet play star" data-star="${esc(JSON.stringify({ w: r.w, en: r.en, py: r.py }))}" aria-label="Save as a card">${isSaved(r.w) ? '\u2605' : '\u2606'}</button>` +
  `<button class="btn quiet play" data-show="${esc(JSON.stringify({ w: r.w, en: r.en, py: r.py }))}">Show</button></div>`;
function fillTr() {
  const box = $('#tr'), toks = fold(TQ.q).split(' ').filter(Boolean);
  if (!toks.length && TQ.cat === 'mine') { box.innerHTML = myCardsHtml(); return; }
  if (!toks.length) {
    const [name, rows] = TRAVEL[TQ.cat];
    box.innerHTML = rows.map(r => trRow({ w: r[TCOL[lang]], en: r[0], py: X.han ? r[4] : '' })).join('');
    return;
  }
  const hits = tIndex().filter(r => { const h = fold(r.w + ' ' + r.en + ' ' + r.py); return toks.every(t => /^[a-z0-9]+$/.test(t) ? (' ' + h).includes(' ' + t) : h.includes(t)); });
  if (X.han && !ZH) loadZH().then(fillTr).catch(() => {});
  const chars = X.han ? zCharHits(TQ.q) : [];
  box.innerHTML = (hits.length ? hits.slice(0, 60).map(trRow).join('') + (hits.length > 60 ? `<p class="say">${hits.length - 60} more: type a little more.</p>` : '')
    : chars.length ? '' : `<p class="say">Nothing found. Try one English word, like "bill" or "where".</p>`)
    + (chars.length ? `<p class="say"><b>Single characters</b></p>` + chars.map(trRow).join('') : '');
}
function fillNum() {
  const n = parseInt($('#n').value.replace(/\D/g, ''), 10), out = $('#nout');
  if (!(n >= 1 && n <= 999999)) { out.innerHTML = ''; return; }
  const w = BIG[lang](n), py = X.han ? hanPyStr(w) : '';
  out.innerHTML = trRow({ w, en: n.toLocaleString('en'), py });
}
function translate() {
  view = 'translate'; clearInterval(timer); fb.hidden = true; pn.hidden = true; chrome();
  app.innerHTML = `<div class="stack">
    <h2>Translate ${esc(X.short)}</h2>
    ${zhCard()}
    <p class="say">No connection needed. Search in English or ${esc(X.short)}, browse the travel phrases, or turn a number into words. Tap a line to hear it. Show fills the screen so you can hold the phone up.</p>
    <input class="pin wide" id="q" type="search" enterkeyhint="search" placeholder="Search: toilet, bill, ${esc(X.hello)}" value="${esc(TQ.q)}" autocomplete="off" autocapitalize="off" spellcheck="false">
    <nav class="tabs" id="cats">${TRAVEL.map((c, i) => `<button data-cat="${i}" class="${i === TQ.cat ? 'on' : ''}">${c[0]}</button>`).join('')}<button data-cat="mine" class="${TQ.cat === 'mine' ? 'on' : ''}">&#9733; My cards</button></nav>
    <div id="tr"></div>
    <div class="card"><label for="n"><b>Number to words</b></label>
      <input class="pin" id="n" inputmode="numeric" maxlength="9" placeholder="1 to 999,999, like a price" autocomplete="off"><div id="nout"></div></div>
    <details class="card"><summary><b>Before you travel: check offline</b></summary><p class="say">Run this with internet, while you can still fix things.</p><div class="row"><button class="btn" id="chk">Run check</button></div><div id="chkout"></div></details></div>`;
  $('#q').oninput = e => { TQ.q = e.target.value; fillTr(); };
  $('#n').oninput = fillNum;
  if (X.han) { zPad(); $('#zt').oninput = () => loadZH().then(zReader); }
  fillTr();
}
document.addEventListener('click', e => {
  const sh = e.target.closest('[data-show]'); if (sh) return showBig(JSON.parse(sh.dataset.show));
  if (e.target.closest('[data-close]')) return void ($('#show').hidden = true);
  const c = e.target.closest('[data-cat]'); if (c) { TQ.cat = c.dataset.cat === 'mine' ? 'mine' : +c.dataset.cat; TQ.q = ''; return translate(); }
});
