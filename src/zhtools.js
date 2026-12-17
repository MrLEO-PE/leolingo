
// ================= Chinese tools: character dictionary, handwriting, reader (offline) =================
// Data: Make Me a Hanzi (open, Arphic and LGPL-style licence), the 6,763 characters of GB2312, packed in ZHDATA (gzip, base64).
// shortcut: character level only, no word dictionary (CC-CEDICT) yet, so the reader glosses one character at a time and
// polyphonic characters (了, 行, 长) show their first reading. Upgrade when CC-CEDICT is added.
let ZH = null, ZHP = null;
async function zhData() { // inline in a single file; otherwise zhdata.js, which the service worker keeps for offline use
  if (ZH_INLINE) return ZHDATA;
  await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'zhdata.js'; s.onload = ok; s.onerror = () => no(new Error('zhdata')); document.head.appendChild(s); });
  return self.ZHDATA;
}
function loadZH() {
  if (ZHP) return ZHP;
  ZHP = (async () => {
    const bin = Uint8Array.from(atob(await zhData()), c => c.charCodeAt(0));
    const P = JSON.parse(await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'))).text());
    return ZH = { n1: P.n1, list: P.c, by: new Map(P.c.map((r, i) => [r[0], i])), rs: [], w: (P.w || []).map(r => [r[0], r[1], r[2], ';' + r[2].toLowerCase().replace(/\([^)]*\)/g, '').replace(/\bto /g, '').replace(/\s*;\s*/g, ';') + ';']) };
  })();
  ZHP.catch(() => { ZHP = null; });
  return ZHP;
}
const zNorm = strokes => { // fit all strokes in a 255 box, same aspect, centred
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const s of strokes) for (let i = 0; i < s.length; i += 2) { x0 = Math.min(x0, s[i]); x1 = Math.max(x1, s[i]); y0 = Math.min(y0, s[i + 1]); y1 = Math.max(y1, s[i + 1]); }
  const w = x1 - x0, h = y1 - y0, k = 255 / Math.max(w, h, 1), ox = (255 - w * k) / 2, oy = (255 - h * k) / 2;
  return strokes.map(s => s.map((v, i) => i % 2 ? (v - y0) * k + oy : (v - x0) * k + ox));
};
function zResample(s, n = 6) {
  const p = []; for (let i = 0; i < s.length; i += 2) p.push([s[i], s[i + 1]]);
  if (p.length < 2) p.push(p[0]);
  const L = [0]; for (let i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
  const tot = L[L.length - 1], out = []; let j = 0;
  for (let k = 0; k < n; k++) {
    const t = tot * k / (n - 1);
    while (j < p.length - 2 && L[j + 1] < t) j++;
    const seg = L[j + 1] - L[j], f = seg ? (t - L[j]) / seg : 0;
    out.push(p[j][0] + (p[j + 1][0] - p[j][0]) * f, p[j][1] + (p[j + 1][1] - p[j][1]) * f);
  }
  return out;
}
const zDist = (a, b) => { let d = 0; for (let i = 0; i < a.length; i += 2) d += Math.hypot(a[i] - b[i], a[i + 1] - b[i + 1]); return d / (a.length / 2); };
function recognise(strokes, top = 10) { // strokes: [[x,y,x,y,...]] in any scale, drawn in any order
  const N = strokes.length; if (!N || !ZH) return [];
  const u = zNorm(strokes).map(s => zResample(s)), U = 90, res = [];
  ZH.list.forEach((r, ci) => {
    const M = r[6].length; if (Math.abs(N - M) > 2) return;
    const c = ZH.rs[ci] || (ZH.rs[ci] = zNorm(r[6]).map(s => zResample(s))), pairs = [];
    for (let i = 0; i < N; i++) for (let j = 0; j < M; j++)
      pairs.push([zDist(u[i], c[j]) + 25 * Math.abs(i / Math.max(N - 1, 1) - j / Math.max(M - 1, 1)), i, j]);
    pairs.sort((a, b) => a[0] - b[0]);
    const ui = new Set(), cj = new Set(); let tot = 0;
    for (const [d, i, j] of pairs) if (!ui.has(i) && !cj.has(j)) { ui.add(i); cj.add(j); tot += d; }
    tot += U * (N + M - 2 * ui.size);
    res.push([tot / Math.max(N, M) + (ci >= ZH.n1 ? 4 : 0), ci]);
  });
  return res.sort((a, b) => a[0] - b[0]).slice(0, top).map(r => ZH.list[r[1]][0]);
}
const zInfo = ch => { const i = ZH ? ZH.by.get(ch) : undefined; return i === undefined ? null : ZH.list[i]; };
const zPy = ch => { const r = zInfo(ch); return r ? r[1].split(',')[0] : ''; };
function zCharHits(q, max = 12) { // English meaning or toneless pinyin -> characters, common ones first
  if (!ZH) return [];
  const toks = fold(q).split(' ').filter(t => /^[a-z0-9]+$/.test(t)); if (!toks.length) return [];
  const res = toks.map(t => new RegExp('(^|[^a-z])' + t + '(s|es)?($|[^a-z])')), out = [];
  ZH.list.forEach((r, i) => {
    const defs = r[2].toLowerCase(), byPy = toks.length === 1 && r[1].split(',').some(p => fold(p) === toks[0]);
    if (byPy || res.every(re => re.test(defs))) out.push([(byPy ? 0 : 1000) + (i < ZH.n1 ? 0 : 500) + Math.min(r[2].length, 400), r]);
  });
  return out.sort((a, b) => a[0] - b[0]).slice(0, max).map(([, r]) => ({ w: r[0], en: r[2], py: r[1].split(',')[0] }));
}

function zWordHits(q, max = 10) { // English -> CC-CEDICT words (most frequent first): whole meaning beats part of a meaning
  if (!ZH || !ZH.w.length) return [];
  const p = fold(q).replace(/^to /, ''); if (!/^[a-z0-9 '-]+$/.test(p)) return [];
  const re = new RegExp(';' + p.replace(/[-']/g, '.') + '(s|es)?($|[^a-z])'), out = []; // a meaning that starts with the word, not one that mentions it
  ZH.w.forEach((r, i) => { const k = r[3].indexOf(';' + p + ';') >= 0 ? 0 : re.test(r[3]) ? 1 : -1; if (k >= 0) out.push([k * 1e6 + i, r]); });
  return out.sort((a, b) => a[0] - b[0]).slice(0, max).map(([, r]) => ({ w: r[0], en: r[2], py: r[1], cat: 'Dictionary' }));
}
// ---- reader: type, paste or draw Chinese, tap a character for its meaning ----
function zReader() {
  const t = $('#zt').value, box = $('#zr');
  if (!t.trim()) { box.innerHTML = ''; return; }
  box.innerHTML = `<div class="zline">${[...t].map(ch => isHan(ch) ? `<button class="zc" data-zc="${esc(ch)}"><i>${esc(zPy(ch))}</i><b>${esc(ch)}</b></button>`
    : /\s/.test(ch) ? '<span class="zc sp"></span>' : `<span class="zc"><i>&nbsp;</i><b>${esc(ch)}</b></span>`).join('')}</div>
    <div class="row"><button class="btn" data-say="${esc(t)}">Listen</button></div><div id="zi"></div>`;
}
function zShow(ch) {
  const r = zInfo(ch); if (!r) return;
  $('#zi').innerHTML = `<div class="zinfo"><div class="big han">${esc(r[0])}</div><div><b>${esc(r[1].replace(/,/g, ', '))}</b><br>${esc(r[2] || 'no definition')}
    <p class="muted">${r[4] ? esc(r[4]) + '. ' : ''}${r[5] && r[5] !== '？' ? 'Built from ' + esc(r[5].replace(/[⿰⿱⿲⿳⿴⿵⿶⿷⿸⿹⿺⿻]/g, ' ').trim()) + '. ' : ''}${r[6].length} strokes, radical ${esc(r[3])}.</p>
    <button class="btn quiet" data-say="${esc(r[0])}">Listen</button></div></div>`;
}

// ---- handwriting pad ----
const DR = { strokes: [], cur: null };
function zDraw() {
  const cv = $('#cv'); if (!cv) return; const g = cv.getContext('2d'), S = cv.width;
  g.clearRect(0, 0, S, S); g.strokeStyle = css('--grid-soft'); g.lineWidth = 2; g.setLineDash([6, 6]);
  g.strokeRect(1, 1, S - 2, S - 2); g.beginPath(); g.moveTo(S / 2, 0); g.lineTo(S / 2, S); g.moveTo(0, S / 2); g.lineTo(S, S / 2); g.stroke(); g.setLineDash([]);
  g.strokeStyle = css('--ink'); g.lineWidth = 9; g.lineCap = g.lineJoin = 'round';
  for (const s of DR.strokes.concat(DR.cur ? [DR.cur] : [])) { g.beginPath(); g.moveTo(s[0], s[1]); for (let i = 2; i < s.length; i += 2) g.lineTo(s[i], s[i + 1]); if (s.length === 2) g.lineTo(s[0] + .1, s[1]); g.stroke(); }
}
async function zGuess() {
  const box = $('#zg'); if (!DR.strokes.length) { box.innerHTML = ''; return; }
  try { await loadZH(); } catch (e) { box.innerHTML = '<p class="say">This browser cannot unpack the Chinese data. Use Chrome or Safari 16.4 or newer.</p>'; return; }
  box.innerHTML = recognise(DR.strokes).map(ch => `<button class="tl han" data-pick="${esc(ch)}">${esc(ch)}</button>`).join('');
}
function zPad() {
  const cv = $('#cv'); if (!cv) return; DR.strokes = []; DR.cur = null; zDraw();
  const pt = e => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) * cv.width / b.width, (e.clientY - b.top) * cv.height / b.height]; };
  cv.onpointerdown = e => { e.preventDefault(); cv.setPointerCapture(e.pointerId); DR.cur = pt(e); zDraw(); };
  cv.onpointermove = e => { if (!DR.cur) return; DR.cur.push(...pt(e)); zDraw(); };
  const up = () => { if (!DR.cur) return; DR.strokes.push(DR.cur); DR.cur = null; zDraw(); zGuess(); };
  cv.onpointerup = up; cv.onpointercancel = up;
  loadZH().catch(() => {}); // unpack while the person starts writing
}
document.addEventListener('click', e => {
  const p = e.target.closest('[data-pick]');
  if (p) { const t = $('#zt'); t.value += p.dataset.pick; DR.strokes = []; zDraw(); zGuess(); loadZH().then(() => { zReader(); zShow(p.dataset.pick); }); return; }
  const z = e.target.closest('[data-zc]'); if (z) { loadZH().then(() => zShow(z.dataset.zc)); return; }
  if (e.target.closest('#zundo')) { DR.strokes.pop(); zDraw(); zGuess(); }
  if (e.target.closest('#zclear')) { DR.strokes = []; zDraw(); zGuess(); }
  if (e.target.closest('#zdel')) { const t = $('#zt'); t.value = [...t.value].slice(0, -1).join(''); loadZH().then(zReader); }
});
const zhCard = () => !X.han ? '' : `<details class="card"><summary><b>Draw, read and look up Chinese</b></summary>
  <p class="say">Write a character with your finger, or hand the phone to someone so they can write. Tap a suggestion to add it below, then tap any character for its meaning.</p>
  <canvas id="cv" width="300" height="300" aria-label="Handwriting pad"></canvas>
  <div class="row"><button class="btn quiet" id="zundo">Undo stroke</button><button class="btn quiet" id="zclear">Clear</button></div>
  <div class="tiles" id="zg"></div>
  <input class="pin wide han" id="zt" placeholder="Chinese text: write, type or paste" autocomplete="off" spellcheck="false">
  <div class="row"><button class="btn quiet" id="zdel">Delete last</button></div>
  <div id="zr"></div></details>`;
