// ================= talk practice: patterns, ear training, shadowing, conversations, daily mix =================
// Pattern frames for the Mandarin stops, by stop index. '{}' is the slot. Fills: [hanzi, pinyin, the whole sentence in English].
const ZH_PATS = [
 { f:['{}','很','好'], s:[['妈妈','mā ma','Mum is very well.'],['我','wǒ','I am very well.'],['你','nǐ','You are very well.'],['马','mǎ','The horse is very well.']] },
 { f:['{}','好','吗'], s:[['你','nǐ','Are you well?'],['他','tā','Is he well?'],['她','tā','Is she well?'],['妈妈','mā ma','Is mum well?']] },
 { f:['我','不','是','{}'], s:[['马','mǎ','I am not a horse.'],['妈妈','mā ma','I am not mum.'],['他','tā','I am not him.'],['她','tā','I am not her.']] },
 { f:['{}','个','人'], s:[['一','yí','One person'],['三','sān','Three people'],['四','sì','Four people'],['五','wǔ','Five people']] },
 { f:['我们','是','{}','个','人'], s:[['六','liù','We are six people.'],['七','qī','We are seven people.'],['八','bā','We are eight people.'],['十','shí','We are ten people.']] },
 { f:['我','要','{}'], s:[['喝水','hē shuǐ','I want to drink water.'],['吃饭','chī fàn','I want to eat.'],['喝茶','hē chá','I want to drink tea.'],['水','shuǐ','I want water.']] },
 { f:['{}','多少','钱'], s:[['这个','zhè ge','How much is this one?'],['茶','chá','How much is the tea?'],['水','shuǐ','How much is the water?'],['饭','fàn','How much is the rice?']] },
 { f:['我','喜欢','{}'], s:[['茶','chá','I like tea.'],['中国','zhōng guó','I like China.'],['你','nǐ','I like you.'],['喝茶','hē chá','I like drinking tea.']] },
 { f:['现在','{}'], s:[['三点','sān diǎn','It is three o\'clock now.'],['三点半','sān diǎn bàn','It is half past three now.'],['十点','shí diǎn','It is ten o\'clock now.'],['六点半','liù diǎn bàn','It is half past six now.']] },
 { f:['{}','在','哪里'], s:[['厕所','cè suǒ','Where is the toilet?'],['酒店','jiǔ diàn','Where is the hotel?'],['你','nǐ','Where are you?'],['妈妈','mā ma','Where is mum?']] },
 { f:['我','要','{}'], s:[['两杯茶','liǎng bēi chá','I want two cups of tea.'],['一瓶水','yì píng shuǐ','I want a bottle of water.'],['三杯水','sān bēi shuǐ','I want three cups of water.'],['两个','liǎng gè','I want two of them.']] },
 { f:['这个','是','{}','的'], s:[['我','wǒ','This is mine.'],['你','nǐ','This is yours.'],['她','tā','This is hers.'],['我朋友','wǒ péng you','This is my friend\'s.']] },
 { f:['我','去','{}'], s:[['酒店','jiǔ diàn','I am going to the hotel.'],['北京','běi jīng','I am going to Beijing.'],['上海','shàng hǎi','I am going to Shanghai.'],['厕所','cè suǒ','I am going to the toilet.']] },
 { f:['我','去','过','{}'], s:[['北京','běi jīng','I have been to Beijing.'],['上海','shàng hǎi','I have been to Shanghai.'],['中国','zhōng guó','I have been to China.'],['青岛','qīng dǎo','I have been to Qingdao.']] },
 { f:['我','想','{}'], s:[['喝茶','hē chá','I would like to drink tea.'],['去北京','qù běi jīng','I would like to go to Beijing.'],['吃饭','chī fàn','I would like to eat.'],['坐这里','zuò zhè lǐ','I would like to sit here.']] },
 { f:['我','有点','{}'], s:[['累','lèi','I am a bit tired.'],['饿','è','I am a bit hungry.'],['冷','lěng','I am a bit cold.'],['热','rè','I am a bit hot.']] },
 { f:['我','是','{}'], s:[['法国人','fǎ guó rén','I am French.'],['体育老师','tǐ yù lǎo shī','I am a PE teacher.'],['老师','lǎo shī','I am a teacher.'],['马来西亚人','mǎ lái xī yà rén','I am Malaysian.']] },
];
// Conversations: a local talks, you reply by building the sentence. after = stops that must be done first.
const ZH_CONV = [
 { t:'At the tea shop', after:8, turns:[
   [['你好！你要什么？','nǐ hǎo nǐ yào shén me','Hello! What would you like?'], ['I want to drink tea.',['我','要','喝','茶']]],
   [['你也吃饭吗？','nǐ yě chī fàn ma','Are you eating too?'], ['I am not eating rice.',['我','不','吃','饭']]],
   [['好。茶十五块。','hǎo chá shí wǔ kuài','OK. The tea is fifteen kuai.'], ['Too expensive!',['太','贵','了']]],
   [['十块，好吗？','shí kuài hǎo ma','Ten kuai, OK?'], ['OK, thank you.',['好','谢谢']]]] },
 { t:'A new friend', after:8, turns:[
   [['你好！你叫什么名字？','nǐ hǎo nǐ jiào shén me míng zi','Hello! What is your name?'], ['My name is Leo.',['我','叫','Leo']]],
   [['你是中国人吗？','nǐ shì zhōng guó rén ma','Are you Chinese?'], ['I am not Chinese.',['我','不','是','中国','人']]],
   [['你喜欢中国吗？','nǐ xǐ huan zhōng guó ma','Do you like China?'], ['I like China a lot.',['我','很','喜欢','中国']]],
   [['我们是朋友！','wǒ men shì péng you','We are friends!'], ['Thank you, goodbye!',['谢谢','再见']]]] },
 { t:'In a taxi', after:16, turns:[
   [['你好，你去哪里？','nǐ hǎo nǐ qù nǎ li','Hello, where are you going?'], ['I am going to the hotel.',['我','去','酒店']]],
   [['你会说中文吗？','nǐ huì shuō zhōng wén ma','Can you speak Chinese?'], ['I can speak a little Chinese.',['我','会','说','一点','中文']]],
   [['你来过武汉吗？','nǐ lái guo wǔ hàn ma','Have you been to Wuhan before?'], ['Never.',['没','来','过']]],
   [['一共三十块。','yí gòng sān shí kuài','Thirty kuai altogether.'], ['OK, thank you, goodbye.',['好','谢谢','再见']]]] },
 { t:'Evening at the hotel', after:16, turns:[
   [['你好！你几点吃饭？','nǐ hǎo nǐ jǐ diǎn chī fàn','Hello! What time do you eat?'], ['I eat at seven.',['我','七','点','吃饭']]],
   [['你饿吗？','nǐ è ma','Are you hungry?'], ['I am a bit hungry.',['我','有点','饿']]],
   [['你想喝什么？','nǐ xiǎng hē shén me','What would you like to drink?'], ['I want two cups of tea.',['我','要','两','杯','茶']]],
   [['我们明天去哪里？','wǒ men míng tiān qù nǎ li','Where are we going tomorrow?'], ['Tomorrow we are going to Shanghai.',['我们','明天','去','上海']]]] },
];
const pyOf = t => (IT[t] && IT[t].py) || '';
const doneN = () => S.done.length;
function allDone(n) { for (let i = 0; i < n; i++) if (!S.done.includes(i)) return false; return true; }
const doneLessons = () => S.done.filter(i => X.lessons[i]);
const pats = () => X.han ? doneLessons().filter(i => ZH_PATS[i]) : [];

// a pattern: pick the fill that matches the English, then build the sentence with another fill
function patSteps(li) {
  const p = ZH_PATS[li]; if (!p) return [];
  const a = Math.floor(Math.random() * p.s.length), b = (a + 1 + Math.floor(Math.random() * (p.s.length - 1))) % p.s.length;
  return [{ k: 'pattern', li, fi: a }, { k: 'build', en: p.s[b][2], tiles: p.f.map(t => t === '{}' ? p.s[b][0] : t) }];
}
function patSentence(p, f) {
  return { hz: p.f.join('').replace('{}', f[0]), py: p.f.map(t => t === '{}' ? f[1] : pyOf(t)).join(' ') };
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
const convOpen = () => ZH_CONV.map((c, i) => i).filter(i => allDone(ZH_CONV[i].after));
let LASTCONV = -1;
function convSteps() {
  const open = convOpen(), pool = open.length > 1 ? open.filter(i => i !== LASTCONV) : open, sc = pick(pool);
  LASTCONV = sc; Q_SP = speaker(pick(['f', 'm']));
  return ZH_CONV[sc].turns.map((_, t) => ({ k: 'chat', sc, t }));
}
let Q_SP = null;
const natural = sp => Object.assign({}, sp, { r: 1.05 }); // close to real speed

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
  const n = doneN(), au = hasAudio(), pn_ = pats().length, co = X.han ? convOpen().length : 0;
  const tile = (act, on, title, sub) => `<button class="tile" data-act="${act}" ${on ? '' : 'disabled'}><strong>${title}</strong><span>${sub}</span></button>`;
  return `<h2>Talk practice</h2><section class="today">
    ${tile('mix', learned().length >= 8, 'Daily mix', learned().length >= 8 ? 'Weak words from every stop, plus patterns' : 'Opens after stop 2')}
    ${X.han ? tile('pat', pn_, 'Patterns', pn_ ? `${pn_} sentence frames: swap a word, make a new sentence` : 'Opens after stop 1') : ''}
    ${tile('ear', n && au, 'Ear training', !au ? 'Needs a voice on this phone' : n ? 'Conversations at real speed, no text' : 'Opens after stop 1')}
    ${tile('shadow', n && au, 'Shadowing', !au ? 'Needs a voice on this phone' : n ? 'Say it with the voice, record, compare' : 'Opens after stop 1')}
    ${X.han ? tile('story', storiesOpen().length, 'Stories', storiesOpen().length ? `${storiesOpen().length} short reads with only words you know` : 'Opens after stop 8') : ''}
    ${X.han ? tile('chat', co, 'Conversations', co ? `${co} of ${ZH_CONV.length} open: reply to a local` : 'Opens after stop 8') : ''}
  </section>`;
}

// ---- sentences on the spaced schedule: sentence-building lines, patterns and conversation replies ----
const tilePy = t => X.han ? (IT[t] ? IT[t].py : [...t].filter(isHan).map(ch => IT[ch] ? IT[ch].py : '·').join(' ')) : '';
const mkSent = (en, tiles) => ({ sid: tiles.join('|'), en, tiles, hz: tiles.join(X.han ? '' : ' '), py: tiles.map(tilePy).filter(Boolean).join(' ') });
function lessonSents(li) {
  const L = X.lessons[li], out = L.builds.map(b => mkSent(b[0], b[1]));
  const p = X.han && ZH_PATS[li]; if (p) p.s.forEach(f => out.push(mkSent(f[2], p.f.map(t => t === '{}' ? f[0] : t))));
  return out;
}
const convSents = sc => ZH_CONV[sc].turns.map(t => mkSent(t[1][0], t[1][1]));
function sentAll() {
  const m = {};
  doneLessons().forEach(li => lessonSents(li).forEach(x => m[x.sid] = x));
  if (X.han) convOpen().forEach(sc => convSents(sc).forEach(x => m[x.sid] = x));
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
const ZH_STORIES = [
 { t:'Tea or water?', after:8, lines:[
   ['她是我朋友。','tā shì wǒ péng you','She is my friend.'],
   ['她是中国人。','tā shì zhōng guó rén','She is Chinese.'],
   ['她很喜欢喝茶。','tā hěn xǐ huan hē chá','She really likes drinking tea.'],
   ['我也喜欢喝茶。','wǒ yě xǐ huan hē chá','I like drinking tea too.'],
   ['这个茶多少钱？','zhè ge chá duō shao qián','How much is this tea?'],
   ['五十块。','wǔ shí kuài','Fifty kuai.'],
   ['太贵了！我们不要。','tài guì le wǒ men bú yào','Too expensive! We do not want it.'],
   ['我们喝水。','wǒ men hē shuǐ','We drink water.']],
   qs:[['Who likes tea?',['Both of them','Only her','Nobody']],['What do they drink in the end?',['Water','Tea','Nothing']]] },
 { t:'Dinner for six', after:8, lines:[
   ['我们几个人？','wǒ men jǐ gè rén','How many of us are there?'],
   ['我们六个人。','wǒ men liù gè rén','There are six of us.'],
   ['我要吃饭，也要喝水。','wǒ yào chī fàn yě yào hē shuǐ','I want to eat, and I want water too.'],
   ['她不吃饭，她要喝茶。','tā bù chī fàn tā yào hē chá','She is not eating, she wants tea.'],
   ['这个多少钱？','zhè ge duō shao qián','How much is this?'],
   ['八十块。不贵！','bā shí kuài bú guì','Eighty kuai. Not expensive!']],
   qs:[['How many people are eating?',['Six','Eight','Ten']],['What does she want?',['Tea','Rice','Water']]] },
 { t:'A cold day in Harbin', after:16, lines:[
   ['今天星期六。','jīn tiān xīng qī liù','Today is Saturday.'],
   ['天气很冷。','tiān qì hěn lěng','The weather is very cold.'],
   ['现在八点半。','xiàn zài bā diǎn bàn','It is half past eight now.'],
   ['我想去喝茶。','wǒ xiǎng qù hē chá','I would like to go and drink tea.'],
   ['我朋友在酒店。','wǒ péng you zài jiǔ diàn','My friend is at the hotel.'],
   ['酒店不远，我坐出租车去。','jiǔ diàn bù yuǎn wǒ zuò chū zū chē qù','The hotel is not far, I take a taxi.'],
   ['我们喝了两杯茶。','wǒ men hē le liǎng bēi chá','We drank two cups of tea.'],
   ['一共四十块，不贵。','yí gòng sì shí kuài bú guì','Forty kuai altogether, not expensive.']],
   qs:[['What is the weather like?',['Cold','Hot','Nice']],['How does he get to the hotel?',['By taxi','By metro','On foot']]] },
 { t:'My older sister', after:16, lines:[
   ['我姐姐二十八岁。','wǒ jiě jie èr shí bā suì','My older sister is twenty-eight.'],
   ['她会说一点中文。','tā huì shuō yì diǎn zhōng wén','She can speak a little Chinese.'],
   ['她去过北京，没去过上海。','tā qù guo běi jīng méi qù guo shàng hǎi','She has been to Beijing, but never to Shanghai.'],
   ['她昨天来青岛了。','tā zuó tiān lái qīng dǎo le','She came to Qingdao yesterday.'],
   ['她有点累，也有点饿。','tā yǒu diǎn lèi yě yǒu diǎn è','She is a bit tired and a bit hungry.'],
   ['我们现在去吃饭。','wǒ men xiàn zài qù chī fàn','We are going to eat now.']],
   qs:[['How old is the sister?',['28','18','8']],['Where has she never been?',['Shanghai','Beijing','Qingdao']]] },
];
const storiesOpen = () => ZH_STORIES.map((x, i) => i).filter(i => allDone(ZH_STORIES[i].after));
// split a line into known words (longest match) so each can be tapped for its meaning
function segLine(hz, py) {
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
  const open = storiesOpen(), seen = S.stories || {}, si = open.slice().sort((a, b) => (seen[a] || 0) - (seen[b] || 0))[0], T = ZH_STORIES[si];
  view = 'gym'; document.body.classList.add('focus'); fb.hidden = true; pn.hidden = true;
  const sp = speaker('f');
  app.innerHTML = `<div class="top"><button class="btn quiet" data-act="home">Leave</button></div>
    <div class="stack"><h1>${esc(T.t)}</h1><p class="muted">Tap a word for its meaning, a line's 🔊 to hear it. Try to understand before you open the English.</p>
    <div class="row"><button class="btn" id="all">🔊 Play the whole story</button></div>
    <div class="card story">${T.lines.map(l => `<p>${segLine(l[0], l[1])} <button class="btn quiet" data-say="${esc(l[0])}" aria-label="Hear this line">🔊</button><br><small class="muted en" hidden>${esc(l[2])}</small></p>`).join('')}</div>
    <div class="row"><button class="btn quiet" id="ens">Show the English</button><button class="btn primary" id="qs">Questions</button></div></div>`;
  $('#all').onclick = () => say(T.lines.map(l => l[0]), T.lines.map(() => sp));
  $('#ens').onclick = () => app.querySelectorAll('.en').forEach(e => e.hidden = !e.hidden);
  app.querySelector('.story').addEventListener('click', e => {
    const g = e.target.closest(".wseg"); if (!g) return;
    app.querySelectorAll('.wseg.on').forEach(x => x.classList.remove('on')); g.classList.add('on');
    const it = IT[g.dataset.w], gl = { e: '📖', n: `${g.dataset.w} ${g.dataset.p}${it ? ': ' + it.en : ''}`, g: 'f', k: 0 };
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
