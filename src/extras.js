
// ================= extras: bigger numbers, my cards, reply board, trip check, recorder, backup =================
// ---- numbers up to 999,999 (shortcut: no millions; Tagalog and Bisaya joining rules are from memory, check with a speaker) ----
const HZ_PY = { 零: 'líng', 一: 'yī', 二: 'èr', 三: 'sān', 四: 'sì', 五: 'wǔ', 六: 'liù', 七: 'qī', 八: 'bā', 九: 'jiǔ', 十: 'shí', 百: 'bǎi', 千: 'qiān', 万: 'wàn', 两: 'liǎng' };
const hanPyStr = s => [...s].map(c => HZ_PY[c] || '').filter(Boolean).join(' ');
function zhBig(n) {
  if (n < 100) return hanNum(n);
  const D = '零一二三四五六七八九', w = Math.floor(n / 1e4), r = n % 1e4;
  const below = m => { // 1..9999
    let s = '', zero = false, rest = m;
    for (const [v, c] of [[1000, '千'], [100, '百']]) {
      const d = Math.floor(rest / v); rest %= v;
      if (d) { if (zero) { s += '零'; zero = false; } s += (d === 2 ? '两' : D[d]) + c; } else if (s) zero = true;
    }
    if (rest) {
      if (zero || (s && rest < 10)) s += '零';
      const t = Math.floor(rest / 10), o = rest % 10;
      if (t) s += (t === 1 && !s ? '' : D[t]) + '十';
      if (o) s += D[o];
    }
    return s;
  };
  let s = '';
  if (w) s += (w === 2 ? '两' : zhBig(w)) + '万';
  if (r) { if (w && r < 1000) s += '零'; s += below(r); }
  return s;
}
function idBig(n) {
  if (n < 100) return idNum(n);
  const th = Math.floor(n / 1000), r = n % 1000, h = Math.floor(r / 100), t = r % 100, p = [];
  if (th) p.push(th === 1 ? 'seribu' : idBig(th) + ' ribu');
  if (h) p.push(h === 1 ? 'seratus' : idNum(h) + ' ratus');
  if (t) p.push(idNum(t));
  return p.join(' ');
}
function viBig(n) {
  if (n < 100) return viNum(n);
  const th = Math.floor(n / 1000), r = n % 1000, h = Math.floor(r / 100), t = r % 100, p = [];
  if (th) p.push(viBig(th) + ' nghìn');
  if (r) {
    if (h || th) p.push((h ? viNum(h) : 'không') + ' trăm');
    if (t) p.push(t < 10 && (h || th) ? 'linh ' + viNum(t) : viNum(t));
  }
  return p.join(' ');
}
const tlLink = (s, w) => { const v = /[aeiou]$/.test(s); return s + (v ? 'ng ' : ' na ') + (w === 'daan' && !v ? 'raan' : w); };
function tlBig(n) {
  if (n < 100) return tlNum(n);
  const th = Math.floor(n / 1000), r = n % 1000, h = Math.floor(r / 100), t = r % 100, p = [];
  if (th) p.push(tlLink(tlBig(th), 'libo'));
  if (h) p.push(tlLink(tlNum(h), 'daan'));
  if (t) p.push(tlNum(t));
  return p.join(' ');
}
function cebBig(n) {
  if (n < 100) return cebNum(n);
  const th = Math.floor(n / 1000), r = n % 1000, h = Math.floor(r / 100), t = r % 100, p = [];
  if (th) p.push(cebBig(th) + ' ka libo');
  if (h) p.push(cebNum(h) + ' ka gatos');
  if (t) p.push(cebNum(t));
  return p.length > 1 ? p.slice(0, -1).join(' ') + ' ug ' + p[p.length - 1] : p[0];
}
const BIG = { id: idBig, vi: viBig, zh: zhBig, tl: tlBig, ceb: cebBig };

// ---- my cards: starred phrases and your own, practised with the same 1/3/7/16/35 day gaps ----
const cardsOf = () => ((P.cards = P.cards || {})[lang] = P.cards[lang] || []);
const isSaved = w => cardsOf().some(c => c.w === w);
function toggleCard(r) {
  const L = cardsOf(), i = L.findIndex(c => c.w === r.w);
  if (i >= 0) L.splice(i, 1); else L.push({ w: r.w, en: r.en, py: r.py || '', b: 0, d: today() });
  save();
}
function addCard() {
  const w = $('#cw').value.trim(), en = $('#ce').value.trim(), py = $('#cp') ? $('#cp').value.trim() : '';
  if (!w || !en) return;
  if (!isSaved(w)) { cardsOf().push({ w, en, py, b: 0, d: today() }); save(); }
  fillTr();
}
function myCardsHtml() {
  const L = cardsOf(), due = L.filter(c => (c.d || 0) <= today()).length;
  return `<p class="say">Cards for ${esc(X.short)}. Tap the star on any line to save it, or add your own, like your hotel address.</p>
    <div class="row"><button class="btn primary" data-act="cards" ${due ? '' : 'disabled'}>${due ? 'Practise ' + due + ' due' : L.length ? 'Nothing due today' : 'No cards yet'}</button></div>
    ${L.map(c => trRow({ w: c.w, en: c.en, py: c.py })).join('')}
    <details class="card"><summary><b>Add your own card</b></summary>
      <input class="pin wide${X.han ? ' han' : ''}" id="cw" placeholder="In ${esc(X.short)}: your hotel address, an allergy, a name" autocomplete="off">
      ${X.han ? '<input class="pin wide" id="cp" placeholder="Pinyin, one syllable per character (optional)" autocomplete="off">' : ''}
      <input class="pin wide" id="ce" placeholder="In English" autocomplete="off"><div class="row"><button class="btn primary" id="cadd">Save card</button></div></details>`;
}
function practiceCards() {
  const q = shuffle(cardsOf().filter(c => (c.d || 0) <= today())).slice(0, 20), again = new Set();
  view = 'cards'; clearInterval(timer); fb.hidden = true; pn.hidden = true;
  let i = 0;
  const rate = ok => { const g = grade(q[i], ok, today()); q[i].b = g.b; q[i].d = g.d; save(); if (!ok && !again.has(q[i])) { again.add(q[i]); q.push(q[i]); } i++; next(); };
  const next = () => {
    if (i >= q.length) { app.innerHTML = `<div class="stack"><h1>Done</h1><p>${again.size ? 'Missed cards come back tomorrow.' : 'All remembered.'}</p><button class="btn primary" data-mode="translate">Back to Translate</button></div>`; return; }
    const c = q[i];
    app.innerHTML = `<div class="top"><button class="btn quiet" data-mode="translate">Leave</button><div class="progress"><i style="width:${100 * i / q.length}%"></i></div></div>
      <div class="card"><p class="muted">How do you say it in ${esc(X.short)}?</p><p class="bigw" style="font-family:var(--body)">${esc(c.en)}</p><div id="ans"></div><div class="row" id="rb"><button class="btn primary" id="rv">Show answer</button></div></div>`;
    $('#rv').onclick = () => {
      $('#ans').innerHTML = txt(c.w, c.py) + ` <button class="btn quiet" data-say="${esc(c.w)}">Listen</button>`; say(c.w);
      $('#rb').innerHTML = '<button class="btn primary" id="gi">Got it</button><button class="btn" id="ag">Again</button>';
      $('#gi').onclick = () => rate(true); $('#ag').onclick = () => rate(false);
    };
  };
  next();
}

// ---- show card: listen, record yourself, and let the other person answer by tapping ----
const REPLY = [ // [English, id, vi, zh, pinyin, tl, ceb]; written by Claude, like the phrasebook: worth a native check
 ['Yes','Ya','Vâng','是的','shì de','Oo','Oo'],
 ['No','Tidak','Không','不是','bú shì','Hindi','Dili'],
 ['I do not know','Saya tidak tahu','Tôi không biết','我不知道','wǒ bù zhī dào','Hindi ko alam','Wala ko kabalo'],
 ['Wait a moment','Tunggu sebentar','Đợi một chút','请等一下','qǐng děng yí xià','Sandali lang po','Hulat sa'],
 ['Possible','Bisa','Được','可以','kě yǐ','Pwede','Pwede'],
 ['Not possible','Tidak bisa','Không được','不行','bù xíng','Hindi pwede','Dili pwede'],
 ['Left','Kiri','Bên trái','左边','zuǒ bian','Kaliwa','Wala'],
 ['Right','Kanan','Bên phải','右边','yòu bian','Kanan','Tuo'],
 ['Straight','Lurus','Đi thẳng','一直走','yì zhí zǒu','Diretso','Diretso'],
 ['Go back','Kembali','Quay lại','往回走','wǎng huí zǒu','Bumalik','Balik'],
 ['Near','Dekat','Gần','近','jìn','Malapit','Duol'],
 ['Far','Jauh','Xa','远','yuǎn','Malayo','Layo'],
 ['Please type the number','Tolong ketik angkanya','Xin nhập số','请输入数字','qǐng shū rù shù zì','Pakitype po ang numero','Palihug i-type ang numero'],
];
const RTABS = { ans: ['Answer', ['Yes', 'No', 'I do not know', 'Wait a moment', 'Possible', 'Not possible']], dir: ['Directions', ['Left', 'Right', 'Straight', 'Go back', 'Near', 'Far']], num: ['Number'] };
const rep = en => REPLY.find(r => r[0] === en), rtext = en => { const r = rep(en); return { w: r[TCOL[lang]], py: X.han ? r[4] : '' }; };
let LASTSHOW = null, RN = '', RTAB = 'ans';
function showBig(r) {
  LASTSHOW = r;
  const o = $('#show');
  o.innerHTML = `<div class="in"><p class="en">${esc(r.en)}</p><div class="tx${X.han ? ' han' : ''}">${X.han && r.py ? ruby(r.w, r.py) : esc(r.w)}</div>
    <div class="row"><button class="btn" data-say="${esc(r.w)}">Listen</button><button class="btn" data-rec>Record me</button><button class="btn quiet" data-playme hidden>Play mine</button></div>
    <div class="row"><button class="btn primary" data-reply>They answer</button><button class="btn quiet" data-close>Close</button></div><p class="say" id="recmsg"></p></div>`;
  o.hidden = false;
}
function board() {
  const o = $('#show'), tabs = Object.entries(RTABS).map(([k, v]) => `<button data-rtab="${k}" class="${k === RTAB ? 'on' : ''}">${v[0]}</button>`).join('');
  let body;
  if (RTAB === 'num') {
    const t = rtext('Please type the number'), shown = RN ? Number(RN).toLocaleString('en') : '';
    body = `<p class="say han">${esc(t.w)}</p><div class="rnum">${shown || '&nbsp;'}</div><div class="rgrid k3">${'123456789'.split('').map(d => `<button class="rkey" data-k="${d}">${d}</button>`).join('')}
      <button class="rkey" data-k="C">C</button><button class="rkey" data-k="0">0</button><button class="rkey" data-k="B">&#9003;</button></div>`;
  } else body = `<div class="rgrid">${RTABS[RTAB][1].map(en => { const t = rtext(en); return `<button class="rkey" data-r="${esc(en)}"><b class="${X.han ? 'han' : ''}">${esc(t.w)}</b><small>${esc(en)}</small></button>`; }).join('')}</div>`;
  o.innerHTML = `<div class="in"><nav class="tabs">${tabs}</nav>${body}<div class="row"><button class="btn quiet" data-rback>Back</button></div></div>`;
  o.hidden = false;
}
function replyResult(en) {
  const t = rtext(en);
  $('#show').innerHTML = `<div class="in"><p class="en">They said</p><div class="tx" style="color:var(--seal)">${esc(en)}</div><p class="muted${X.han ? ' han' : ''}">${esc(t.w)}</p><div class="row"><button class="btn primary" data-rtab="${RTAB}">OK</button></div></div>`;
}
const REC = { rec: null, chunks: [], url: '' };
async function recToggle(btn) {
  const msg = $('#recmsg');
  if (REC.rec && REC.rec.state === 'recording') { REC.rec.stop(); return; }
  try {
    const st = await navigator.mediaDevices.getUserMedia({ audio: true }); REC.chunks = [];
    REC.rec = new MediaRecorder(st);
    REC.rec.ondataavailable = e => REC.chunks.push(e.data);
    REC.rec.onstop = () => {
      st.getTracks().forEach(t => t.stop());
      if (REC.url) URL.revokeObjectURL(REC.url);
      REC.url = URL.createObjectURL(new Blob(REC.chunks, { type: REC.rec.mimeType }));
      btn.textContent = 'Record again'; const p = $('[data-playme]'); if (p) p.hidden = false;
      if (msg) msg.textContent = 'Now tap Listen, then Play mine, and compare.';
    };
    REC.rec.start(); btn.textContent = 'Stop';
    if (msg) msg.textContent = 'Recording... say the line, then tap Stop.';
  } catch (e) { if (msg) msg.textContent = 'No microphone here. Allow the microphone for this page. Some browsers block it on a saved file: use the GitHub Pages copy.'; }
}

// ---- trip check: is everything ready to work with no signal? ----
async function tripCheck() {
  const out = [], ok = (b, t) => out.push(`<li class="${b ? 'ok' : 'bad'}">${b ? '&#10003;' : '&#10007;'} ${t}</li>`);
  const http = /^https?:/.test(location.protocol), ctl = http && 'serviceWorker' in navigator && navigator.serviceWorker.controller;
  ok(!http || !!ctl, ctl ? 'The app is saved on this phone and opens without signal.' : http ? 'Not saved yet. Stay online with this page open for a minute, then check again.' : 'Opened as a file: it works without signal. Keep the file somewhere safe on the phone.');
  try { if (navigator.storage && navigator.storage.persist) { const p = await navigator.storage.persist(); ok(p, p ? 'The browser will keep your progress.' : 'The browser may clear progress when space runs low. Save a backup (Learn tab, bottom).'); } } catch (e) {}
  if (!ZH_INLINE && self.caches) ok(!!(await caches.match('zhdata.js')), 'Chinese data file is saved for offline use.');
  ok(typeof DecompressionStream === 'function', 'This browser can unpack the Chinese data (needs Chrome, or Safari 16.4 and newer).');
  try { await loadZH(); ok(true, 'Chinese handwriting and lookup loaded.'); } catch (e) { ok(false, 'Chinese data did not load.'); }
  let vs = []; try { vs = speechSynthesis.getVoices(); } catch (e) {}
  for (const k of ORDER) {
    const m = vs.filter(v => LANGS[k].voice.test(v.lang)), off = m.some(v => v.localService);
    ok(off, `${LANGS[k].short}: ${off ? 'voice works without signal' : m.length ? 'voice needs internet, download it in your phone settings' : 'no voice installed, download one in your phone settings'}`);
  }
  $('#chkout').innerHTML = `<ul class="chk">${out.join('')}</ul>`;
}

// ---- backup ----
let PENDING = null;
const backupHtml = () => `<h2>Your progress</h2>
  <p class="say">Progress and saved cards live on this phone only. Save a copy now and then, or use it to move between the app copy and the offline copy.</p>
  <div class="row"><button class="btn" data-act="export">Save backup</button><label class="btn quiet" for="imp">Restore backup</label><input id="imp" type="file" accept="application/json,.json" hidden></div><p class="say" id="bmsg"></p>`;
document.addEventListener('change', e => {
  if (e.target.id !== 'imp' || !e.target.files[0]) return;
  e.target.files[0].text().then(t => {
    const o = JSON.parse(t); if (!o || typeof o !== 'object' || !o.p) throw 0;
    PENDING = o; $('#bmsg').innerHTML = `Backup found${o.t ? ' from ' + new Date(o.t).toLocaleDateString() : ''}. <button class="btn primary" data-act="doimport">Replace my progress with it</button>`;
  }).catch(() => { $('#bmsg').textContent = 'That file is not a Leolingo backup.'; });
});
document.addEventListener('click', e => {
  const act = (e.target.closest('[data-act]') || {}).dataset;
  if (act && act.act === 'cards') return practiceCards();
  if (act && act.act === 'export') {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(P)], { type: 'application/json' }));
    a.download = 'leolingo-backup-' + new Date().toISOString().slice(0, 10) + '.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    $('#bmsg').textContent = 'Backup saved to your downloads.'; return;
  }
  if (act && act.act === 'doimport' && PENDING) { P = merge(PENDING); PENDING = null; setLang(P.lang); save(); return render(); }
  const st = e.target.closest('[data-star]');
  if (st) { toggleCard(JSON.parse(st.dataset.star)); st.textContent = isSaved(JSON.parse(st.dataset.star).w) ? '★' : '☆'; if (TQ.cat === 'mine' && !TQ.q) fillTr(); return; }
  if (e.target.closest('#cadd')) return addCard();
  if (e.target.closest('#chk') && $('#chkout')) { $('#chkout').textContent = 'Checking...'; return void tripCheck(); }
  if (e.target.closest('[data-rec]')) return void recToggle(e.target.closest('[data-rec]'));
  if (e.target.closest('[data-playme]')) { if (REC.url) new Audio(REC.url).play(); return; }
  if (e.target.closest('[data-reply]')) { RN = ''; return board(); }
  if (e.target.closest('[data-rback]')) return showBig(LASTSHOW);
  const tb = e.target.closest('[data-rtab]'); if (tb) { RTAB = tb.dataset.rtab; if (RTAB === 'num') RN = ''; return board(); }
  const rr = e.target.closest('[data-r]'); if (rr) return replyResult(rr.dataset.r);
  const k = e.target.closest('[data-k]');
  if (k && $('#show') && !$('#show').hidden) { const d = k.dataset.k; RN = d === 'C' ? '' : d === 'B' ? RN.slice(0, -1) : (RN + d).slice(0, 9).replace(/^0+(?=\d)/, ''); return board(); }
});
