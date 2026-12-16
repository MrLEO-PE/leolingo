// ================= talk practice: patterns, ear training, shadowing, conversations, daily mix =================
const pyOf = t => (IT[t] && IT[t].py) || '';
const doneN = () => S.done.length;
function allDone(n) { for (let i = 0; i < n; i++) if (!S.done.includes(i)) return false; return true; }
const doneLessons = () => S.done.filter(i => X.lessons[i]);
// per-language practice data (the *_PATS, *_CONV and *_STORIES arrays live in src/talk.js)
const PT = () => ({ zh: ZH_PATS, id: ID_PATS, vi: VI_PATS, tl: TL_PATS, ceb: CEB_PATS })[lang] || [];
const CV = () => ({ zh: ZH_CONV, id: ID_CONV, vi: VI_CONV, tl: TL_CONV, ceb: CEB_CONV })[lang] || [];
const ST = () => ({ zh: ZH_STORIES, id: ID_STORIES, vi: VI_STORIES, tl: TL_STORIES, ceb: CEB_STORIES })[lang] || [];
const pats = () => doneLessons().filter(i => PT()[i]);

// a pattern: pick the fill that matches the English, then build the sentence with another fill
function patSteps(li) {
  const p = PT()[li]; if (!p) return [];
  const a = Math.floor(Math.random() * p.s.length), b = (a + 1 + Math.floor(Math.random() * (p.s.length - 1))) % p.s.length;
  return [{ k: 'pattern', li, fi: a }, { k: 'build', en: p.s[b][2], tiles: p.f.map(t => t === '{}' ? p.s[b][0] : t) }];
}
function patSentence(p, f) {
  return { hz: p.f.join(X.han ? '' : ' ').replace('{}', f[0]), py: p.f.map(t => t === '{}' ? f[1] : pyOf(t)).join(' ') };
}
function earSteps(n) { return shuffle(doneLessons()).slice(0, n || 5).map(li => ({ k: 'ear', li })); }
function mixSteps() {
  const ids = learned(), weak = ids.slice().sort((a, b) => (S.items[a].b || 0) - (S.items[b].b || 0)).slice(0, 8);
  const rest = shuffle(ids.filter(id => !weak.includes(id))).slice(0, 6);
  const st = reviewSteps([...weak, ...rest]);
  shuffle(pats()).slice(0, 2).forEach(li => st.push(...patSteps(li)));
  st.push(...sentSteps(Object.keys(sentAll())).slice(0, 3).map(x => Object.assign(x, { sid: undefined })));
  if (hasAudio()) st.push(...earSteps(1));
  return shuffle(st);
}
const convOpen = () => CV().map((c, i) => i).filter(i => allDone(CV()[i].after));
let LASTCONV = -1;
function convSteps() {
  const open = convOpen(), pool = open.length > 1 ? open.filter(i => i !== LASTCONV) : open, sc = pick(pool);
  LASTCONV = sc;
  return CV()[sc].turns.map((_, t) => ({ k: 'chat', sc, t }));
}

// ---- shadowing: hear a line, say it, record, compare ----
let SH = null;
function shadowLines() {
  const out = [];
  doneLessons().forEach(li => {
    const L = X.lessons[li];
    L.dialog.lines.forEach(l => out.push({ w: l[1], py: l[2], en: l[3] }));
    L.builds.forEach(b => out.push({ w: b[1].join(X.han ? '' : ' '), py: X.han ? b[1].map(pyOf).join(' ') : '', en: b[0] }));
  });
  return out;
}
function shadow() {
  view = 'gym'; document.body.classList.add('focus'); fb.hidden = true; pn.hidden = true;
  SH = { lines: shuffle(shadowLines()).slice(0, 8), i: 0 };
  shadowLine();
}
function shadowLine() {
  if (REC.url) { URL.revokeObjectURL(REC.url); REC.url = ''; }
  if (SH.i >= SH.lines.length) {
    S.shadow = (S.shadow || 0) + SH.lines.length; bumpStreak(S, today()); save();
    app.innerHTML = `<div class="stack"><h1>Shadowing done</h1><p>${SH.lines.length} lines said aloud. Doing this a few minutes a day trains your mouth, not just your ears.</p>
      <div class="row"><button class="btn primary" data-act="shadow">Another 8</button><button class="btn" data-act="home">Back to the route</button></div></div>`;
    return;
  }
  const r = SH.lines[SH.i];
  app.innerHTML = `<div class="top"><button class="btn quiet" data-act="home">Leave</button><div class="progress"><i style="width:${100 * SH.i / SH.lines.length}%"></i></div></div>
    <div class="stack"><p class="prompt">Listen, then say it at the same time as the voice. Record yourself and compare.</p>
    <div class="card"><div class="bigw${X.han ? ' han' : ''}">${txt(r.w, r.py)}</div><p class="muted">${esc(r.en)}</p></div>
    <div class="row"><button class="btn" data-say="${esc(r.w)}">Listen</button><button class="btn" data-rec>Record me</button><button class="btn quiet" data-playme hidden>Play mine</button><button class="btn quiet" id="both" hidden>Voice, then me</button></div>
    <p class="say" id="recmsg"></p>${X.han ? '<canvas id="pitch" hidden></canvas><p class="muted" id="pmsg"></p>' : ''}
    <div class="row"><button class="btn primary" data-act="shnext">Next line</button></div></div>`;
  say(r.w);
  const both = $('#both');
  let last = '';
  new MutationObserver(() => { both.hidden = !REC.url; if (X.han && REC.url && REC.url !== last) { last = REC.url; drawPitch(r.w, r.py); } }).observe($('[data-playme]'), { attributes: true });
  both.onclick = () => {
    say(r.w);
    const wait = setInterval(() => { if (!speechSynthesis.speaking) { clearInterval(wait); new Audio(REC.url).play(); } }, 200);
  };
}

// ---- tone pairs: words you miss come back more often ----
function pairPick(pool) {
  const m = S.pmiss || {}, bag = [];
  pool.forEach(it => { for (let k = 0; k <= 2 * Math.min(m[it.w] || 0, 3); k++) bag.push(it); });
  return pick(bag);
}
function pairMark(w, ok) {
  S.pmiss = S.pmiss || {};
  if (ok) { if (S.pmiss[w] > 1) S.pmiss[w]--; else delete S.pmiss[w]; } else S.pmiss[w] = (S.pmiss[w] || 0) + 1;
}

function practiceHtml() {
  const n = doneN(), au = hasAudio(), pn_ = pats().length, co = convOpen().length;
  const tile = (act, on, title, sub) => `<button class="tile" data-act="${act}" ${on ? '' : 'disabled'}><strong>${title}</strong><span>${sub}</span></button>`;
  return `<h2>Talk practice</h2><section class="today">
    ${tile('mix', learned().length >= 8, 'Daily mix', learned().length >= 8 ? 'Weak words from every stop, plus patterns' : 'Opens after stop 2')}
    ${PT().length ? tile('pat', pn_, 'Patterns', pn_ ? `${pn_} sentence frames: swap a word, make a new sentence` : 'Opens after stop 1') : ''}
    ${tile('ear', n && au, 'Ear training', !au ? 'Needs a voice on this phone' : n ? 'Conversations at real speed, no text' : 'Opens after stop 1')}
    ${tile('shadow', n && au, 'Shadowing', !au ? 'Needs a voice on this phone' : n ? 'Say it with the voice, record, compare' : 'Opens after stop 1')}
    ${ST().length ? tile('story', storiesOpen().length, 'Stories', storiesOpen().length ? `${storiesOpen().length} short reads with only words you know` : 'Opens after stop 8') : ''}
    ${CV().length ? tile('chat', co, 'Conversations', co ? `${co} of ${CV().length} open: reply to a local` : 'Opens after stop 8') : ''}
  </section>`;
}

// ---- sentences on the spaced schedule: sentence-building lines, patterns and conversation replies ----
const tilePy = t => X.han ? (IT[t] ? IT[t].py : [...t].filter(isHan).map(ch => IT[ch] ? IT[ch].py : '·').join(' ')) : '';
const mkSent = (en, tiles) => ({ sid: tiles.join('|'), en, tiles, hz: tiles.join(X.han ? '' : ' '), py: tiles.map(tilePy).filter(Boolean).join(' ') });
function lessonSents(li) {
  const L = X.lessons[li], out = L.builds.map(b => mkSent(b[0], b[1]));
  const p = PT()[li]; if (p) p.s.forEach(f => out.push(mkSent(f[2], p.f.map(t => t === '{}' ? f[0] : t))));
  return out;
}
const convSents = sc => CV()[sc].turns.map(t => mkSent(t[1][0], t[1][1]));
function sentAll() {
  const m = {};
  doneLessons().forEach(li => lessonSents(li).forEach(x => m[x.sid] = x));
  convOpen().forEach(sc => convSents(sc).forEach(x => m[x.sid] = x));
  return m;
}
function addSents(list) { S.sent = S.sent || {}; list.forEach(x => { if (!S.sent[x.sid]) S.sent[x.sid] = grade(null, true, today()); }); }
function syncSents() { // stops finished before sentence reviews existed: add their sentences, due today
  S.sent = S.sent || {};
  let n = 0; // spread the backlog over a week instead of dropping it all on today
  doneLessons().forEach(li => lessonSents(li).forEach(x => { if (!S.sent[x.sid]) S.sent[x.sid] = { b: 0, d: today() + (n++ % 7) }; }));
}
function dueS() { const all = sentAll(); return Object.keys(S.sent || {}).filter(k => all[k] && isDue(S.sent[k], today())); }
function sentSteps(sids) {
  const all = sentAll();
  return shuffle(sids).slice(0, 10).map((k, i) => { const x = all[k]; return i % 2 ? { k: 'build', en: x.en, tiles: x.tiles, sid: k } : { k: 'say', hz: x.hz, py: x.py, en: x.en, sid: k }; });
}

// ---- stories: short reads that use only words from the stops ----
const storiesOpen = () => ST().map((x, i) => i).filter(i => allDone(ST()[i].after));
// split a line into known words (longest match) so each can be tapped for its meaning
function segLine(hz, py) {
  if (!X.han) { // whole words, longest known phrase first (up to 3 words), case and punctuation ignored
    const tok = hz.split(/\s+/), key = t => t.toLowerCase().replace(/[^\p{L}\p{N}'-]/gu, ''), find = w => IT[w] ? w : Object.keys(IT).find(k => k.toLowerCase() === w);
    let out = '', i = 0;
    while (i < tok.length) {
      let n = Math.min(3, tok.length - i), hit = null;
      for (; n > 0; n--) if ((hit = find(tok.slice(i, i + n).map(key).join(' ')))) break;
      const m = Math.max(n, 1), part = tok.slice(i, i + m).join(' ');
      out += (hit ? `<span class="wseg" data-w="${esc(hit)}" data-p="">${txt(part)}</span>` : txt(part)) + ' ';
      i += m;
    }
    return out;
  }
  const syl = py.split(' '); let k = 0, i = 0, out = ''; const ch = [...hz], kc = knownChars();
  while (i < ch.length) {
    if (!isHan(ch[i])) { out += `<span class="rb"><i>&nbsp;</i><b>${ch[i]}</b></span>`; i++; continue; }
    let n = Math.min(4, ch.length - i); while (n > 1 && !IT[ch.slice(i, i + n).join('')]) n--;
    const w = ch.slice(i, i + n).join(''), ps = syl.slice(k, k + n);
    out += `<span class="wseg" data-w="${esc(w)}" data-p="${esc(ps.join(' '))}">${ch.slice(i, i + n).map((c, j) => `<span class="rb${kc && kc.has(c) ? ' fd' : ''}"><i class="t${parseSyl(ps[j] || '').tone}">${ps[j] || ''}</i><b>${c}</b></span>`).join('')}</span>`;
    i += n; k += n;
  }
  return `<span class="ruby">${out}</span>`;
}
function story() {
  const open = storiesOpen(), seen = S.stories || {}, si = open.slice().sort((a, b) => (seen[a] || 0) - (seen[b] || 0))[0], T = ST()[si];
  view = 'gym'; document.body.classList.add('focus'); fb.hidden = true; pn.hidden = true;
  app.innerHTML = `<div class="top"><button class="btn quiet" data-act="home">Leave</button></div>
    <div class="stack"><h1>${esc(T.t)}</h1><p class="muted">Tap a word for its meaning, a line's 🔊 to hear it. Try to understand before you open the English.</p>
    <div class="row"><button class="btn" id="all">🔊 Play the whole story</button></div>
    <div class="card story">${T.lines.map(l => `<p>${segLine(l[0], l[1])} <button class="btn quiet" data-say="${esc(l[0])}" aria-label="Hear this line">🔊</button><br><small class="muted en" hidden>${esc(l[2])}</small></p>`).join('')}</div>
    <div class="row"><button class="btn quiet" id="ens">Show the English</button><button class="btn primary" id="qs">Questions</button></div></div>`;
  $('#all').onclick = () => say(T.lines.map(l => l[0]));
  $('#ens').onclick = () => app.querySelectorAll('.en').forEach(e => e.hidden = !e.hidden);
  app.querySelector('.story').addEventListener('click', e => {
    const g = e.target.closest(".wseg"); if (!g) return;
    app.querySelectorAll('.wseg.on').forEach(x => x.classList.remove('on')); g.classList.add('on');
    const it = IT[g.dataset.w], gl = { e: '📖', n: `${g.dataset.w}${g.dataset.p ? ' ' + g.dataset.p : ''}${it ? ': ' + it.en : ''}`, g: 'f', k: 0 };
    say(g.dataset.w, gl); setTimeout(() => showWho(gl), 0); // the gloss rides on the speaker label
  });
  $('#qs').onclick = () => { start('story', T.qs.map(q => ({ k: 'storyq', q }))); Q.story = si; };
}

// ---- pitch of your own recording, drawn against the tone shapes ----
function pitchTrack(x, sr) {
  const f = Math.max(1, Math.floor(sr / 16000)), r = sr / f, y = new Float32Array(Math.floor(x.length / f));
  for (let i = 0; i < y.length; i++) { let a = 0; for (let j = 0; j < f; j++) a += x[i * f + j]; y[i] = a / f; }
  const N = Math.round(r * 0.032), hop = Math.round(r * 0.01), lo = Math.floor(r / 450), hi = Math.ceil(r / 70), out = [];
  let peak = 0; for (let i = 0; i < y.length; i++) peak = Math.max(peak, Math.abs(y[i]));
  for (let s = 0; s + N + hi < y.length; s += hop) {
    let e = 0; for (let i = 0; i < N; i++) e += y[s + i] * y[s + i];
    if (Math.sqrt(e / N) < peak * 0.06) { out.push(0); continue; }
    const rs = []; let best = 0;
    for (let L = lo; L <= hi; L++) { let c = 0, e2 = 0; for (let i = 0; i < N; i++) { c += y[s + i] * y[s + i + L]; e2 += y[s + i + L] * y[s + i + L]; } const v = c / Math.sqrt(e * e2 + 1e-12); rs.push(v); if (v > best) best = v; }
    let L = -1; for (let j = 1; j < rs.length - 1; j++) if (rs[j] >= 0.9 * best && rs[j] >= rs[j - 1] && rs[j] >= rs[j + 1]) { L = j + lo; break; } // shortest strong lag: avoids octave errors
    out.push(best > 0.55 && L > 0 ? r / L : 0);
  }
  return out.map((v, i) => { if (!v) return 0; const w = out.slice(Math.max(0, i - 2), i + 3).filter(Boolean).sort((a, b) => a - b); return w[w.length >> 1]; });
}
// tone shapes in semitones around the speaker's middle pitch
const TSHAPE = { 1: [3, 3], 2: [-1, 3], 3: [-2, -5, -1], 4: [4, -4], 0: [0, -1] };
async function drawPitch(hz, py) {
  const cv = $('#pitch'), msg = $('#pmsg'); if (!cv || !REC.url) return;
  try {
    const buf = await (await fetch(REC.url)).arrayBuffer(), ac = new (window.AudioContext || window.webkitAudioContext)();
    const au = await ac.decodeAudioData(buf), tr = pitchTrack(au.getChannelData(0), au.sampleRate); ac.close && ac.close();
    const v = tr.map((x, i) => [i, x]).filter(p => p[1]); if (v.length < 5) { msg.textContent = 'No clear voice found. Record again a little closer to the phone.'; cv.hidden = true; return; }
    const med = v.map(p => p[1]).sort((a, b) => a - b)[v.length >> 1], a = v[0][0], b = v[v.length - 1][0];
    const W = cv.width = cv.clientWidth * 2, H = cv.height = cv.clientHeight * 2, c = cv.getContext('2d');
    const X_ = i => 10 + (W - 20) * (i - a) / Math.max(1, b - a), Y_ = st => H / 2 - st * H / 20;
    const tones = py.split(' ').map(s => parseSyl(s).tone), n = tones.length || 1;
    c.lineCap = 'round'; c.lineWidth = 14; c.strokeStyle = css('--grid-soft');
    tones.forEach((t, k) => { const sh = TSHAPE[t] || TSHAPE[0], x0 = 10 + (W - 20) * k / n, x1 = 10 + (W - 20) * (k + 1) / n - 8; c.beginPath(); sh.forEach((st, j) => { const x = x0 + (x1 - x0) * j / (sh.length - 1); j ? c.lineTo(x, Y_(st)) : c.moveTo(x, Y_(st)); }); c.stroke(); });
    c.lineWidth = 5; c.strokeStyle = css('--ink'); c.beginPath(); let up = false;
    tr.forEach((x, i) => { if (i < a || i > b) return; if (!x) { up = false; return; } const st = 12 * Math.log2(x / med), px = X_(i), pyy = Y_(Math.max(-9, Math.min(9, st))); up ? c.lineTo(px, pyy) : c.moveTo(px, pyy); up = true; });
    c.stroke(); cv.hidden = false;
    msg.textContent = 'Dark line: your pitch. Light bands: the tone shapes, one per syllable. Aim for the same ups and downs; your own pitch level does not matter.';
  } catch (e) { msg.textContent = 'This browser cannot read the recording to show your pitch.'; }
}
