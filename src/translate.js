
// ================= translate mode (works offline: everything is searched on the phone) =================
const gapless = (k, s) => k === 'ja' ? s.replace(/([^\x00-\x7f]) (?=[^\x00-\x7f])/g, '$1') : s; // Japanese as the reader's own language has no spaces
const rdg = (w, py) => X.han ? py : X.rom ? X.rom(w) : ''; // the sound of a line in Latin letters
const TQ = { q: '', cat: 0 };
const hanPy = n => { const D = ['líng', 'yī', 'èr', 'sān', 'sì', 'wǔ', 'liù', 'qī', 'bā', 'jiǔ'], t = Math.floor(n / 10), o = n % 10;
  return [t > 1 ? D[t] : '', t ? 'shí' : '', o ? D[o] : ''].filter(Boolean).join(' '); };
// English courses: English is the word, the learner's language is the meaning; the phrasebook and dictionary tables just swap columns
const tMean = r => X.nat ? gapless(X.nat, r[TCOL[X.nat]]) : r[0], cMean = c => X.nat ? c[CCOL[X.nat]].replace(/\//g, ', ') : c[0], cWord = c => X.nat ? c[0].replace(/ \(.*?\)/g, '') : c[CCOL[lang]];
const HOME = () => X.nat || lang, ME = () => X.nat || 'en', YOU = () => X.nat ? 'en' : lang; // HOME: the language that is not English; ME: what you speak; YOU: what you learn
function tIndex() { // travel phrases first, then every survival line, then every learned word of this language
  const out = [], seen = new Set(), add = (w, en, py, cat) => { const k = w + '|' + en; if (w && en && !seen.has(k)) { seen.add(k); out.push({ w, en, py: py || '', cat }); } };
  TRAVEL.forEach(([cat, rows]) => rows.forEach(r => add(r[TCOL[lang]], tMean(r), rdg(r[TCOL[lang]], r[4]), cat)));
  coreRows().forEach(c => { const ps = c[4].split('/'); cWord(c).split('/').forEach((w, i) => add(w, cMean(c), rdg(w, ps[i] || ''), 'Dictionary')); });
  X.tabs.forEach(t => t[1].forEach(sec => sec[1].forEach(r => add(r[0].replace(/^(Leo|Her):\s*/, ''), r[1], X.rd ? r[2] : '', t[0] + ': ' + sec[0]))));
  Object.values(IT).forEach(it => add(it.w, it.en, it.py, 'Learn'));
  return out;
}
const fold = s => plain(norm(s || ''));
// core dictionary (data/core.tsv, injected by the build as CORE): en|id|vi|zh|pinyin|tl|ceb|ko|ja|es|fr, alternatives split by /
const CCOL = { id: 1, vi: 2, zh: 3, tl: 5, ceb: 6, ko: 7, ja: 8, es: 9, fr: 10 }; ENK.forEach(k => { TCOL[k] = CCOL[k] = 0; });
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
  coreRows().forEach(c => cWord(c).split('/').forEach(w => put(w, cMean(c))));
  Object.values(IT).forEach(it => put(it.w, it.en));
  tIndex().forEach(r => put(r.w, r.en));
  if (X.han && ZH) ZH.w.forEach(r => put(r[0], r[2]));
  RIDX_L = X.han && !ZH ? null : lang; return RIDX = m;
}
const AFX = { // shortcut: strip one common affix to find the root word; real morphology would need a native dictionary
  id: [/^(memper|meng|meny|mem|men|me|ber|ter|di|se|ke)(.+)$/, /^(.+?)(kan|nya|lah|kah|pun|ku|mu|an|i)$/],
  tl: [/^(nag|mag|ma|na|ka|pag|i)(.+)$/, /^(.+?)(han|hin|an|in)$/],
  ceb: [/^(mo|ni|mag|nag|ma|na|ka|gi|i)(.+)$/, /^(.+?)(han|hon|an|on|a)$/],
  ko: [/^(제)(.+)$/, /^(.+?)(이에요|입니다|에서|으로|하고|은|는|이|가|을|를|에|로|도|의)$/],
  ja: [/^(お|ご)(.+)$/, /^(.+?)(ですか|です|から|まで|には|では|は|が|を|に|で|と|も|の|へ|か)$/],
  es: [/^(re)(.+)$/, /^(.+?)(es|as|os|s|a|o)$/],
  fr: [/^(l'|d'|j'|n'|m'|t'|s'|c'|qu')(.+)$/, /^(.+?)(es|e|s|x|nt)$/],
}; ENK.forEach(k => { AFX[k] = [/^(un|re)(.+)$/, /^(.+?)('s|n't|'m|'re|s|es|ed|ing|er|est|ly)$/]; });
function glossOf(text) { // split into the longest known pieces, each with its meaning
  const m = rIndex(), out = [];
  if (X.han) {
    const t = [...text.replace(/[\s，。？！、,.?!…·]/g, '')];
    for (let i = 0; i < t.length;) {
      let n = Math.min(4, t.length - i, Math.max(1, t.length - 1)); // never the whole line as one piece: it would just repeat the sentence
      for (; n > 1 && !m.has(t.slice(i, i + n).join('')); n--);
      const w = t.slice(i, i + n).join(''), z = n === 1 && zInfo(w);
      out.push({ w, py: [...w].map(zPy).join(' '), en: m.get(w) || (z ? short(z[2]) : '') }); i += n;
    }
    return out;
  }
  const t = (lang === 'ja' && !/\s/.test(text.trim()) ? jaCut(text.replace(JA_P, '')) : text.split(/\s+/)).map(x => x.replace(/^[^\p{L}\d]+|[^\p{L}\d'-]+$/gu, '')).filter(Boolean);
  for (let i = 0; i < t.length;) {
    let n = Math.min(4, t.length - i, Math.max(1, t.length - 1));
    for (; n > 1 && !m.has(norm(t.slice(i, i + n).join(' '))); n--);
    const w = t.slice(i, i + n).join(' ');
    let en = m.get(norm(w));
    if (!en && n === 1) for (const re of AFX[lang] || []) { const g = norm(w).match(re); if (g && m.has(g[re === AFX[lang][0] ? 2 : 1])) { en = '~' + m.get(g[re === AFX[lang][0] ? 2 : 1]); break; } }
    out.push({ w, py: rdg(w, ''), en: en || '' }); i += n;
  }
  return out;
}
const glossHtml = text => `<div class="gl">${glossOf(text).map(g => `<span><b${X.han ? ' class="han"' : ''}>${esc(g.w)}</b>${g.py ? `<i>${esc(g.py)}</i>` : ''}<small>${esc(g.en || '?')}</small></span>`).join('')}</div>`;
const multi = w => X.han ? [...w].filter(isHan).length > 2 : /\S\s+\S/.test(w);
function examples(words, max = 3) { // real lines from the phrasebook, Survival and lessons that use the word (Pleco-style)
  const ks = words.map(w => X.rd ? w : ' ' + norm(w) + ' '), own = new Set(words.map(norm)), out = []; // tone marks kept: bàn is not bạn
  for (const r of tIndex()) {
    if (out.length >= max) break;
    if (r.cat === 'Dictionary' || !multi(r.w) || own.has(norm(r.w)) || out.some(o => o.w === r.w)) continue;
    const h = X.rd ? r.w : ' ' + norm(r.w) + ' ';
    if (ks.some(k => h.includes(k))) out.push(r);
  }
  return out;
}
function bestCard(best, p) { // the answer first: picture, the word(s) big, what it means, when to use which, then examples
  const row = coreRows().find(c => tScore({ en: cMean(c), w: X.nat ? cWord(c) : '' }, p) === 0), key = (row || [best[0].en])[0];
  const emo = emoOf(key), note = noteOf(key), ex = examples(best.map(r => r.w));
  return `<div class="card best">${emo ? `<div class="emo" aria-hidden="true">${emo}</div>` : ''}
    <div class="bw">${best.slice(0, 3).map(r => `<button class="sr" data-say="${esc(r.w)}"><b${X.han ? ' class="han"' : ''}>${esc(r.w)}${r.py ? `<small>${esc(r.py)}</small>` : ''}</b><i class="spk" aria-hidden="true">&#128266;</i></button>`).join('')}</div>
    <p class="say">${esc(row ? cMean(row) : key)}</p>${note ? `<p class="note">${esc(note)}</p>` : ''}
    ${ex.length ? `<p class="say"><b>In a sentence</b></p>` + ex.map(r => `<button class="sr ex" data-say="${esc(r.w)}"><b${X.han ? ' class="han"' : ''}>${esc(r.w)}</b><span>${esc(r.en)}</span></button>`).join('') : ''}</div>`;
}
const MM = { id: 'id', vi: 'vi', zh: 'zh-CN', tl: 'tl', ceb: 'ceb', ko: 'ko', ja: 'ja', es: 'es', fr: 'fr' }, tonC = new Map(); let tonT;
const unent = t => t.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
// MyMemory's top answer can come from a wrong human entry in its translation memory (seen: Chinese "translated" into Chinese),
// so check the answer is in the target language and differs from the input, else take the next good match, machine translation first
const SCRIPT = { 'zh-CN': /[一-鿿]/, zh: /[一-鿿]/, ko: /[가-힣]/, ja: /[ぁ-ヿ一-鿿]/ }; // languages with their own letters
const mmOk = (t, q, to) => !!t && fold(t) !== fold(q) && (SCRIPT[to] ? SCRIPT[to].test(t) : to === 'en' ? !/[一-鿿ぁ-ヿ가-힣]/.test(t) : true);
// every web request has a time limit, so a hanging service cannot freeze the chat
const tfetch = (u, ms = 4500, init = {}) => { const c = new AbortController(), t = setTimeout(() => c.abort(), ms);
  return fetch(u, { ...init, signal: c.signal }).then(r => r.ok ? r.json() : r.text().then(t => { let m = ''; try { m = JSON.parse(t).error || ''; } catch (e) {} throw new Error('HTTP ' + r.status + (m ? ' ' + String(m).slice(0, 90) : '')); }))
    .catch(e => { throw new Error(e && e.name === 'AbortError' ? 'timeout' : e && e.message || 'failed'); }).finally(() => clearTimeout(t)); };
const mmGet = (q, pair) => tfetch('https://api.mymemory.translated.net/get?q=' + encodeURIComponent(q) + '&langpair=' + pair).then(d => {
  const to = pair.split('|')[1], top = d && +d.responseStatus === 200 && unent(String(d.responseData.translatedText || '')).trim();
  if (mmOk(top, q, to)) return top;
  const alt = ((d && d.matches) || []).slice().sort((x, y) => (y['created-by'] === 'MT!') - (x['created-by'] === 'MT!'))
    .map(m => unent(String(m.translation || '')).trim()).find(t => mmOk(t, q, to));
  if (alt) return alt; throw 0;
});
// shortcut: Google Translate's free web endpoint (client=gtx, unofficial: Google may change or stop it; blocked in mainland China), MyMemory if it fails
const GT = MM;
const gtGet = (q, sl, tl) => tfetch('https://translate.googleapis.com/translate_a/single?client=gtx&dt=t&dt=rm&sl=' + sl + '&tl=' + tl + '&q=' + encodeURIComponent(q)).then(d => {
  const segs = (d && d[0]) || [], t = segs.filter(x => x && typeof x[0] === 'string').map(x => x[0]).join('').trim(), rm = segs.find(x => x && x[0] == null && (x[2] || x[3]));
  if (!t) throw new Error('empty answer');
  return { t, rmT: rm && rm[2] || '', rmS: rm && rm[3] || '', from: d[2] }; // rmT: romanisation of the translation, rmS: of the input
});
// second Google address (the one Google's own Chrome dictionary uses): no pinyin, answers [["text","detected"]] or ["text"]
const gt2Get = (q, sl, tl) => tfetch('https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=' + sl + '&tl=' + tl + '&q=' + encodeURIComponent(q)).then(d => {
  const a = Array.isArray(d) ? d[0] : null, t = typeof a === 'string' ? a : Array.isArray(a) ? a[0] : '';
  if (!t) throw new Error('empty answer');
  return { t: unent(String(t)).trim(), rmT: '', rmS: '', from: Array.isArray(a) ? a[1] : sl };
});
async function googleGet(q, sl, tl, why) { // Google, Google again after a pause, the second Google address; each answer checked
  const tries = [() => gtGet(q, sl, tl), () => new Promise(r => setTimeout(r, 600)).then(() => gtGet(q, sl, tl)), () => gt2Get(q, sl, tl)];
  for (const f of tries) { try { const r = await f(); if (mmOk(r.t, q, tl)) return r; why.push('wrong language'); } catch (e) { why.push(e.message); } }
  throw new Error('Google: ' + [...new Set(why)].join(', '));
}
const webGet = (q, pair) => { const [sl, tl] = pair.split('|'); return googleGet(q, sl, tl, []).then(r => r.t).catch(() => mmGet(q, pair)); };
function tOnline(q) { // shortcut: free MyMemory API (about 5,000 characters a day), only when nothing offline matches exactly
  clearTimeout(tonT);
  const k = lang + '|' + q, show = h => { if (TQ.q === q && $('#tron')) $('#tron').innerHTML = h; };
  if (tonC.has(k)) return show(tonC.get(k));
  show('<p class="say">Looking it up online\u2026</p>');
  tonT = setTimeout(() => {
    const fromEn = X.nat ? dtGuess(q) !== 'en' : /^[\x00-\x7f]*$/.test(q), me = X.nat ? MM[X.nat] : 'en', you = X.nat ? 'en' : MM[lang], pair = fromEn ? me + '|' + you : you + '|' + me; // fromEn: typed in the language you already speak
    webGet(q, pair).then(t => {
      if (fold(t) === fold(q)) throw 0;
      const row = fromEn ? { w: t, en: q, py: X.han && ZH ? [...t].map(zPy).filter(Boolean).join(' ') : rdg(t, '') } : { w: q, en: t, py: rdg(q, '') };
      const h = '<p class="say"><b>Online translation</b> (machine translation, may be wrong)</p>' + trRow(row) + (fromEn ? '<p class="say" id="tback"></p>' : '');
      tonC.set(k, h); show(h);
      if (fromEn) webGet(t, you + '|' + me).then(b => { // back-translation: raises confidence more than accuracy, so it is labelled as a quick check
        const el = $('#tback'); if (el && TQ.q === q) el.innerHTML = `Back to English: <b>${esc(b)}</b>. Close to what you typed? Then the meaning probably held (a quick check, not proof).`;
        tonC.set(k, $('#tron').innerHTML);
      }).catch(() => {});
    }).catch(() => show('<p class="say">No online translation (no connection, or the service did not answer).</p>'));
  }, 600);
}
const trRow = r => `<div class="tr"><button class="sr" data-say="${esc(r.w)}"><b${X.han ? ' class="han"' : ''}>${esc(r.w)}${r.py ? `<small>${esc(r.py)}</small>` : ''}</b><span>${esc(r.en)}</span><i class="spk" aria-hidden="true">&#128266;</i></button>` + (multi(r.w) ? glossHtml(r.w) : '') +
  `<button class="btn quiet play star" data-star="${esc(JSON.stringify({ w: r.w, en: r.en, py: r.py }))}" aria-label="Save as a card">${isSaved(r.w) ? '\u2605' : '\u2606'}</button>` +
  `<button class="btn quiet play" data-show="${esc(JSON.stringify({ w: r.w, en: r.en, py: r.py }))}">Show</button>` +
  '</div>';
function fillTr() {
  const box = $('#tr'), toks = fold(TQ.q).split(' ').filter(Boolean);
  if (!toks.length && TQ.cat === 'mine') { box.innerHTML = myCardsHtml(); return; }
  if (!toks.length) {
    const [name, rows] = TRAVEL[TQ.cat];
    box.innerHTML = rows.map(r => trRow({ w: r[TCOL[lang]], en: tMean(r), py: rdg(r[TCOL[lang]], r[4]) })).join('');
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
  const w = BIG[lang](n), py = X.han ? hanPyStr(w) : rdg(w, '');
  out.innerHTML = trRow({ w, en: n.toLocaleString('en'), py });
}
// ---- direct translator (from Leo's DIRECT TRANSLATOR project): a two-person chat, one mic button per language ----
// Translation: Claude inside the Claude artifact (capability sample), MyMemory elsewhere (GitHub Pages, offline file).
// Listening: the browser's own speech recognition, set to the button's language (GitHub Pages: Chrome, Safari);
// inside the artifact the frame blocks the mic, so the dictation capability is used (Chromium tabs, desktop app only).
const DT = { sample: null, dict: null, on: false, from: 'en', buf: '', dir: 'auto', stop: null };
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const DTN = { id: 'Bahasa Indonesia (everyday spoken Indonesian)', vi: 'Vietnamese (northern, Hanoi speech)', zh: 'Mandarin Chinese (Simplified characters, as spoken in mainland China)', tl: 'Tagalog (Filipino)', ceb: 'Bisaya (Cebuano, as spoken in Cebu)', ko: 'Korean (polite 해요 style)', ja: 'Japanese (polite です/ます style)', es: 'Spanish (Spain, easy to understand everywhere)', fr: 'French (France)' };
if (window.claude && claude.use) {
  claude.use('sample').then(s => { DT.sample = s; }).catch(() => {});
  claude.use('dictation').then(d => { if (!d) return; DT.dict = d; dtBtns();
    d.onPartial(({ text }) => dtLive((DT.buf + ' ' + text).trim()));
    d.onFinal(({ text }) => { DT.buf = (DT.buf + ' ' + text).trim(); dtLive(DT.buf); });
    d.onState(({ state }) => { DT.on = state === 'listening'; dtBtns();
      if (!DT.on) { const t = DT.buf.trim(); DT.buf = ''; t ? dtSend(t, DT.from) : dtLive(null); } });
  }).catch(() => {});
}
const dtKey = () => 'leolingo-direct-' + lang;
const dtHist = () => { try { return JSON.parse(localStorage.getItem(dtKey())) || []; } catch (e) { return []; } };
const dtSave = h => { try { localStorage.setItem(dtKey(), JSON.stringify(h.slice(-50))); } catch (e) {} };
const ES_LET = /[ñ¿¡áíóú]/i, FR_LET = /[çœàâèêëîïôùû]/i;
const VI_LET = /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;
// typed text: 'en', lang, or '' (let Claude or Google detect it: Indonesian, Tagalog and Bisaya look like English to a simple test)
const dtFrom = s => DT.dir !== 'auto' ? DT.dir : SCRIPT[HOME()] ? (SCRIPT[HOME()].test(s) ? HOME() : 'en') : ({ vi: VI_LET, es: ES_LET, fr: FR_LET }[HOME()] || /$^/).test(s) ? HOME() : '';
const dtLabel = () => DT.dir === 'auto' ? 'Typing: auto' : DT.dir === 'en' ? 'Typing: English' : 'Typing: ' + LANGS[HOME()].short;
const sayEn = t => { if (!hasSynth) return; if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(t); u.lang = X.nat ? LANGS[X.nat].lang : 'en-US'; speechSynthesis.speak(u); }; // the language you already speak
// mic button labels in the speaker's own language: [tap to speak, stop]; need a native check
const TAP = { en: ['Tap to speak', 'Stop'], id: ['Ketuk untuk bicara', 'Berhenti'], vi: ['Chạm để nói', 'Dừng'], zh: ['点击说话', '停止'], tl: ['Pindutin para magsalita', 'Ihinto'], ceb: ['Pinduta aron mosulti', 'Hunong'], ko: ['눌러서 말하기', '그만'], ja: ['タップして話す', '停止'], es: ['Toca para hablar', 'Parar'], fr: ['Touchez pour parler', 'Arrêter'] };
const dtMic = () => !!(DT.dict || SR);
async function dtAsk(src, from) {
  if (DT.sample) {
    const L = DTN[HOME()], task = from === 'en' ? `Translate the new text from English into natural spoken ${L}.` : from ? `Translate the new text from ${L} into natural spoken English.`
      : `If the new text is English, translate it into natural spoken ${L}. Otherwise it is ${L}: translate it into natural spoken English.`;
    const ctx = dtHist().slice(-4).map(h => `${h.from === 'en' ? 'English speaker' : L + ' speaker'}: ${h.src} (= ${h.out})`).join('\n');
    const ask = () => DT.sample.json(`You are a live interpreter in a face-to-face conversation between an English speaker and a ${L} speaker.
${task} It may come from speech recognition: fix obvious recognition slips silently.
Keep the tone and meaning; do not explain or add anything.
Reply as JSON only: {"from": "en" or "${HOME()}" (the language of the new text), "translation": "...", "pinyin": "${X.han ? 'pinyin with tone marks for the Chinese side, whichever side it is' : ''}"}
${ctx ? 'Conversation so far, for context only:\n' + ctx + '\n' : ''}New text:
${src}`, { modelTier: 'quick', cache: false });
    const r = await ask().catch(e => { if (e && (e.code === 'not_granted' || e.code === 'rate_limited')) throw e; return ask(); }); // one retry
    return { from: r.from === 'en' ? 'en' : HOME(), out: String(r.translation || '').trim(), py: X.han ? String(r.pinyin || '') : rdg(r.from === 'en' ? String(r.translation || '') : src, ''), by: 'Claude' };
  }
  const job = dtJob(src, from), r = await job.first;
  return { ...r, best: r.ai ? null : job.best };
}
// offline guess when no service can say which language was typed: mostly known words of this language, or English
const dtGuess = q => { const t = norm(q).split(/\s+/).filter(Boolean), m = rIndex(); return t.length && t.filter(w => m.has(w)).length * 2 >= t.length ? YOU() : ME(); };
// Gemini (or Claude) on the website, through the small worker in worker/ that holds the API key; '' until it is deployed
const WORKER = 'https://cold-frost-42a3.mrleodance.workers.dev/';
async function dtClaude(src, from) {
  const ctx = dtHist().slice(-4).map(h => ({ from: h.from, src: h.src, out: h.out }));
  const r = await tfetch(WORKER, 12000, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ src, from, lang: HOME(), ctx }) }); // text/plain: no CORS pre-check, one round trip less
  const f = r.from === 'en' ? 'en' : HOME();
  if (!mmOk(r.translation, src, f === 'en' ? GT[HOME()] : 'en')) throw new Error('AI: wrong language');
  let py = r.pinyin || '';
  if (X.han && !py) { if (!ZH) await loadZH().catch(() => {}); if (ZH) py = [...(f === 'en' ? r.translation : src)].map(zPy).filter(Boolean).join(' '); }
  return { from: f, out: r.translation, py: X.han ? py : rdg(f === 'en' ? r.translation : src, ''), by: r.by || 'AI' };
}
async function dtGoogle(src, from) { // Google (with retries and its second address); the caller falls back to MyMemory
  const why = []; let f = from, det = null;
  if (!f) { // typed text, language unknown: let Google detect it
    det = await gtGet(src, 'auto', 'en').catch(() => gt2Get(src, 'auto', 'en')).catch(() => null);
    f = det && det.from ? (/^en/.test(det.from) ? 'en' : HOME()) : dtGuess(src);
    if (f === 'en' || !det || !mmOk(det.t, src, 'en')) det = null;
  }
  const to = f === 'en' ? GT[HOME()] : 'en';
  {
    const r = det || await googleGet(src, f === 'en' ? 'en' : GT[HOME()], to, why);
    let py = X.rd ? (f === 'en' ? r.rmT : r.rmS) || rdg(f === 'en' ? r.t : src, '') : '';
    if (X.han && !py) { if (!ZH) await loadZH().catch(() => {}); if (ZH) py = [...(f === 'en' ? r.t : src)].map(zPy).filter(Boolean).join(' '); }
    return { from: f, out: r.t, py, by: 'Google Translate' };
  }
}
async function dtMemory(src, from, why) {
  const f = from || dtGuess(src), out = await mmGet(src, f === 'en' ? 'en|' + MM[HOME()] : MM[HOME()] + '|en');
  if (X.han && !ZH) await loadZH().catch(() => {});
  return { from: f, out, py: X.han && ZH ? [...(f === 'en' ? out : src)].map(zPy).filter(Boolean).join(' ') : rdg(f === 'en' ? out : src, ''), by: 'MyMemory', why };
}
// Speed: phrases the app knows answer at once; otherwise Google and the AI start together, the first answer is shown and read aloud,
// and the AI's version replaces it when it arrives (it knows the conversation). Same sentence twice = the saved answer.
function dtKnown(src, from) {
  const k = norm(src), h = dtHist().slice().reverse().find(h => h.ai && norm(h.src) === k && (!from || h.from === from));
  if (h) return { from: h.from, out: h.out, py: h.py, by: h.by, ai: true };
  if (X.han && [...src].some(isHan) ? [...src].filter(isHan).length < 3 : k.split(' ').length < 2) return null; // single words depend on context
  const L = tIndex().filter(r => r.cat !== 'Dictionary' && r.cat !== 'Learn'), hit = from !== YOU() && L.find(r => norm(r.en) === k);
  if (hit) return { from: ME(), out: hit.w, py: hit.py, by: 'phrasebook', ai: true };
  const back = from !== ME() && L.find(r => norm(r.w) === k);
  return back ? { from: YOU(), out: back.en, py: back.py, by: 'phrasebook', ai: true } : null;
}
const JOBS = new Map();
function dtJob(src, from) { // { first: the quickest good answer, best: the AI's answer or null }
  const key = lang + '|' + from + '|' + norm(src), known = dtKnown(src, from);
  if (known) return { first: Promise.resolve(known), best: Promise.resolve(null) };
  if (JOBS.has(key)) return JOBS.get(key);
  const ai = WORKER ? dtClaude(src, from).then(r => ({ ...r, ai: true })) : Promise.reject(new Error('no worker')), web = dtGoogle(src, from);
  const job = { first: Promise.any([ai, web]).catch(e => dtMemory(src, from, ((e && e.errors) || []).map(x => x.message).join(', '))), best: ai.catch(() => null) };
  job.best.then(b => { if (b) job.first = Promise.resolve(b); }); // started early and the AI is already done: use it straight away
  JOBS.set(key, job); if (JOBS.size > 40) JOBS.delete(JOBS.keys().next().value);
  job.first.catch(() => JOBS.delete(key));
  return job;
}
let warmT = 0;
const dtWarm = () => { if (!WORKER || DT.sample || !navigator.onLine || Date.now() - warmT < 60000) return; warmT = Date.now(); fetch(WORKER).catch(() => {}); }; // open the connection before the first sentence
// a bubble: English speaker on the right, the other person on the left; the translation is big, the original small
function dtBub(h, i) {
  const me = h.from === ME(), han = X.han ? ' class="han"' : '', star = me ? { w: h.out, en: h.src, py: h.py } : { w: h.src, en: h.out, py: h.py };
  return `<div class="bub ${me ? 'me' : 'them'}"><small${me ? '' : han}>${esc(h.src)}</small>${!me && h.py ? `<i>${esc(h.py)}</i>` : ''}
    <b${me ? han : ''}>${esc(h.out)}</b>${me && h.py ? `<i>${esc(h.py)}</i>` : ''}
    <span class="bact"><button class="btn quiet play" data-dtp="${i}" aria-label="Play">&#128266;</button><button class="btn quiet play star" data-star="${esc(JSON.stringify(star))}" aria-label="Save as a card">${isSaved(star.w) ? '★' : '☆'}</button>${h.by && h.by !== 'Claude' && h.by !== 'phrasebook' ? `<em>${esc(h.by)}${h.why ? ` (${esc(h.why)})` : ''}, may be wrong</em>` : ''}</span></div>`;
}
function dtFill(scroll) {
  const box = $('#dth'); if (!box) return;
  const h = dtHist();
  box.innerHTML = h.length ? h.map(dtBub).join('') : `<p class="say">Tap your button and speak. Each person speaks in turn: the translation appears here and is read aloud. Tap ☆ to get a line back in tomorrow's Review.</p>`;
  $('#dtclr').hidden = !h.length;
  if (scroll) dtEnd();
}
const dtEnd = () => { const b = $('#dth'), l = b && b.lastElementChild; if (!l) return;
  if (l.offsetHeight > b.clientHeight) b.scrollTop = l.offsetTop - b.offsetTop; else l.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }; // a long answer starts at its first line
// full screen: the conversation covers the app and, where the browser allows it, the browser's own bars. Close, the back button or Esc end it.
function dtFull(on) {
  const card = $('#dtcard'); if (!card || card.classList.contains('full') === on) return;
  card.classList.toggle('full', on); $('#dtfull').textContent = on ? 'Close' : 'Full screen'; document.body.style.overflow = on ? 'hidden' : '';
  if (on) { history.pushState({ full: 1 }, ''); const f = document.documentElement.requestFullscreen; if (f) f.call(document.documentElement, { navigationUI: 'hide' }).catch(() => {}); }
  else { if (document.fullscreenElement) document.exitFullscreen(); if (history.state && history.state.full) history.back(); }
  dtEnd();
}
addEventListener('popstate', () => dtFull(false));
document.addEventListener('fullscreenchange', () => { if (document.fullscreenElement) return dtEnd(); if (DT.typing) DT.typing = false; else dtFull(false); });
const DTS = [0.85, 1, 1.25, 1.5, 2, 2.5]; // text size of the conversation, kept in P.dts
function dtSize(d) {
  const i = Math.max(0, Math.min(DTS.length - 1, (P.dts ?? 1) + d)); if (d) { P.dts = i; save(); }
  $('#dth').style.setProperty('--dts', DTS[i]); $('#dtsm').disabled = !i; $('#dtbg').disabled = i === DTS.length - 1; dtEnd();
}
function dtLive(t, wait) { // what is being heard (or translated) right now, as a dashed bubble
  let el = $('#dtlive'); if (!$('#dth')) return;
  if (t == null) { if (el) el.remove(); return; }
  if (!el) { el = document.createElement('div'); el.id = 'dtlive'; $('#dth').append(el); }
  el.className = 'bub live ' + (DT.from === ME() ? 'me' : 'them'); el.textContent = t + (wait ? '  …' : ''); dtEnd();
}
function dtBtns() {
  document.querySelectorAll('[data-dtmic]').forEach(b => { b.hidden = !dtMic(); const on = DT.on && DT.from === b.dataset.dtmic;
    b.classList.toggle('on', on); b.lastElementChild.textContent = TAP[b.dataset.dtmic][on ? 1 : 0]; });
  const t = $('#dttip'); if (t) t.hidden = dtMic();
}
function dtListen(from) {
  const msg = $('#dtmsg');
  if (DT.on) { if (DT.stop) DT.stop(); else if (DT.dict) DT.dict.stop().catch(() => {}); return; }
  DT.from = from; msg.textContent = '';
  if (DT.dict) { // start() must run straight from the tap
    DT.buf = ''; DT.dict.start().catch(err => { msg.textContent = err && err.code === 'not_granted' ? 'Microphone refused: type instead.' : 'Microphone not available: type instead.'; });
    return;
  }
  if (!SR) return;
  // Wait up to 10 s for the person to start talking: phones end recognition after about 5 s of silence,
  // so it is restarted until someone speaks or the 10 s are up. Once they talk, it stops 1.8 s after the last word,
  // and the translation already starts after 0.7 s of silence, so the answer is often ready when listening stops.
  const WAIT = 10000, PAUSE = 1800, t0 = Date.now();
  let heard = '', done = '', r = null, quit = false, hush = null, cut = null, early = null; dtWarm();
  const finish = () => { if (quit) return; quit = true; clearTimeout(hush); clearTimeout(cut); clearTimeout(early); try { r.stop(); } catch (e) {}
    DT.on = false; DT.stop = null; dtBtns(); const t = (done + ' ' + heard).trim(); t ? dtSend(t, from) : (dtLive(null), msg.textContent = msg.textContent || 'Nothing heard. Tap and speak again.'); };
  const run = () => {
    r = new SR(); r.lang = from === 'en' ? 'en-US' : LANGS[HOME()].lang; r.interimResults = true; r.continuous = true;
    r.onresult = e => { heard = [...e.results].map(x => x[0].transcript).join(''); dtLive((done + ' ' + heard).trim());
      clearTimeout(cut); clearTimeout(hush); hush = setTimeout(finish, PAUSE);
      clearTimeout(early); early = setTimeout(() => { const t = (done + ' ' + heard).trim(); if (t && !quit && navigator.onLine) dtJob(t, from).first.catch(() => {}); }, 700); };
    r.onerror = e => { if (e.error === 'no-speech' || e.error === 'aborted') return; quit = true; clearTimeout(cut); DT.on = false; DT.stop = null; dtBtns(); dtLive(null);
      msg.textContent = e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'Microphone blocked: allow it in the browser settings, or type instead.'
        : e.error === 'network' ? 'Speech recognition needs internet (in Chrome it uses Google, blocked in China). Type instead.' : 'Microphone stopped. Tap and speak again.'; };
    r.onend = () => { if (quit) return; done = (done + ' ' + heard).trim(); heard = '';
      if (!done && Date.now() - t0 < WAIT - 500) { try { run(); } catch (e) { finish(); } } else finish(); };
    r.start();
  };
  cut = setTimeout(finish, WAIT); // nobody spoke within 10 s
  DT.stop = finish; DT.on = true; dtBtns();
  try { run(); } catch (e) { quit = true; clearTimeout(cut); DT.on = false; DT.stop = null; dtBtns(); }
}
async function dtSend(src, from) {
  const msg = $('#dtmsg');
  if (!DT.sample && !navigator.onLine && !dtKnown(src, from)) { dtLive(null); msg.textContent = 'No connection: the conversation translator needs internet. The search below still works offline.'; return; }
  DT.from = from === YOU() ? YOU() : ME(); dtLive(src, true); msg.textContent = '';
  try {
    const { best, ...r } = await dtAsk(src, from), at = Date.now(), lg = lang; if (!r.out) throw 0;
    const h = dtHist(); h.push({ src, ...r, at }); dtSave(h);
    if (best) best.then(b => { // the AI's version replaces the quick one, without reading it aloud again
      if (!b || lang !== lg) return; const h = dtHist(), x = h.find(y => y.at === at); if (x) { Object.assign(x, b, { why: '' }); dtSave(h); if ($('#dth')) dtFill(); } });
    dtLive(null); dtFill(true);
    r.from === ME() ? say(r.out) : sayEn(r.out);
  } catch (err) {
    dtLive(null); const q = $('#dtq'); if (q && !q.value.trim()) q.value = src; // keep the sentence: tap Send to try again
    msg.textContent = err && err.code === 'rate_limited' ? 'Too many requests, wait a moment.' : err && err.code === 'not_granted' ? 'Claude translation was refused. Allow it to use the translator.'
      : 'Could not translate (no connection, or no service answered). The sentence is back in the box: tap Send to try again.';
  }
}
function dtGo() { const q = $('#dtq'), src = q.value.trim(); if (!src) return; q.value = ''; dtSend(src, dtFrom(src)); }
function dtWire() {
  const q = $('#dtq'), dir = $('#dtdir');
  if (DT.dir !== 'auto' && DT.dir !== 'en') DT.dir = HOME(); // after a language switch
  dir.textContent = dtLabel(); dir.hidden = !!SCRIPT[HOME()]; // Chinese and English are told apart by their letters
  dir.onclick = () => { DT.dir = DT.dir === 'auto' ? 'en' : DT.dir === 'en' ? HOME() : 'auto'; dir.textContent = dtLabel(); };
  $('#dtgo').onclick = dtGo;
  q.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); dtGo(); } };
  document.querySelectorAll('[data-dtmic]').forEach(b => b.onclick = () => dtListen(b.dataset.dtmic));
  $('#dtfull').onclick = () => dtFull(!$('#dtcard').classList.contains('full'));
  $('#dtsm').onclick = () => dtSize(-1); $('#dtbg').onclick = () => dtSize(1);
  q.onfocus = () => { if (document.fullscreenElement) { DT.typing = true; document.exitFullscreen(); } }; // on Android the keyboard can cover the box while the browser bars are hidden
  $('#dtclr').onclick = e => { const b = e.currentTarget; // confirm() is blocked in the Claude artifact, so ask with a second tap
    if (b.dataset.sure) { delete b.dataset.sure; b.textContent = 'Clear'; dtSave([]); dtFill(); } else { b.dataset.sure = 1; b.textContent = 'Tap again to clear'; } };
  $('#dth').onclick = e => { const p = e.target.closest('[data-dtp]'); if (!p) return; const h = dtHist()[+p.dataset.dtp]; if (h) h.from === ME() ? say(h.out) : sayEn(h.out); };
  dtFill(); dtBtns(); dtSize(0);
}
function translate() { // two halves: talk with someone, or look a word up
  view = 'translate'; clearInterval(timer); fb.hidden = true; chrome();
  const dict = P.trv === 'dict';
  app.innerHTML = `<div class="stack">
    <div class="seg" role="group" aria-label="Translate"><button data-trv="talk" class="${dict ? '' : 'on'}">Talk with someone</button><button data-trv="dict" class="${dict ? 'on' : ''}">Look up a word</button></div>
    ${dict ? `<input class="pin wide" id="q" type="search" enterkeyhint="search" placeholder="Search in English or ${esc(X.short)}" aria-label="Search" value="${esc(TQ.q)}" autocomplete="off" autocapitalize="off" spellcheck="false">
    <nav class="tabs" id="cats"><button data-cat="mine" class="${TQ.cat === 'mine' ? 'on' : ''}">&#9733; Saved</button>${TRAVEL.map((c, i) => `<button data-cat="${i}" class="${i === TQ.cat ? 'on' : ''}">${c[0]}</button>`).join('')}</nav>
    <div id="tr"></div>
    <details class="card"><summary><b>Numbers and prices</b></summary>
      <input class="pin" id="n" inputmode="numeric" maxlength="9" placeholder="1 to 999,999" aria-label="Number" autocomplete="off"><div id="nout"></div></details>${zhCard()}`
    : `<div class="card dtcard" id="dtcard">
      <div class="dthead"><button class="btn quiet play" id="dtclr" type="button" hidden>Clear</button><span></span><button class="btn quiet play" id="dtsm" type="button" aria-label="Smaller text">A−</button><button class="btn quiet play" id="dtbg" type="button" aria-label="Larger text">A+</button><button class="btn primary play" id="dtfull" type="button">Full screen</button></div>
      <div id="dth"></div>
      <div class="dtbar">
        <div class="dtmics"><button class="mic them" data-dtmic="${YOU()}" type="button" hidden${X.rd ? ` lang="${lang}"` : ''}><span>&#127908;</span><span></span></button><span class="mlab"><b>${esc(X.short)}</b> left, <b>${X.nat ? LANGS[X.nat].short : 'English'}</b> right</span><button class="mic me" data-dtmic="${ME()}" type="button" hidden><span>&#127908;</span><span></span></button></div>
        <p class="say" id="dttip" hidden>No microphone here: type, or use the keyboard mic. The website copy of Leolingo has the mic buttons.</p>
        <div class="row dtrow"><textarea id="dtq" rows="1" placeholder="Or type here" aria-label="Sentence to translate"></textarea><button class="btn primary" id="dtgo" type="button">Send</button></div>
        <div class="row"><button class="btn quiet play" id="dtdir" type="button"></button><p class="say" id="dtmsg" aria-live="polite"></p></div>
      </div></div>`}</div>`;
  if (!dict) { dtWire(); dtWarm(); return; }
  $('#q').oninput = e => { TQ.q = e.target.value; fillTr(); };
  $('#n').oninput = fillNum;
  if (X.han) { zPad(); $('#zt').oninput = () => loadZH().then(zReader); }
  fillTr();
}
document.addEventListener('click', e => { const b = e.target.closest('[data-trv]'); if (b) { P.trv = b.dataset.trv; save(); translate(); } });
document.addEventListener('click', e => {
  const g = e.target.closest('[data-gl]'); if (g) { const row = g.closest('.tr'), nx = row.nextElementSibling;
    if (nx && nx.classList.contains('gl')) nx.remove(); else row.insertAdjacentHTML('afterend', glossHtml(g.dataset.gl)); return; }
  const sh = e.target.closest('[data-show]'); if (sh) return showBig(JSON.parse(sh.dataset.show));
  if (e.target.closest('[data-close]')) return void ($('#show').hidden = true);
  const c = e.target.closest('[data-cat]'); if (c) { TQ.cat = c.dataset.cat === 'mine' ? 'mine' : +c.dataset.cat; TQ.q = ''; return translate(); }
});

// ================= Sleep songs: learn a small set awake with a lullaby, then quiet cues while falling asleep =================
// Design from the research notes (Dec 2026): learn awake right before sleep (Mazza 2016); words sung after being said clearly
// and glossed help verbatim recall (Ludke 2014); slow calm music 52 to 85 bpm for 25 to 60 min helps sleep (Cochrane 2022);
// catchy music near sleep hurts it (Scullin 2021), so the music fades out; sleep cues work only for words learnt that evening,
// target word alone, quiet, several seconds apart, nothing played right after (Schreiner 2015, Hu 2020, Goldi 2019).
const SLEEP_WHO = ['I, me', 'you', 'he, she', 'we', 'they'];
const SLEEP_LADDER = [
  'want', 'like', 'go', 'come', 'eat', 'drink', 'sleep', 'see',
  'good', 'beautiful', 'happy', 'tired', 'hungry', 'thirsty', 'hot', 'cold',
  'say', 'have, has', 'know (someone)', 'understand', 'learn, study', 'speak, talk', 'buy', 'wait',
  'expensive', 'cheap', 'far', 'very', 'new', 'yes', 'not', 'thank you',
  'give', 'meet', 'help (verb)', 'work (verb)', 'what', 'where', 'today', 'tomorrow',
  'water', 'coffee', 'tea', 'food', 'name', 'friend', 'family', 'now'];
const SLEEP_COL = CCOL;
function sleepWord(key) {
  const r = coreRows().find(x => x[0] === key); if (!r) return null;
  if (X.nat) return { k: key, w: cWord(r).replace(/^I, me$/, 'I'), py: '', en: cMean(r).split(', ')[0] };
  return { k: key, w: r[SLEEP_COL[lang]].split('/')[0].trim(), py: rdg(r[SLEEP_COL[lang]].split('/')[0].trim(), (r[4] || '').split('/')[0].trim()), en: key.replace(/ \(.*\)/, '') };
}
// sung pitch for a word: tonal languages follow the first syllable's tone so the melody never fights it; others follow the tune
const TONE_P = { zh: [[/[āēīōūǖ]/, 1.25], [/[áéíóúǘ]/, 1.05], [/[ǎěǐǒǔǚ]/, 0.85], [/[àèìòùǜ]/, 1.15]],
  vi: [[/[áắấéếíóốớúứý]/i, 1.2], [/[àằầèềìòồờùừỳ]/i, 0.9], [/[ảẳẩẻểỉỏổởủửỷ]/i, 0.95], [/[ãẵẫẽễĩõỗỡũữỹ]/i, 1.05], [/[ạặậẹệịọộợụựỵ]/i, 0.85]] };
const TUNE = [1.15, 1.05, 0.95, 1.0, 0.9, 1.05, 0.95, 0.88];
function singPitch(x, i) {
  const rules = TONE_P[lang]; if (!rules) return TUNE[i % TUNE.length];
  const first = (lang === 'zh' ? x.py : x.w).split(/\s+/)[0] || '';
  for (const [re, p] of rules) if (re.test(first)) return p;
  return lang === 'vi' ? 1.1 : 1.0;
}
// ---- music made in code, no files, works offline. Each mode has its own tempo and sound ----
// bed: slow music box (66 bpm). hike: walking pace (100 bpm) with a soft step. jog: running cadence (160 bpm) with a beat.
const MUS = { c: null, out: null, t: 0, beat: 0, bpm: 66, lvl: 0.5, run: false, mode: 'bed' };
const M_TUNE = [74, 71, 69, 66, 69, 66, 64, 62, 71, 69, 66, 64, 66, 64, 62, 0]; // D major pentatonic, gently falling
const M_UP = [62, 66, 69, 71, 74, 71, 69, 66, 64, 66, 69, 74, 71, 69, 66, 0]; // same notes, rising and falling, for walking
const M_PAD = [[50, 57, 62], [47, 54, 59], [43, 50, 55], [45, 52, 57]];
const MUS_SET = { bed: { bpm: 66, lvl: 0.5 }, hike: { bpm: 100, lvl: 0.12 }, jog: { bpm: 160, lvl: 0.12 } };
const hz = m => 440 * 2 ** ((m - 69) / 12);
function musCtx() { try { MUS.c = MUS.c || new (window.AudioContext || window.webkitAudioContext)(); MUS.c.resume && MUS.c.resume(); return MUS.c; } catch (e) { return null; } }
function musStart(mode = 'bed', silent) {
  const c = musCtx(); if (!c) return; MUS.mode = mode; Object.assign(MUS, MUS_SET[mode]);
  const out = c.createGain(); out.gain.value = 0; out.gain.linearRampToValueAtTime(silent ? 0.0001 : MUS.lvl, c.currentTime + 4);
  if (silent) MUS.lvl = 0.0001; // no music, but the page still plays sound so the phone keeps the lesson running
  const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = mode === 'bed' ? 1800 : 2600;
  const dl = c.createDelay(1), fbk = c.createGain(); dl.delayTime.value = 0.38; fbk.gain.value = mode === 'bed' ? 0.35 : 0.2;
  lp.connect(out); lp.connect(dl); dl.connect(fbk); fbk.connect(dl); dl.connect(out); out.connect(c.destination);
  MUS.out = out; MUS.bus = lp; MUS.t = c.currentTime + 0.2; MUS.beat = 0; MUS.run = true;
  clearInterval(MUS.iv); MUS.iv = setInterval(musTick, 200);
}
function musNote(m, t, dur, g, type) {
  const c = MUS.c, o = c.createOscillator(), v = c.createGain();
  o.type = type; o.frequency.value = hz(m); v.gain.setValueAtTime(0, t);
  v.gain.linearRampToValueAtTime(g, t + (type === 'sine' && dur > 3 ? 1.5 : 0.01)); v.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(v); v.connect(MUS.bus); o.start(t); o.stop(t + dur + 0.1);
}
function musKick(t, g) { // a soft low thump: a sine that drops in pitch
  const c = MUS.c, o = c.createOscillator(), v = c.createGain();
  o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.15);
  v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
  o.connect(v); v.connect(MUS.bus); o.start(t); o.stop(t + 0.3);
}
function musTick() {
  if (!MUS.run || !MUS.c) return;
  const c = MUS.c, sec = 60 / MUS.bpm, md = MUS.mode;
  while (MUS.t < c.currentTime + 1) {
    const b = MUS.beat;
    if (md === 'bed') {
      const m = M_TUNE[b % 16]; if (m) { musNote(m, MUS.t, 2.6, 0.12, 'sine'); musNote(m + 12, MUS.t, 1.2, 0.025, 'triangle'); }
      if (b % 4 === 0) M_PAD[(b / 4) % 4].forEach(n => musNote(n, MUS.t, sec * 4 + 1, 0.035, 'sine'));
    } else if (md === 'hike') {
      musKick(MUS.t, b % 2 ? 0.08 : 0.16); // footsteps
      if (b % 2 === 0) { const m = M_UP[(b / 2) % 16]; if (m) musNote(m, MUS.t, 1.4, 0.09, 'triangle'); }
      if (b % 8 === 0) M_PAD[(b / 8) % 4].forEach(n => musNote(n, MUS.t, sec * 8 + 0.5, 0.03, 'sine'));
    } else {
      musKick(MUS.t, 0.22);
      if (b % 4 === 0) { const m = M_UP[(b / 4) % 16]; if (m) musNote(m, MUS.t, 0.8, 0.08, 'square'); }
      if (b % 16 === 0) M_PAD[(b / 16) % 4].forEach(n => musNote(n - 12, MUS.t, sec * 16, 0.04, 'sine'));
    }
    MUS.t += sec; MUS.beat++;
  }
}
function musDuck(on) { if (SL.bg) try { SL.bg.volume = on ? SL.bgv * 0.35 : SL.bgv; } catch (e) {} if (MUS.out && MUS.run) MUS.out.gain.setTargetAtTime(on ? MUS.lvl * 0.3 : MUS.lvl, MUS.c.currentTime, 0.2); }
function musPing() { // a short soft bell that means "your turn: say it out loud"
  const c = MUS.c; if (!c || !MUS.out) return; const t = c.currentTime, o = c.createOscillator(), v = c.createGain();
  o.type = 'sine'; o.frequency.value = hz(86); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(0.12, t + 0.01); v.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
  o.connect(v); v.connect(c.destination); o.start(t); o.stop(t + 0.6);
}
function musFade(sec) { // slower and quieter, then silence
  if (!MUS.out) return; const c = MUS.c; MUS.out.gain.cancelScheduledValues(c.currentTime);
  MUS.out.gain.setValueAtTime(MUS.out.gain.value, c.currentTime); MUS.out.gain.linearRampToValueAtTime(0.0001, c.currentTime + sec);
  const b0 = MUS.bpm, t0 = Date.now(); MUS.slow = setInterval(() => { MUS.bpm = Math.max(48, b0 - 18 * (Date.now() - t0) / (sec * 1000)); }, 1000);
  setTimeout(musStop, sec * 1000 + 500);
}
function musStop() { MUS.run = false; clearInterval(MUS.iv); clearInterval(MUS.slow); if (MUS.out) try { MUS.out.disconnect(); } catch (e) {} MUS.out = null; }

// ---- background track. A page playing a real audio file keeps running when the screen is off or another app is open
// (Chrome only slows pages that have been silent for 30 s, and a silent track does not count). So hike and jog render
// their music into a ~20 s WAV loop and play it in an <audio> element, quiet if Music is off, with lock-screen controls.
function wavBlob(buf) {
  const d = buf.getChannelData(0), n = d.length, b = new ArrayBuffer(44 + n * 2), v = new DataView(b), sr = buf.sampleRate;
  const w = (o, str) => [...str].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  w(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, d[i])) * 32767, true);
  return new Blob([b], { type: 'audio/wav' });
}
async function bgLoop(md) {
  const bpm = MUS_SET[md].bpm, beats = md === 'jog' ? 64 : 32, sec = 60 / bpm, sr = 22050, len = beats * sec;
  const c = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, Math.ceil(sr * len), sr);
  const bus = c.createGain(); bus.gain.value = 1.6; bus.connect(c.destination);
  const note = (m, t, dur, g, type) => { const o = c.createOscillator(), v = c.createGain(); o.type = type; o.frequency.value = hz(m);
    v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + (dur > 3 ? 1 : 0.01)); v.gain.exponentialRampToValueAtTime(0.0001, Math.min(len, t + dur));
    o.connect(v); v.connect(bus); o.start(t); o.stop(Math.min(len, t + dur + 0.05)); };
  const kick = (t, g) => { const o = c.createOscillator(), v = c.createGain(); o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.15);
    v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(0.0001, t + 0.25); o.connect(v); v.connect(bus); o.start(t); o.stop(t + 0.3); };
  for (let b = 0; b < beats; b++) { const t = b * sec;
    if (md === 'hike') { kick(t, b % 2 ? 0.08 : 0.16); if (b % 2 === 0) { const m = M_UP[(b / 2) % 16]; if (m) note(m, t, 1.4, 0.09, 'triangle'); }
      if (b % 8 === 0) M_PAD[(b / 8) % 4].forEach(n => note(n, t, sec * 8, 0.03, 'sine')); }
    else { kick(t, 0.22); if (b % 4 === 0) { const m = M_UP[(b / 4) % 16]; if (m) note(m, t, 0.8, 0.08, 'square'); }
      if (b % 16 === 0) M_PAD[(b / 16) % 4].forEach(n => note(n - 12, t, sec * 16, 0.04, 'sine')); } }
  return URL.createObjectURL(wavBlob(await c.startRendering()));
}
async function bgStart(md) {
  const a = SL.bg = new Audio(); a.loop = true; SL.bgv = amusOn(md) ? 0.45 : 0.12; a.volume = SL.bgv;
  try { a.src = await bgLoop(md); if (SL.bg !== a) return; // left meanwhile
    a.onpause = () => a.paused && !SL.syn && slPause(true); a.onplay = () => !a.paused && slPause(false); // a phone call or another player pauses the whole lesson, like any music app; the check skips late signals after quick taps
    if (!SL.paused) await a.play(); } catch (e) {}
}
// ---- one switch for pause and play: the button, the lock screen, headphones and phone calls. Voice, music, waiting times and the clock stop together ----
const SLT = new Set();
function slTimer(ms, fn) { // a setTimeout that stands still while the lesson is paused
  const x = { left: ms, t: 0, fn, go() { x.at = Date.now(); x.t = setTimeout(() => { SLT.delete(x); fn(); }, x.left); },
    hold() { if (x.t) { clearTimeout(x.t); x.t = 0; x.left = Math.max(0, x.left - (Date.now() - x.at)); } }, end() { clearTimeout(x.t); SLT.delete(x); } };
  SLT.add(x); if (!SL.paused) x.go(); return x;
}
const sleepWait = ms => SL.on ? new Promise(r => slTimer(ms, r)) : Promise.resolve(); // after leaving nothing waits any more
const pauseGate = () => SL.paused ? sleepWait(0) : Promise.resolve();
const slClock = () => (SL.paused ? SL.pausedAt : Date.now()) - (SL.held || 0); // time without the pauses
function slPause(on) {
  if (!SL.on || !!SL.paused === on) return;
  if (on) SL.pausedAt = Date.now(); else SL.held += Date.now() - SL.pausedAt;
  SL.paused = on; SLT.forEach(x => on ? x.hold() : x.go());
  if (SL.talk) on ? SL.au.pause() : SL.au.play().catch(() => {}); // Google voice: goes on where it stopped
  if (on && SL.syn) { SL.cut = true; speechSynthesis.cancel(); } // phone voice cannot be paused on Android: the line starts again
  if (SL.bg) on ? SL.bg.pause() : SL.bg.play().catch(() => {});
  if (MUS.c) (on ? MUS.c.suspend() : MUS.c.resume()).catch(() => {});
  slBtn();
}
const slIcon = play => `<svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor" aria-hidden="true"><path d="${play ? 'M7 4v16l13-8z' : 'M6 4h4v16H6zM14 4h4v16h-4z'}"/></svg>${play ? 'Play' : 'Pause'}`;
function slBtn() {
  const b = $('#slpause'); if (b) { b.innerHTML = slIcon(SL.paused); b.closest('.sleepscr').classList.toggle('paused', SL.paused); }
  if ('mediaSession' in navigator) navigator.mediaSession.playbackState = SL.paused ? 'paused' : 'playing';
}
function slMedia(md) { // title and buttons on the lock screen, for headphones and speakers
  if ('mediaSession' in navigator) try {
    navigator.mediaSession.metadata = new MediaMetadata({ title: 'Leolingo ' + AMODE[md].name.replace(/^\S+ /, ''), artist: X.name + ' audio lesson' });
    navigator.mediaSession.setActionHandler('pause', () => slPause(true)); navigator.mediaSession.setActionHandler('play', () => slPause(false));
  } catch (e) {}
}
function bgStop() { if (SL.bg) { try { SL.bg.onpause = SL.bg.onplay = null; SL.bg.pause(); URL.revokeObjectURL(SL.bg.src); } catch (e) {} SL.bg = null; } }

// ================= Audio lessons: learning first. Bedtime, hike or jog =================
// Every word: said slowly, a bell, you say it out loud; said at normal speed, bell, you say it again; then the meaning.
// Copying a voice out loud right after it (shadowing) is what trains the accent. Words come back 2 words later, then
// again at the end of the block, then in later blocks (spacing). Bedtime adds the sung version and ends with sleep.
const AMODE = {
  hike: { name: '🥾 Hike', slow: 0.68, norm: 0.85, gap: 1.0, newMax: 14, sing: false, sub: 'Listen, then say it out loud after each bell. Words come back again and again until they stick.' },
  jog: { name: '🏃 Jog', slow: 0.68, norm: 0.85, gap: 0.85, newMax: 4, sing: false, sub: 'Running beat. Mostly words you have met, few new ones.' },
  bed: { name: '🌙 Bedtime', slow: 0.55, norm: 0.75, gap: 1.1, sing: true, sub: 'Learn first, whispering the words. Then the music fades and you sleep.' } };
const SL = { on: false, lock: null };
// difficulty 1 (easy) to 5 (hard), changeable while it plays: pause length, speed, new words per 30 min, gaps between recalls
const LVL = [null, { p: 1.6, r: 0.9, n: 0.5, i: 0.7, rec: 3 }, { p: 1.3, r: 0.95, n: 0.75, i: 0.85, rec: 2 }, { p: 1, r: 1, n: 1, i: 1, rec: 2 },
  { p: 0.75, r: 1.08, n: 1.3, i: 1.2, rec: 1 }, { p: 0.55, r: 1.15, n: 1.6, i: 1.4, rec: 0 }];
const LV = () => LVL[Math.min(5, Math.max(1, P.alvl || 3))];
function lvlSet(d) { P.alvl = Math.min(5, Math.max(1, (P.alvl || 3) + d)); save(); const e = $('#sllvl'); if (e) { e.textContent = 'Level ' + P.alvl + '/5'; $('#sleasy').disabled = P.alvl === 1; $('#slhard').disabled = P.alvl === 5; } }
const amusOn = md => P['amus_' + md] == null ? md === 'bed' : P['amus_' + md]; // hike/jog: voice only unless music is ticked
function sleepMode() {
  view = 'sleep'; document.body.classList.add('focus'); fb.hidden = true;
  const st = S.sleep || { pos: 0, last: [], spos: 0, nights: 0 }, md = AMODE[P.amode] ? P.amode : 'hike', M = AMODE[md];
  const mins = md === 'bed' ? [30, 45, 60] : [30, 60, 120, 0], m = mins.includes(P['amin_' + md]) ? P['amin_' + md] : mins[1];
  app.innerHTML = `<div class="top"><button class="btn quiet" data-act="home">Leave</button></div>
  <div class="stack"><h1>🎧 Audio lessons</h1>
    <div class="row seg" id="amode">${Object.keys(AMODE).map(k => `<button class="btn ${k === md ? 'primary' : 'quiet'}" data-k="${k}">${AMODE[k].name}</button>`).join('')}</div>
    <p>${M.sub}</p>
    <div class="row seg" id="slmin">${mins.map(x => `<button class="btn ${x === m ? 'primary' : 'quiet'}" data-m="${x}">${x ? x + ' min' : 'No limit'}</button>`).join('')}</div>
    <label class="row"><input type="checkbox" id="amus" ${amusOn(md) ? 'checked' : ''}> Music (quiet, under the voice)</label>
    ${md === 'bed' ? `${st.cued ? `<div class="card" id="slwake"><p>Did the soft words wake you last night?</p><div class="row"><button class="btn" data-w="1">Yes, a bit</button><button class="btn" data-w="0">No</button></div></div>` : ''}
    <label class="row"><input type="checkbox" id="slcue" ${P.cues === false ? '' : 'checked'}> Soft cues while I sleep (cue volume ${Math.round((P.cueVol || 0.35) * 100)}%)</label>` : ''}
    <div class="row"><button class="btn primary" id="slgo">Start</button></div>
    <p class="say">${md === 'bed' ? 'Volume low, phone plugged in.' : 'Lock the phone or open another app: it keeps playing.'} Too easy or too hard? Change the level while it plays.</p></div>`;
  $('#amode').onclick = e => { const b = e.target.closest('[data-k]'); if (b) { P.amode = b.dataset.k; save(); sleepMode(); } };
  $('#slmin').onclick = e => { const b = e.target.closest('[data-m]'); if (b) { P['amin_' + md] = +b.dataset.m; save(); sleepMode(); } };
  $('#amus').onchange = e => { P['amus_' + md] = e.target.checked; save(); };
  if ($('#slcue')) $('#slcue').onchange = e => { P.cues = e.target.checked; save(); };
  if ($('#slwake')) $('#slwake').onclick = e => { const b = e.target.closest('[data-w]'); if (!b) return; // people woken by cues remembered those words worse, so turn them down
    if (b.dataset.w === '1') P.cueVol = Math.max(0.1, (P.cueVol || 0.35) * 0.7); delete st.cued; S.sleep = st; save(); sleepMode(); };
  $('#slgo').onclick = () => { SL.au = new Audio(); SL.au.play().catch(() => {}); if (md === 'bed') musStart(md, !amusOn(md)); else { musCtx(); bgStart(md); } sleepRun(st, m, md); }; // audio must start from the tap
}
// Voice: on hike/jog (and whenever the phone voice fails) Google Translate's free voice plays as normal audio,
// which needs no voice installed on the phone and keeps playing better than the phone voice. Phone voice is the backup.
const GT_TL = { ...GT, ceb: 'tl' }; ENK.forEach(k => { GT_TL[k] = 'en'; }); // Google has no Cebuano voice
const GT_ME = () => X.nat ? GT_TL[X.nat] : 'en';
const TTS_CACHE = 'leolingo-voice';
const ttsUrl = (tl, t) => { const q = encodeURIComponent(t.slice(0, 100)); return SL.viaWorker !== false && typeof WORKER === 'string' && WORKER ? WORKER + '?tts=1&tl=' + tl + '&q=' + q : 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=' + tl + '&q=' + q; };
const ttsKey = (tl, t) => 'https://leolingo.voice/' + tl + '/' + encodeURIComponent(t.slice(0, 100)); // same key whichever server answered
async function ttsClip(tl, t) { // blob URL from the phone's cache, else download through the worker and keep it
  try { const c = await caches.open(TTS_CACHE), k = ttsKey(tl, t); let r = await c.match(k); const hit = !!r;
    if (!r && WORKER && SL.viaWorker !== false && navigator.onLine !== false) { const f = await fetch(ttsUrl(tl, t)); if (f.ok && /audio/.test(f.headers.get('Content-Type') || '')) { await c.put(k, f.clone()); r = f; } }
    if (r) { if (hit) SL.cached = (SL.cached || 0) + 1; return URL.createObjectURL(await r.blob()); } } catch (e) {}
  return null;
}
function ttsPrefetch(list) { // download the next clips in the background (2 at a time) while signal is good
  if (!('caches' in window) || navigator.onLine === false || !WORKER) return; const tl = GT_TL[lang] || 'en', q = [];
  list.forEach(x => { if (x && x.w) q.push([tl, noGap(x.w)]); if (x && x.en) q.push([GT_ME(), x.en]); });
  const run = async () => { while (q.length && SL.on) { const [a, b] = q.shift(); try { const c = await caches.open(TTS_CACHE), k = ttsKey(a, b); if (!(await c.match(k))) { const f = await fetch(ttsUrl(a, b)); if (f.ok) await c.put(k, f); } } catch (e) {} } };
  run(); run();
}
function gtSay(t, en, o) {
  if (!en) t = noGap(t);
  return new Promise(res => {
    const a = SL.au || (SL.au = new Audio()); let done = false;
    const t1 = slClock(); const fin = ok => { if (done) return; done = true; SL.talk = false; SL.dur = slClock() - t1; cap.end(); a.onended = a.onerror = null; musDuck(false); res(ok); };
    a.onended = () => fin(true); a.onerror = () => { if (SL.viaWorker !== false && WORKER) SL.wFail = (SL.wFail || 0) + 1; if (SL.wFail >= 2) SL.viaWorker = false; fin(false); };
    const tl = en ? GT_ME() : GT_TL[lang] || 'en';
    // the Cloudflare worker fetches Google's voice for us; each clip is kept on the phone so it plays again with no signal
    const cap = slTimer(12000, () => fin(false));
    const own = !en && person(t); // a word we have from a real speaker
    (async () => { const b = !own && 'caches' in window ? await ttsClip(tl, t) : null; await pauseGate(); if (done) return;
      if (SL.blob) URL.revokeObjectURL(SL.blob); SL.blob = b; a.src = own || b || ttsUrl(tl, t);
      a.playbackRate = Math.max(0.5, Math.min(1.2, (o.rate || 0.8) / 0.85)); a.preservesPitch = true; a.volume = o.vol == null ? 1 : o.vol;
      musDuck(true); SL.talk = true; a.play().catch(e => { if (e.name !== 'AbortError') fin(false); }); })(); // AbortError: paused before the first sound
  });
}
function synthSay(t, en, o) { // phone voice; resolves false when it fails or ends at once (no voice for this language)
  if (!en) t = noGap(t);
  return new Promise(res => {
    if (!hasSynth) return res(false);
    const u = new SpeechSynthesisUtterance(t); SL.u = u; SL.syn = true; const t1 = slClock(); // keep a reference: Chrome drops unreferenced utterances
    if (en) { const N = LANGS[X.nat], v = speechSynthesis.getVoices().find(v => (N ? N.voice : /^en[-_](US|GB)/i).test(v.lang)); if (v) u.voice = v; u.lang = N ? N.lang : 'en-US'; }
    else { if (voices.length) u.voice = voices[0]; u.lang = voices.length ? voices[0].lang : X.lang; }
    u.rate = o.rate || 0.7; u.pitch = o.pitch || 1; u.volume = o.vol == null ? 1 : o.vol;
    musDuck(true);
    const fin = ok => { cap.end(); SL.syn = false; SL.dur = slClock() - t1; musDuck(false); res(ok && SL.dur > 250); };
    const cap = slTimer(2500 + t.length * (en ? 120 : X.lang.length && /^(es|fr)$/.test(lang) ? 180 : 450) / (o.rate || 0.7), () => fin(true)); u.onend = () => fin(true); u.onerror = () => fin(false);
    speechSynthesis.cancel(); speechSynthesis.speak(u); // cancel first: Android sometimes gets stuck with a queued line
  });
}
async function sleepSay(t, en, o = {}) { // one line, resolved when spoken; a phone-voice line cut by a pause is said again
  do { await pauseGate(); if (!SL.on) return; SL.cut = false; await sleepLine(t, en, o); } while (SL.cut);
}
async function sleepLine(t, en, o) {
  if (!en && person(t) && !o.pitch) { if (await gtSay(t, en, o)) { SL.n = (SL.n || 0) + 1; return voiceTag('native speaker'); } if (!SL.on || SL.cut) return; }
  const useGt = !SL.gtBad && (SL.md !== 'bed' || SL.synthBad) && !o.pitch;
  if (useGt) { if (await gtSay(t, en, o)) { SL.n = (SL.n || 0) + 1; return voiceTag('Google voice'); } if (!SL.on) return; SL.gtFail = (SL.gtFail || 0) + 1; if (SL.gtFail >= 3) SL.gtBad = true; }
  if (await synthSay(t, en, o)) { SL.n = (SL.n || 0) + 1; return voiceTag('phone voice'); }
  if (SL.cut || !SL.on) return;
  if (!en && !SL.gtBad && !useGt) { SL.synthBad = true; if (await gtSay(t, en, o)) { SL.n = (SL.n || 0) + 1; return voiceTag('Google voice'); } }
  voiceTag('⚠ no voice played');
}
function voiceTag(v) { const e = $('#slvoice'); if (e) e.textContent = v + ' · ' + (SL.n || 0) + ' lines spoken' + (SL.cached ? ' · ' + SL.cached + ' saved on the phone' : '') + (v === 'phone voice' && SL.md !== 'bed' ? ' · ⚠ the phone voice stops when the screen is off' : v === 'Google voice' || v === 'native speaker' ? ' · keeps playing with the screen off' : ''); }
async function sleepRun(st, minutes, md = 'bed') {
  planMark('t');
  const M = AMODE[md]; SL.paused = SL.talk = SL.syn = SL.cut = false; SL.held = 0; SL.on = true; SL.md = md; SL.n = 0; SL.cached = 0; SL.wFail = 0; SL.viaWorker = undefined; SL.gtFail = 0; SL.gtBad = false; SL.synthBad = false; const t0 = slClock(), end = minutes ? t0 + minutes * 60000 : Infinity;
  const learnEnd = md === 'bed' ? t0 + minutes * 60000 * 0.6 : end; // bedtime: learning gets the first 60%, then sleep
  try { SL.lock = await navigator.wakeLock.request('screen'); } catch (e) {}
  const relock = async () => { if (SL.on && document.visibilityState === 'visible') try { SL.lock = await navigator.wakeLock.request('screen'); } catch (e) {} };
  document.addEventListener('visibilitychange', relock);
  const who = SLEEP_WHO.map(sleepWord).filter(Boolean);
  const seq = SLEEP_LADDER.map(sleepWord).filter(Boolean);
  learned().forEach(id => { const it = IT[id]; if (it && !seq.some(x => x.w === it.w)) seq.push({ k: id, w: it.w, py: it.py || '', en: it.en }); });
  const review = (st.last || []).map(k => seq.find(x => x.k === k) || sleepWord(k)).filter(Boolean);
  const pool = doneLessons().length ? doneLessons() : [0, 1];
  const sents = pool.flatMap(li => lessonSents(li)).filter(s => s.tiles.length <= 6).map(s => ({ w: s.hz, py: s.py, en: s.en, tiles: s.tiles }));
  app.innerHTML = `<div class="sleepscr"><p class="slph" id="slph"></p><div class="slw${X.han ? ' han' : ''}" id="slw"></div><p class="slen" id="slen"></p><p class="slturn" id="slturn"></p><p class="slph" id="slvoice"></p>
    ${md !== 'bed' ? `<div class="row sllv"><button class="btn quiet" id="slmiss">👎 Missed it</button><button class="btn quiet" id="slknew">👍 Knew it</button></div><p class="slph" id="slfbmsg"></p>` : ''}
    <div class="row sllv"><button class="btn quiet" id="sleasy">➖ Easier</button><b id="sllvl">Level ${P.alvl || 3}/5</b><button class="btn quiet" id="slhard">Harder ➕</button></div>
    <button class="btn quiet slleave" id="slleave">← Leave</button><div class="slbtns"><button class="btn quiet" id="slpause"></button></div></div>`;
  const show = (ph, x, hideEn) => { if (view !== 'sleep') return; $('#slph').textContent = ph; $('#slw').innerHTML = x ? esc(x.w) + (x.py ? `<small class="slpy">${esc(x.py)}</small>` : '') : ''; $('#slen').textContent = x && !hideEn ? x.en : ''; $('#slturn').textContent = ''; };
  const stop = () => { SL.on = SL.paused = false; if (hasSynth) speechSynthesis.cancel(); musStop(); bgStop(); if (SL.au) try { SL.au.pause(); } catch (e) {} document.removeEventListener('visibilitychange', relock); if (SL.lock) SL.lock.release().catch(() => {}); SL.lock = null;
    if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'none'; [...SLT].forEach(x => { x.end(); x.fn(); }); }; // end every wait now, so an old lesson can never talk over a new one
  const quit = () => { stop(); Q = null; render(); };
  if ($('#slmiss')) { $('#slmiss').onclick = () => SL.fb && SL.fb(-1); $('#slknew').onclick = () => SL.fb && SL.fb(1); }
  if ('mediaSession' in navigator && md !== 'bed') try { navigator.mediaSession.setActionHandler('seekbackward', () => SL.fb && SL.fb(-1)); navigator.mediaSession.setActionHandler('seekforward', () => SL.fb && SL.fb(1)); } catch (e) {}
  SL.fb = null; SL.last = null;
  $('#sleasy').onclick = () => lvlSet(-1); $('#slhard').onclick = () => lvlSet(1);
  if ('mediaSession' in navigator) try { // lock screen and speaker buttons: next = harder, previous = easier
    navigator.mediaSession.setActionHandler('nexttrack', () => lvlSet(1)); navigator.mediaSession.setActionHandler('previoustrack', () => lvlSet(-1)); } catch (e) {}
  $('#slleave').onclick = quit; // one tap: stop and go back to the other lessons
  $('#slpause').onclick = () => slPause(!SL.paused); slMedia(md); slBtn(); lvlSet(0);
  const met = new Set([...(S.sleep && S.sleep.met || []), ...seq.slice(0, st.pos).map(x => x.k), ...seq.filter(x => IT[x.k]).map(x => x.k)]);
  const knownW = new Set([...seq.slice(0, st.pos).map(x => x.w), ...learned().map(id => IT[id] && IT[id].w).filter(Boolean)]);
  const ladderK = new Set(SLEEP_LADDER.concat(SLEEP_WHO));
  const spread = (arr, k) => { const n = arr.length, out = []; if (!n) return arr; let st_ = k; while (n % st_ === 0 || st_ % n === 0) st_++; for (let i = 0; i < n; i++) out.push(arr[(i * st_) % n]); return out; }; // mix topics instead of one category after another
  const hardW = spread(coreRows().filter(r => r[SLEEP_COL[lang]] && !ladderK.has(r[0])).map(r => sleepWord(r[0])).filter(x => x && !met.has(x.k) && !knownW.has(x.w)), 37);
  const hardNow = () => (P.alvl || 3) >= 4 && hardW.length > 0;
  const live = () => SL.on && view === 'sleep' && slClock() < end;
  const learning = () => live() && slClock() < learnEnd;
  const syl = x => X.rd ? [...x.w].length : x.w.split(/[\s-]+/).length * 1.6;
  const turn = async x => { if (!live()) return; $('#slturn').textContent = '🗣 Your turn'; musPing(); await sleepWait(Math.max(1000, SL.dur ? 1.8 * SL.dur + 600 : 1400 + 650 * syl(x)) * M.gap * LV().p); await pauseGate(); if (view === 'sleep') $('#slturn').textContent = ''; };
  const shadow = async x => { await sleepSay(x.w, false, { rate: M.slow }); await turn(x); if (!live()) return;
    await sleepSay(x.w, false, { rate: M.norm }); await turn(x); if (!live() || md === 'bed') return;
    await sleepSay(x.w, false, { rate: M.norm }); await turn(x); };
  const present = async (ph, x, i) => { if (!learning()) return; show(ph, x);
    await shadow(x); if (!live()) return; await sleepSay(x.en, true, { rate: 0.95 }); await sleepWait(900);
    if (M.sing) for (let k = 0; k < 2 && live(); k++) { await sleepSay(x.w, false, { pitch: singPitch(x, i + k), rate: 0.6 }); await sleepWait(900); }
    await sleepWait(800 * M.gap); };
  const recall = async (ph, x) => { if (!learning()) return; show(ph, { ...x, w: '?', py: '' });
    await sleepSay(x.en, true, { rate: 0.95 }); await sleepWait(4500 * M.gap); if (!live()) return; show(ph, x);
    await sleepSay(x.w, false, { rate: M.norm }); await turn(x); };
  if (md !== 'bed') { await girRun(); stop(); if (view === 'sleep') app.innerHTML = `<div class="stack"><h1>Done</h1><p>${SL.newN || 0} new, ${SL.recN || 0} recalls. </p>${nextHtml()}</div>`; return; }
  // Hike and jog: graduated recall (Pimsleur). Each item comes back after about 30 s, 2 min, 6 min, 15 min, 35 min.
  // Spacing beats massed repetition, and the first recall must not come right after the model (Karpicke & Roediger 2007);
  // 5 to 7 retrievals in a session beat 1 to 3 (Nakata 2017); saying it aloud helps memory (production effect); trying to
  // say it before hearing the model beat plain repeating; 10 to 15 new items per 30 min; walking at an easy pace is fine.
  // Levels 4 and 5 change what you learn, not only the pace: no basics, words you have not met yet, and many more sentences
  // (level 4: a sentence after every 2 new words, level 5: every other item), from every stop and conversation, longest first.
  async function girRun() {
    const hardS = (() => { const out = [], seen = new Set(sents.map(x => x.w)); X.lessons.forEach((L, li) => lessonSents(li).forEach(x => { if (x.tiles.length >= 3 && x.tiles.length <= 8) out.push({ w: x.hz, py: x.py, en: x.en, tiles: x.tiles, nw: !seen.has(x.hz) }); }));
      CV().forEach((c, sc) => convSents(sc).forEach(x => { if (x.tiles.length >= 2 && x.tiles.length <= 9) out.push({ w: x.hz, py: x.py, en: x.en, tiles: x.tiles, nw: true }); }));
      const u = new Map(); out.forEach(x => u.set(x.w, x)); const all = [...u.values()]; return [...spread(all.filter(x => x.nw), 11), ...spread(all.filter(x => !x.nw), 11)]; })();
    const IV = [30, 120, 360, 900, 2100], now = () => (slClock() - t0) / 1000, act = [], recent = []; let newN = 0, sp = st.spos || 0, sinceSent = 0;
    SL.newN = 0; SL.recN = 0;
    const say = (x, r) => sleepSay(x.w, false, { rate: r === M.norm ? Math.min(1.02, r * LV().r) : r });
    const intro = async x => { // model twice (slow, then normal), meaning, then you repeat twice
      show('New', x); if (P.alvl !== 5) { await say(x, M.slow); await sleepWait(500); } await sleepSay(x.en, true, { rate: 0.95 }); await sleepWait(500);
      await say(x, M.norm); await turn(x); if (!live()) return; await say(x, M.norm); await turn(x); };
    const build = async x => { // long sentence: backward build-up, last chunk first, then add the ones before it
      const t = x.tiles || []; if (t.length < 3) return; const j = X.han ? '' : ' ';
      for (let k = t.length - 1; k >= 1 && live(); k -= (t.length > 4 ? 2 : 1)) { const w = t.slice(k).join(j), part = { ...x, w, py: rdg(w, '') }; show('Build it up', part, true); await say(part, M.slow); await turn(part); } };
    const ask = async it => { SL.last = it; it.fbd = false; const x = it.x, rec = it.step < LV().rec && !it.sent; // first recalls: hear it, say the meaning; later: hear English, say it
      SL.recN++;
      if (rec) { show('What does it mean?', { ...x, en: '' }); await say(x, M.norm); await sleepWait(3500 * M.gap * LV().p); await pauseGate(); if (!live()) return; show('', x); await sleepSay(x.en, true, { rate: 0.95 }); await sleepWait(400); await say(x, M.norm); await turn(x); }
      else { show('Say it in ' + X.name, { ...x, w: '?', py: '' }); await sleepSay(x.en, true, { rate: 0.95 }); await sleepWait((x.sent ? 7000 : 4500) * M.gap * LV().p); await pauseGate(); if (!live()) return;
        show('', x); if ((P.alvl || 3) <= 2) await say(x, M.slow); await say(x, M.norm); await turn(x); if (x.sent && live()) { await say(x, M.norm); await turn(x); } } };
    const add = (x, at) => { const it = { x, step: 0, due: at }; act.push(it); SL.last = it; ttsPrefetch(upcoming()); };
    const upcoming = () => [...seq.slice(st.pos, st.pos + 6), ...hardW.slice(st.hwpos || 0, (st.hwpos || 0) + 6)];
    // optional feedback on the item you just heard: the lesson never waits for it
    SL.fb = v => { const it = SL.last; if (!it) return; it.fbd = true; S.sleep = S.sleep || {}; if (v < 0) { audioWord(it.x, true); save(); }
      if (v < 0) { it.step = Math.max(0, it.step - 2); it.due = now() + 25; if (!act.includes(it)) act.push(it); if (it.x.k) { S.sleep.miss = [...new Set([...(S.sleep.miss || []), it.x.k])].slice(-30); save(); } }
      else { it.step = Math.min(IV.length - 1, it.step + 1); it.due = now() + IV[it.step] * LV().i * 1.5; if (it.x.k && S.sleep.miss) { S.sleep.miss = S.sleep.miss.filter(k => k !== it.x.k); save(); } }
      const e = $('#slfbmsg'); if (e) { e.textContent = v < 0 ? '↻ ' + it.x.w + ' comes back soon' : '✓ ' + it.x.w + ' comes back later'; clearTimeout(SL.fbt); SL.fbt = setTimeout(() => { if ($('#slfbmsg')) $('#slfbmsg').textContent = ''; }, 4000); } };
    ttsPrefetch([...SLEEP_WHO.map(sleepWord), ...upcoming()]);
    // Who + last time's words first (they are due at once, spaced a little)
    if ((P.alvl || 3) < 4) for (const x of SLEEP_WHO.map(sleepWord).filter(Boolean)) { if (!live()) return; if (hardNow()) break; await intro(x); add(x, now() + 60 + act.length * 20); }
    (st.last || []).map(k => seq.find(x => x.k === k) || sleepWord(k)).filter(Boolean).forEach((x, i) => act.push({ x, step: 2, due: now() + 15 + i * 25 }));
    (S.sleep && S.sleep.miss || []).map(k => seq.find(x => x.k === k) || sleepWord(k)).filter(x => x && !act.some(a => a.x.k === x.k)).forEach((x, i) => act.push({ x, step: 0, due: now() + 10 + i * 20 }));
    while (live()) {
      await pauseGate(); if (!live()) break;
      act.sort((a, b) => a.due - b.due); const d = act[0], cap = M.newMax * LV().n * (now() + 600) / 1800; // about 14 new per 30 min on hike, spread out
      if (d && d.due <= now()) { recent.push(d); if (recent.length > 4) recent.shift(); await ask(d); if (d.fbd) { d.fbd = false; continue; } d.step++; if (d.step >= IV.length) { act.shift(); if (S.sleep) { S.sleep.mix = [...(S.sleep.mix || []).slice(-60), d.x.k].filter(Boolean); } } else d.due = now() + IV[d.step] * LV().i; continue; }
      if (newN < cap) { // new item: a sentence after every 4 new words, built from what you know
        const lv = P.alvl || 3, hard = lv >= 4 && (hardW.length || hardS.length);
        if (hard ? sinceSent >= (lv === 5 ? 1 : 2) && hardS.length : sinceSent >= 4 && sents.length) {
          const x = hard ? { ...hardS[(st.hspos || 0) % hardS.length], sent: 1 } : { ...sents[sp % sents.length], sent: 1 };
          if (hard) { st = { ...st, hspos: (st.hspos || 0) + 1 }; S.sleep = { ...(S.sleep || {}), ...st }; save(); } else sp++;
          sinceSent = 0; show(hard ? 'New sentence · level ' + lv : 'New sentence', x);
          await say(x, M.slow); await turn(x); await sleepSay(x.en, true, { rate: 0.95 }); await build(x); show('Whole sentence', x); await say(x, M.norm); await turn(x); await say(x, M.norm); await turn(x); add(x, now() + 40); }
        else if (hard && hardW.length) { const x = hardW[(st.hwpos || 0) % hardW.length]; await intro(x); add(x, now() + 30); newN++; SL.newN = newN; sinceSent++; audioWord(x);
          st = { ...st, hwpos: (st.hwpos || 0) + 1, last: [...(st.last || []), x.k].slice(-8), met: [...(st.met || []), x.k].slice(-400) }; S.sleep = { ...(S.sleep || {}), ...st }; save(); }
        else { const x = seq[st.pos % seq.length]; await intro(x); add(x, now() + 30); newN++; SL.newN = newN; sinceSent++; audioWord(x);
          st = { ...st, pos: (st.pos + 1) % seq.length, last: [...(st.last || []), x.k].slice(-8), spos: sp }; S.sleep = { ...(S.sleep || {}), ...st }; save(); }
        continue; }
      const e = act.find(it => !recent.includes(it)); // nothing due and enough new words: ask one early, but never the same item twice in a row
      if (e) { recent.push(e); if (recent.length > Math.min(4, act.length - 1)) recent.shift(); await ask(e); if (e.fbd) { e.fbd = false; continue; } e.step++; e.due = now() + IV[Math.min(e.step, IV.length - 1)] * LV().i; } else await sleepWait(2000);
    }
  }
  // 1. who
  for (const x of who) { if (!learning() || hardNow()) break; show('Who', x); await shadow(x); await sleepSay(x.en, true, { rate: 0.95 }); await sleepWait(1200); }
  // 2. last time's words
  for (const x of shuffle(review.slice())) await recall('Last time', x);
  // 3. blocks of 8 words until the time is up
  const seen = [];
  for (let blk = 1; learning(); blk++) {
    const hard = hardNow(), from = hard ? hardW : seq, at = hard ? st.hwpos || 0 : st.pos, fresh = Array.from({ length: 8 }, (_, i) => from[(at + i) % from.length]);
    for (let i = 0; i < fresh.length && hardNow() === hard; i++) { await present(`Block ${blk} · new word ${i + 1}/8`, fresh[i], i); if (i >= 2) await recall('Do you remember?', fresh[i - 2]); }
    if (hardNow() !== hard) continue; // the level changed: start a block that fits it
    for (const x of shuffle(fresh.slice())) await recall(`Block ${blk} · all 8 again`, x);
    for (let k = 0; k < 2 && sents.length && learning(); k++) { const x = sents[(st.spos + k) % sents.length]; show(`Block ${blk} · sentence`, x);
      await shadow(x); if (!live()) break; await sleepSay(x.en, true, { rate: 0.95 }); await sleepWait(1200);
      await sleepSay(x.w, false, { rate: M.norm }); await turn(x); }
    if (!learning() && slClock() < learnEnd) break; // stopped in the middle: do not count this block
    seen.push(...fresh); fresh.forEach(x => audioWord(x));
    st = { ...st, ...(hard ? { hwpos: at + 8, met: [...(st.met || []), ...fresh.map(x => x.k)].slice(-400) } : { pos: (st.pos + 8) % seq.length }), last: fresh.map(x => x.k), spos: st.spos + 2 };
    S.sleep = { ...st, nights: (S.sleep && S.sleep.nights) || 0 }; save();
    if (blk % 3 === 0) for (const x of shuffle(seen.slice()).slice(0, 10)) await recall('Mix of everything so far', x);
  }
  if (md !== 'bed') { stop(); if (view === 'sleep') { app.innerHTML = `<div class="stack"><h1>Done</h1><p>${seen.length} words practised. Next time starts at word ${st.pos + 1}.</p><button class="btn primary" data-act="home">Back</button></div>`; } return; }
  if (SL.on && view === 'sleep') { S.sleep = { ...S.sleep, nights: st.nights + 1 }; save(); }
  // bedtime only. Music alone, slowing and fading; then silence so you can fall asleep
  const fade = Math.min(300, Math.max(60, (end - slClock()) / 6000));
  if (live()) { show('Music only. Close your eyes.', null); document.querySelector('.sleepscr').classList.add('night'); musFade(fade); }
  const quietUntil = slClock() + fade * 1000 + Math.min(900000, Math.max(60000, (end - slClock()) / 2.5));
  while (live() && slClock() < quietUntil) await sleepWait(1000);
  musStop();
  // very soft cues: tonight's words only, the word alone, nothing right after it, 9 s or more apart
  if (P.cues === false) { while (live()) await sleepWait(5000); }
  else if (live()) { S.sleep.cued = 1; save(); }
  const cues = seen.length ? seen.slice(-16) : review, cv = P.cueVol || 0.35;
  const c0 = slClock();
  for (let i = 0; live() && cues.length; i++) {
    const f = Math.min(1, (slClock() - c0) / Math.max(1, end - c0)), x = cues[i % cues.length];
    show('', x, true);
    await sleepSay(x.w, false, { rate: 0.65, vol: cv * (1 - 0.55 * f) });
    await sleepWait(9000 + 4000 * f);
  }
  stop();
  if (view === 'sleep') app.innerHTML = `<div class="sleepscr night"><div class="slw">🌙</div><button class="btn quiet slstop" data-act="home">Back</button></div>`;
}
