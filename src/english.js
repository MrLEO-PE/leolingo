// ================= English course: the same 36 stops for speakers of every language of the app (data/english.txt) =================
// 'en-id' = English for Indonesian speakers, with its own progress. X.nat = the language the learner already speaks:
// in these courses a word's w is English and its en (the meaning) is in the learner's language.
const ENK = ORDER.map(k => 'en-' + k), ALLK = [...ORDER, ...ENK];
const EN_CITY = ['London', 'New York', 'Sydney', 'Toronto', 'Dublin', 'Edinburgh', 'Auckland', 'San Francisco', 'Cape Town', 'Vancouver', 'Melbourne', 'Boston', 'Chicago', 'Manchester', 'Los Angeles', 'Perth', 'Liverpool', 'Miami',
  'Seattle', 'Cardiff', 'Brisbane', 'Glasgow', 'New Orleans', 'Wellington', 'Oxford', 'Washington', 'Bristol', 'Las Vegas', 'Honolulu', 'Belfast', 'Denver', 'Queenstown', 'Calgary', 'Philadelphia', 'Cambridge', 'Brighton'];
function enNum(n) { // 1..999,999
  const D = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'], T = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  if (n < 20) return D[n];
  if (n < 100) return T[Math.floor(n / 10)] + (n % 10 ? '-' + D[n % 10] : '');
  const [u, w, and] = n < 1000 ? [100, 'hundred', ' and '] : [1000, 'thousand', n % 1000 < 100 ? ' and ' : ' '], r = n % u;
  return enNum(Math.floor(n / u)) + ' ' + w + (r ? and + enNum(r) : '');
}
// the route's English is written out in full; people say the short forms
const contract = s => s.replace(/\bcannot\b/g, "can't").replace(/\bI am\b(?= \w)/g, "I'm").replace(/\b(do|does|did|is|are|was|were|have|has|could|would) not\b/gi, "$1n't").replace(/\bI have been\b/g, "I've been").replace(/\bI will\b/g, "I'll")
  .replace(/\b(it|that|he|she|what|where|there) is\b(?= \w)/gi, "$1's").replace(/\b(we|you|they) are\b(?= \w)/gi, "$1're");
function enCourse(k) {
  const c = ORDER.indexOf(k) + 1, home = ['Indonesia', 'Vietnam', 'China', 'the Philippines', 'the Philippines', 'Korea', 'Japan', 'Spain', 'France'][c - 1], sep = k === 'zh' || k === 'ja' ? '' : ' ', plainJa = s => k === 'ja' ? s.replace(/([^\x00-\x7f]) (?=[^\x00-\x7f])/g, '$1') : s, nat = t => plainJa(t.join(sep)), R = ROUTE[k], own = LANGS[k].lessons;
  const bare = s => s.replace(/[.,!?:"]/g, '').trim(), rows = [], extra = []; let cur, st;
  for (const l of ENSRC.split('\n')) { // each row: [English, meaning]
    if (!l || l.startsWith('//')) continue;
    const f = l.replace(/\{C\}/g, home).split(' | ');
    if (l.startsWith('= ')) { const [, kind, after, title] = f[0].match(/^= (\w+) (\d+) (.*)/); extra.push(cur = { kind, after: +after, title, note: f[c], L: [] }); }
    else if (cur) cur.L.push([f[0], f[c]]);
    else if (l[0] === '#') rows.push(st = { topic: f[c], w: [], d: [], b: [], p: [], m: [], n: 0 });
    else if (l[0] === 't') st.tip = f[c - 1].replace(/^t /, '');
    else if (l[0] === 'n') st.n = +l.slice(2);
    else if (l[0] === 'e') st.e = l.slice(2).split(' / ');
    else st[l[0]].push([f[0].slice(2), f[c]]);
  }
  rows.forEach((r, i) => { if (!r.e) return; // stops 18 to 36: this language's own route, turned around
    const L = own[i], pt = R.P.slice(-19)[i - 17], pair = b => [contract(b[0]), nat(b[1])];
    r.w = L.items.map((it, j) => [r.e[j] + '~' + it.pic, (R.W || {})[i + 1]?.[j] || it.w]); r.d = L.dialog.lines.map(x => [x[0] + '~' + contract(x[3]), plainJa(x[1])]); r.b = L.builds.map(pair); r.m = (L.mix || []).map(pair);
    r.p = pt.s.map(s => [contract(s[2]), plainJa(nat(pt.f).replace('{}', s[0]))]); });
  const long = rows.flatMap(r => r.w.map(x => x[0].split('~')[0])).filter(w => / /.test(w)).sort((a, b) => b.length - a.length);
  const tiles = s => { let t = bare(s); long.forEach(w => { t = t.replace(new RegExp("(^| )(" + w + ")(?= |$)", 'gi'), (_, a, b) => a + b.replace(/ /g, '_')); }); return t.split(' ').filter(Boolean).map(x => x.replace(/_/g, ' ')); }; // "thank you" is one tile
  const frame = ps => { // three sentences that differ in one place: what they share is the frame
    const W = ps.map(p => bare(p[0]).split(' ')), min = Math.min(...W.map(w => w.length)) - 1, same = f => W.every(w => f(w) === f(W[0])); let a = 0, z = 0;
    while (a < min && same(w => w[a])) a++; while (z < min - a && same(w => w[w.length - 1 - z])) z++;
    return { f: [...tiles(W[0].slice(0, a).join(' ')), '{}', ...tiles(W[0].slice(W[0].length - z).join(' '))], s: W.map((w, i) => [w.slice(a, w.length - z).join(' '), '', ps[i][1]]) }; };
  const it = ITEMS['en-' + k] = {}, turn = b => [b[1], tiles(b[0])];
  const lessons = rows.map((r, li) => ({ city: EN_CITY[li], native: EN_CITY[li], topic: r.topic, card: r.tip, nums: r.n, builds: r.b.map(turn), mix: r.m.map(turn), dialog: { lines: r.d.map(([x, m]) => [x[0], x.slice(2), '', m]) },
    items: r.w.map(([x, m]) => { const [w, pic] = x.split('~'), has = new RegExp('(^|\\W)' + w.replace(/^\w+/, x => x.replace(/e$/, '') + '(e|s|es|ed|ing|ling|er|ler)?') + '($|\\W)', 'i'), ex = [...r.b, ...r.d.map(([y, z]) => [y.slice(2), z]), ...r.p, ...r.m].find(s => has.test(s[0]) && bare(s[0]).toLowerCase() !== w);
      return it[w] = { w, py: '', en: m, pic, hook: ex ? `<b>${ex[0]}</b><br>${ex[1]}` : '', li }; }) }));
  const of = kind => extra.filter(x => x.kind === kind), ask = L => [L[1], L[L.length - 1]].map(l => [`What does this mean? “${l[0]}”`, [l[2], ...L.filter(x => x !== l).slice(0, 2).map(x => x[2])]]);
  const story = (t, after, lines) => ({ t, after, lines, qs: ask(lines) });
  return { flag: '🇬🇧', name: 'English', short: 'English', lang: 'en-GB', voice: /^en([-_]|$)/i, hello: 'Hello', nat: k, num: enNum, lessons, pats: rows.map(r => frame(r.p)),
    get tabs() { return TRAVEL.map(([cat, rs]) => [cat, [[cat, rs.map(r => [r[0], r[TCOL[k]]])]]]); },
    conv: [...of('conv').map(x => ({ t: x.title, after: x.after, turns: x.L.map(([e, m]) => { const [a, b] = e.split('~'), [p, q] = m.split('~'); return [[a, '', p], [q, tiles(b)]]; }) })),
      ...R.C.filter(x => x.after > 17).map(x => ({ ...x, turns: x.turns.map(([a, b]) => [[contract(a[2]), '', plainJa(a[0])], [nat(b[1]), tiles(contract(b[0]))]]) }))],
    stories: [...of('story').map(x => story(x.title, x.after, x.L.map(l => [l[0], '', l[1]]))), ...R.S.filter(x => x.after > 17).map(x => story(x.t, x.after, x.lines.map(l => [contract(l[2]), '', plainJa(l[0])])))],
    cmp: of('pair').map(x => [x.after, x.title, x.note, x.L.map(([e, m]) => [m, e])]), sounds: of('sound').filter(x => x.note !== '-').map(x => ({ id: x.title, tip: x.note, pairs: x.L.filter(l => l[1] !== '-').map(([e, m]) => { const en = m.split('/'); return e.split('/').map((w, i) => { const [a, pic] = w.split('~'); return { w: a, pic, en: en[i] }; }); }) })), free: of('free')[0].L.map(([w, q]) => [new RegExp('^' + w + '$'), q]) };
}
ORDER.forEach(k => { LANGS['en-' + k] = enCourse(k); });
// the phone's own language, when it is one of the app's languages: a first visitor sees the app in it, with the English course first
const OWN = (() => { const c = (navigator.language || '').toLowerCase().split('-')[0], k = { in: 'id', fil: 'tl' }[c] || c; return ORDER.includes(k) ? k : ''; })();
// how each speaker finds the English course on the language page
const LEARN_EN = { id: ['Belajar bahasa Inggris', 'Saya berbahasa Indonesia'], vi: ['Học tiếng Anh', 'Tôi nói tiếng Việt'], zh: ['学英语', '我说中文'], tl: ['Mag-aral ng Ingles', 'Tagalog ang wika ko'], ceb: ['Pagkat-on og Iningles', 'Bisaya akong pinulongan'], ko: ['영어 배우기', '저는 한국어를 해요'], ja: ['英語を学ぶ', '私は日本語を話します'], es: ['Aprender inglés', 'Hablo español'], fr: ['Apprendre l’anglais', 'Je parle français'] };
