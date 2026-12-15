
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
// ---- understanding aids: picture, usage note, word-by-word gloss, example sentences ----
let EMO_M, NOTE_M; const emoOf = en => (EMO_M || (EMO_M = new Map(EMO.trim().split('\n').map(l => l.split('|'))))).get(en) || '';
const noteOf = en => (NOTE_M || (NOTE_M = new Map(NOTES.trim().split('\n').map(l => { const [e, lg, n] = l.split('|'); return [e + '|' + lg, n]; })))).get(en + '|' + lang) || '';
const short = en => String(en).replace(/\([^)]*\)/g, '').split(/[;,]/)[0].trim().slice(0, 22);
let RIDX, RIDX_L;
function rIndex() { // this language's word or phrase -> short English (core words first: they hold the basic meaning)
  if (RIDX && RIDX_L === lang) return RIDX;
  const m = new Map(), put = (w, en) => { const k = norm(w); if (k && en && !m.has(k)) m.set(k, short(en)); };
  PART.trim().split('\n').forEach(l => { const [lg, w, en] = l.split('|'); if (lg === lang) m.set(w, en); }); // grammar words first
  coreRows().forEach(c => c[CCOL[lang]].split('/').forEach(w => put(w, c[0])));
  Object.values(IT).forEach(it => put(it.w, it.en));
  tIndex().forEach(r => put(r.w, r.en));
  if (X.han && ZH) ZH.w.forEach(r => put(r[0], r[2]));
  RIDX_L = X.han && !ZH ? null : lang; return RIDX = m;
}
const AFX = { // shortcut: strip one common affix to find the root word; real morphology would need a native dictionary
  id: [/^(memper|meng|meny|mem|men|me|ber|ter|di|se|ke)(.+)$/, /^(.+?)(kan|nya|lah|kah|pun|ku|mu|an|i)$/],
  tl: [/^(nag|mag|ma|na|ka|pag|i)(.+)$/, /^(.+?)(han|hin|an|in)$/],
  ceb: [/^(mo|ni|mag|nag|ma|na|ka|gi|i)(.+)$/, /^(.+?)(han|hon|an|on|a)$/],
};
function glossOf(text) { // split into the longest known pieces, each with its meaning
  const m = rIndex(), out = [];
  if (X.han) {
    const t = [...text.replace(/[\s，。？！、,.?!]/g, '')];
    for (let i = 0; i < t.length;) {
      let n = Math.min(4, t.length - i, Math.max(1, t.length - 1)); // never the whole line as one piece: it would just repeat the sentence
      for (; n > 1 && !m.has(t.slice(i, i + n).join('')); n--);
      const w = t.slice(i, i + n).join(''), z = n === 1 && zInfo(w);
      out.push({ w, py: [...w].map(zPy).join(' '), en: m.get(w) || (z ? short(z[2]) : '') }); i += n;
    }
    return out;
  }
  const t = text.split(/\s+/).map(x => x.replace(/^[^\p{L}\d]+|[^\p{L}\d'-]+$/gu, '')).filter(Boolean);
  for (let i = 0; i < t.length;) {
    let n = Math.min(4, t.length - i, Math.max(1, t.length - 1));
    for (; n > 1 && !m.has(norm(t.slice(i, i + n).join(' '))); n--);
    const w = t.slice(i, i + n).join(' ');
    let en = m.get(norm(w));
    if (!en && n === 1) for (const re of AFX[lang] || []) { const g = norm(w).match(re); if (g && m.has(g[re === AFX[lang][0] ? 2 : 1])) { en = '~' + m.get(g[re === AFX[lang][0] ? 2 : 1]); break; } }
    out.push({ w, py: '', en: en || '' }); i += n;
  }
  return out;
}
const glossHtml = text => `<div class="gl">${glossOf(text).map(g => `<span><b${X.han ? ' class="han"' : ''}>${esc(g.w)}</b>${g.py ? `<i>${esc(g.py)}</i>` : ''}<small>${esc(g.en || '?')}</small></span>`).join('')}</div>`;
const multi = w => X.han ? [...w].filter(isHan).length > 2 : /\S\s+\S/.test(w);
function examples(words, max = 3) { // real lines from the phrasebook, Survival and lessons that use the word (Pleco-style)
  const ks = words.map(w => X.han ? w : ' ' + norm(w) + ' '), own = new Set(words.map(norm)), out = []; // tone marks kept: bàn is not bạn
  for (const r of tIndex()) {
    if (out.length >= max) break;
    if (r.cat === 'Dictionary' || !multi(r.w) || own.has(norm(r.w)) || out.some(o => o.w === r.w)) continue;
    const h = X.han ? r.w : ' ' + norm(r.w) + ' ';
    if (ks.some(k => h.includes(k))) out.push(r);
  }
  return out;
}
function bestCard(best, p) { // the answer first: picture, the word(s) big, what it means, when to use which, then examples
  const key = (coreRows().find(c => tScore({ en: c[0], w: '' }, p) === 0) || [best[0].en])[0];
  const emo = emoOf(key), note = noteOf(key), ex = examples(best.map(r => r.w));
  return `<div class="card best">${emo ? `<div class="emo" aria-hidden="true">${emo}</div>` : ''}
    <div class="bw">${best.slice(0, 3).map(r => `<button class="sr" data-say="${esc(r.w)}"><b${X.han ? ' class="han"' : ''}>${esc(r.w)}${r.py ? `<small>${esc(r.py)}</small>` : ''}</b><i class="spk" aria-hidden="true">&#128266;</i></button>`).join('')}</div>
    <p class="say">${esc(key)}</p>${note ? `<p class="note">${esc(note)}</p>` : ''}
    ${ex.length ? `<p class="say"><b>In a sentence</b></p>` + ex.map(r => `<button class="sr ex" data-say="${esc(r.w)}"><b${X.han ? ' class="han"' : ''}>${esc(r.w)}</b><span>${esc(r.en)}</span></button>`).join('') : ''}</div>`;
}
const MM = { id: 'id', vi: 'vi', zh: 'zh-CN', tl: 'tl', ceb: 'ceb' }, tonC = new Map(); let tonT;
const unent = t => t.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const mmGet = (q, pair) => fetch('https://api.mymemory.translated.net/get?q=' + encodeURIComponent(q) + '&langpair=' + pair).then(r => r.json())
  .then(d => { const t = d && +d.responseStatus === 200 && unent(String(d.responseData.translatedText || '')).trim(); if (!t) throw 0; return t; });
function tOnline(q) { // shortcut: free MyMemory API (about 5,000 characters a day), only when nothing offline matches exactly
  clearTimeout(tonT);
  const k = lang + '|' + q, show = h => { if (TQ.q === q && $('#tron')) $('#tron').innerHTML = h; };
  if (tonC.has(k)) return show(tonC.get(k));
  show('<p class="say">Looking it up online\u2026</p>');
  tonT = setTimeout(() => {
    const fromEn = /^[\x00-\x7f]*$/.test(q), pair = fromEn ? 'en|' + MM[lang] : MM[lang] + '|en';
    mmGet(q, pair).then(t => {
      if (fold(t) === fold(q)) throw 0;
      const row = fromEn ? { w: t, en: q, py: X.han && ZH ? [...t].map(zPy).filter(Boolean).join(' ') : '' } : { w: q, en: t, py: '' };
      const h = '<p class="say"><b>Online translation</b> (machine translation, may be wrong)</p>' + trRow(row) + (fromEn ? (X.han ? [...t].filter(isHan).length > 1 : multi(t)) ? glossHtml(t) : '' : '') + (fromEn ? '<p class="say" id="tback"></p>' : '');
      tonC.set(k, h); show(h);
      if (fromEn) mmGet(t, MM[lang] + '|en').then(b => { // back-translation: raises confidence more than accuracy, so it is labelled as a quick check
        const el = $('#tback'); if (el && TQ.q === q) el.innerHTML = `Back to English: <b>${esc(b)}</b>. Close to what you typed? Then the meaning probably held (a quick check, not proof).`;
        tonC.set(k, $('#tron').innerHTML);
      }).catch(() => {});
    }).catch(() => show('<p class="say">No online translation (no connection, or the service did not answer).</p>'));
  }, 600);
}
const trRow = r => `<div class="tr"><button class="sr" data-say="${esc(r.w)}"><b${X.han ? ' class="han"' : ''}>${esc(r.w)}${r.py ? `<small>${esc(r.py)}</small>` : ''}</b><span>${esc(r.en)}</span><i class="spk" aria-hidden="true">&#128266;</i></button>` +
  `<button class="btn quiet play star" data-star="${esc(JSON.stringify({ w: r.w, en: r.en, py: r.py }))}" aria-label="Save as a card">${isSaved(r.w) ? '\u2605' : '\u2606'}</button>` +
  `<button class="btn quiet play" data-show="${esc(JSON.stringify({ w: r.w, en: r.en, py: r.py }))}">Show</button>` +
  (multi(r.w) ? `<button class="btn quiet play" data-gl="${esc(r.w)}" aria-label="Word by word">Words</button>` : '') + '</div>';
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
  const chars = X.han && !hits.length ? zCharHits(TQ.q).filter(r => !seen.has(r.w)) : []; // rare characters only when nothing better
  const best = hits.filter((r, i) => tScore(r, p) === 0 && !/[?!.,。？！，]/.test(r.w) && hits.findIndex(h => norm(h.w) === norm(r.w)) === i), hanQ = X.han && [...TQ.q].filter(isHan).length > 1;
  box.innerHTML = (hanQ ? `<div class="card best"><p class="say"><b>Word by word</b></p>${glossHtml(TQ.q)}</div>` : best.length ? bestCard(best, p) : '')
    + (hits.length ? hits.slice(0, 60).map(trRow).join('') + (hits.length > 60 ? `<p class="say">${hits.length - 60} more: type a little more.</p>` : '') : '')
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
  const g = e.target.closest('[data-gl]'); if (g) { const row = g.closest('.tr'), nx = row.nextElementSibling;
    if (nx && nx.classList.contains('gl')) nx.remove(); else row.insertAdjacentHTML('afterend', glossHtml(g.dataset.gl)); return; }
  const sh = e.target.closest('[data-show]'); if (sh) return showBig(JSON.parse(sh.dataset.show));
  if (e.target.closest('[data-close]')) return void ($('#show').hidden = true);
  const c = e.target.closest('[data-cat]'); if (c) { TQ.cat = c.dataset.cat === 'mine' ? 'mine' : +c.dataset.cat; TQ.q = ''; return translate(); }
});
