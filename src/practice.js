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
const natural = sp => Object.assign({}, sp, { r: Math.min(1.1, sp.r + 0.2) }); // close to real speed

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
    <p class="say" id="recmsg"></p>
    <div class="row"><button class="btn primary" data-act="shnext">Next line</button></div></div>`;
  say(r.w);
  const both = $('#both');
  new MutationObserver(() => { both.hidden = !REC.url; }).observe($('[data-playme]'), { attributes: true });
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
    ${X.han ? tile('chat', co, 'Conversations', co ? `${co} of ${ZH_CONV.length} open: reply to a local` : 'Opens after stop 8') : ''}
  </section>`;
}
