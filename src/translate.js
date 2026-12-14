
// ================= translate mode (works offline: everything is searched on the phone) =================
const TQ = { q: '', cat: 0 };
const hanPy = n => { const D = ['líng', 'yī', 'èr', 'sān', 'sì', 'wǔ', 'liù', 'qī', 'bā', 'jiǔ'], t = Math.floor(n / 10), o = n % 10;
  return [t > 1 ? D[t] : '', t ? 'shí' : '', o ? D[o] : ''].filter(Boolean).join(' '); };
function tIndex() { // travel phrases first, then every survival line, then every learned word of this language
  const out = [], seen = new Set(), add = (w, en, py, cat) => { const k = w + '|' + en; if (w && en && !seen.has(k)) { seen.add(k); out.push({ w, en, py: py || '', cat }); } };
  TRAVEL.forEach(([cat, rows]) => rows.forEach(r => add(r[TCOL[lang]], r[0], X.han ? r[4] : '', cat)));
  coreRows().forEach(c => { const ps = c[4].split('/'); c[CCOL[lang]].split('/').forEach((w, i) => add(w, c[0], X.han ? ps[i] || '' : '', 'Dictionary')); });
  X.tabs.forEach(t => t[1].forEach(sec => sec[1].forEach(r => add(r[0].replace(/^(Leo|Her):\s*/, ''), r[1], X.han ? r[2] : '', t[0] + ': ' + sec[0]))));
  Object.values(IT).forEach(it => add(it.w, it.en, it.py, 'Learn'));
  return out;
}
const fold = s => plain(norm(s || ''));
// core dictionary (data/core.tsv, injected by the build as CORE): en|id|vi|zh|pinyin|tl|ceb, alternatives split by /
const CCOL = { id: 1, vi: 2, zh: 3, tl: 5, ceb: 6 };
let CORE_R; const coreRows = () => CORE_R || (CORE_R = CORE.trim().split('\n').map(l => l.split('|')));
const hasTok = (h, t) => /^[a-z0-9]+$/.test(t) ? (' ' + h).includes(' ' + t) || (t.length > 3 && /s$/.test(t) && (' ' + h).includes(' ' + t.replace(/e?s$/, ''))) : h.includes(t);
const tScore = (r, p) => { // 0 = the meaning is exactly what was typed, 1 = starts with it, 2 = contains it
  const ens = r.en.replace(/\([^)]*\)/g, '').split(/[,;/]/).map(e => fold(e).replace(/^to /, ''));
  const p2 = p.length > 3 ? p.replace(/e?s$/, '') : p; // cats -> cat
  return ens.includes(p) || ens.includes(p2) || fold(r.w) === p ? 0 : ens.some(e => e.startsWith(p)) ? 1 : 2;
};
const MM = { id: 'id', vi: 'vi', zh: 'zh-CN', tl: 'tl', ceb: 'ceb' }, tonC = new Map(); let tonT;
const unent = t => t.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
function tOnline(q) { // shortcut: free MyMemory API (about 5,000 characters a day), only when nothing offline matches exactly
  clearTimeout(tonT);
  const k = lang + '|' + q, show = h => { if (TQ.q === q && $('#tron')) $('#tron').innerHTML = h; };
  if (tonC.has(k)) return show(tonC.get(k));
  show('<p class="say">Looking it up online\u2026</p>');
  tonT = setTimeout(() => {
    const fromEn = /^[\x00-\x7f]*$/.test(q), pair = fromEn ? 'en|' + MM[lang] : MM[lang] + '|en';
    fetch('https://api.mymemory.translated.net/get?q=' + encodeURIComponent(q) + '&langpair=' + pair).then(r => r.json()).then(d => {
      const t = d && +d.responseStatus === 200 && unent(String(d.responseData.translatedText || '')).trim();
      if (!t || fold(t) === fold(q)) throw 0;
      const row = fromEn ? { w: t, en: q, py: X.han && ZH ? [...t].map(zPy).filter(Boolean).join(' ') : '' } : { w: q, en: t, py: '' };
      const h = '<p class="say"><b>Online translation</b> (machine translation, may be wrong)</p>' + trRow(row); tonC.set(k, h); show(h);
    }).catch(() => show('<p class="say">No online translation (no connection, or the service did not answer).</p>'));
  }, 600);
}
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
  const p = toks.join(' ');
  const sc = tIndex().filter(r => { const h = fold(r.w + ' ' + r.en + ' ' + r.py); return toks.every(t => hasTok(h, t)); })
    .map((r, i) => [tScore(r, p), i, r]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  if (X.han && !ZH) loadZH().then(fillTr).catch(() => {});
  const seen = new Set(sc.map(x => x[2].w)), words = X.han ? zWordHits(TQ.q).filter(r => !seen.has(r.w) && seen.add(r.w)) : [];
  const hits = [...sc.filter(x => !x[0]).map(x => x[2]), ...words, ...sc.filter(x => x[0]).map(x => x[2])];
  const chars = X.han ? zCharHits(TQ.q).filter(r => !seen.has(r.w)) : [];
  box.innerHTML = (hits.length ? hits.slice(0, 60).map(trRow).join('') + (hits.length > 60 ? `<p class="say">${hits.length - 60} more: type a little more.</p>` : '') : '')
    + (chars.length ? `<p class="say"><b>Single characters</b></p>` + chars.map(trRow).join('') : '')
    + '<div id="tron"></div>';
  if (sc.some(x => !x[0]) || words.some(r => tScore(r, p) === 0)) return;
  if (navigator.onLine) tOnline(TQ.q.trim());
  else if (!hits.length && !chars.length) $('#tron').innerHTML = `<p class="say">Not in the offline dictionary. Try a simpler word, or connect to the internet for an online translation.</p>`;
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
    <p class="say">Search any word or phrase in English or ${esc(X.short)}: about 700 everyday words work offline${X.han ? ', plus 16,000 Chinese words' : ''}, and anything else is translated online when you have a connection. Browse the travel phrases, or turn a number into words. Tap a line to hear it. Show fills the screen so you can hold the phone up.</p>
    <input class="pin wide" id="q" type="search" enterkeyhint="search" placeholder="Search: beautiful, toilet, ${esc(X.hello)}" value="${esc(TQ.q)}" autocomplete="off" autocapitalize="off" spellcheck="false">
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
