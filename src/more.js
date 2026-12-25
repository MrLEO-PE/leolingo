// ================= Korean, Japanese, Spanish and French: numbers, sounds, and Latin letters for the two scripts =================
// their 36 stops come from data/route/ (start.txt = the English plan of stops 1 to 17), the phrasebook and dictionary from the shared tables
function koNum(n) { // 1..999,999 with the numbers used for money (일, 이, 삼)
  const D = '영일이삼사오육칠팔구', under = m => [[1000, '천'], [100, '백'], [10, '십'], [1, '']].reduce((s, [v, c]) => { const d = Math.floor(m / v) % 10; return s + (d ? (d === 1 && c ? '' : D[d]) + c : ''); }, '');
  const w = Math.floor(n / 1e4), r = n % 1e4; return [w ? (w === 1 ? '' : under(w)) + '만' : '', r ? under(r) : ''].filter(Boolean).join(' ');
}
function jaNum(n) {
  const D = '零一二三四五六七八九', under = m => [[1000, '千'], [100, '百'], [10, '十'], [1, '']].reduce((s, [v, c]) => { const d = Math.floor(m / v) % 10; return s + (d ? (d === 1 && c ? '' : D[d]) + c : ''); }, '');
  const w = Math.floor(n / 1e4), r = n % 1e4; return (w ? under(w) + '万' : '') + (r ? under(r) : '');
}
function esNum(n) {
  const D = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'];
  const T = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'], H = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];
  if (n < 30) return D[n];
  if (n < 100) return T[Math.floor(n / 10)] + (n % 10 ? ' y ' + D[n % 10] : '');
  if (n === 100) return 'cien';
  if (n < 1000) return H[Math.floor(n / 100)] + (n % 100 ? ' ' + esNum(n % 100) : '');
  const w = Math.floor(n / 1000), r = n % 1000; return (w === 1 ? '' : esNum(w).replace(/veintiuno$/, 'veintiún').replace(/uno$/, 'un') + ' ') + 'mil' + (r ? ' ' + esNum(r) : '');
}
function frNum(n, before) { // before: another number word follows, so quatre-vingts and cents lose their s
  const D = ['', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf'], T = ['', '', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante', 'soixante', 'quatre-vingt', 'quatre-vingt'];
  if (n < 20) return D[n];
  if (n < 100) { const t = Math.floor(n / 10), o = t === 7 || t === 9 ? n % 20 : n % 10; return !o ? T[t] + (t === 8 && !before ? 's' : '') : T[t] + ((o === 1 || o === 11) && t < 8 ? ' et ' : '-') + D[o]; }
  if (n < 1000) { const h = Math.floor(n / 100), r = n % 100; return (h > 1 ? D[h] + ' ' : '') + 'cent' + (h > 1 && !r && !before ? 's' : '') + (r ? ' ' + frNum(r, before) : ''); }
  const w = Math.floor(n / 1000), r = n % 1000; return (w > 1 ? frNum(w, true) + ' ' : '') + 'mille' + (r ? ' ' + frNum(r) : '');
}
// Korean in Latin letters (the official romanisation), with the sound changes between syllables: 합니다 = hamnida, 좋아요 = joayo
function koRom(text) {
  const C = ['g', 'kk', 'n', 'd', 'tt', 'r', 'm', 'b', 'pp', 's', 'ss', '', 'j', 'jj', 'ch', 'k', 't', 'p', 'h'], V = ['a', 'ae', 'ya', 'yae', 'eo', 'e', 'yeo', 'ye', 'o', 'wa', 'wae', 'oe', 'yo', 'u', 'wo', 'we', 'wi', 'yu', 'eu', 'ui', 'i'];
  // each final: [sound at the end, what stays before a vowel, what moves to the next syllable]
  const F = [['', '', ''], ['k', '', 'g'], ['k', '', 'kk'], ['k', 'k', 's'], ['n', '', 'n'], ['n', 'n', 'j'], ['n', '', 'n'], ['t', '', 'd'], ['l', '', 'r'], ['k', 'l', 'g'], ['m', 'l', 'm'], ['l', 'l', 'b'], ['l', 'l', 's'], ['l', 'l', 't'], ['p', 'l', 'p'], ['l', '', 'r'], ['m', '', 'm'], ['p', '', 'b'], ['p', 'p', 's'], ['t', '', 's'], ['t', '', 'ss'], ['ng', 'ng', ''], ['t', '', 'j'], ['t', '', 'ch'], ['k', '', 'k'], ['t', '', 't'], ['p', '', 'p'], ['', '', '']];
  const ch = [...text], S = ch.map(c => { const n = c.charCodeAt(0) - 0xAC00; return n >= 0 && n < 11172 ? [Math.floor(n / 588), Math.floor(n % 588 / 28), n % 28] : null; });
  let out = '', on = null; // on: the onset the syllable before has changed
  S.forEach((s, i) => {
    if (!s) { out += ch[i]; on = null; return; }
    const [c, v, f] = s, nx = S[i + 1]; let start = on == null ? C[c] : on, end = F[f][0]; on = null;
    if (nx && f) {
      const n = nx[0], H = f === 27 || f === 6 || f === 15; // ㅎ, ㄶ, ㅀ
      if (n === 11) { end = F[f][1]; on = F[f][2]; if (nx[1] === 20) { if (f === 7) on = 'j'; if (f === 25) on = 'ch'; } if (f === 21) on = null; }
      else if (H && { 0: 1, 3: 1, 12: 1 }[n]) on = { 0: 'k', 3: 't', 12: 'ch' }[n];
      else if (H && n === 9) on = 'ss';
      else if (f === 27 && n === 2) end = 'n';
      else if (n === 18 && 'ktp'.includes(end)) { on = f === 22 || f === 23 ? 'ch' : end; end = ''; }
      else if ((n === 2 || n === 6) && 'ktp'.includes(end)) end = { k: 'ng', t: 'n', p: 'm' }[end];
      else if (n === 5 && end !== 'l') { if (end === 'n') { end = 'l'; on = 'l'; } else { on = 'n'; end = { k: 'ng', t: 'n', p: 'm' }[end] || end; } }
      else if (end === 'l' && (n === 5 || n === 2)) on = 'l';
    }
    out += start + V[v] + end;
  });
  return out;
}
// Japanese in Latin letters: the reading of every word of the app (data/ja-read.txt, made by tools/make_ja.py), kana by rule, the rest longest known piece first
let JA_M; const jaMap = () => JA_M || (JA_M = new Map(JA_R.trim().split('\n').map(l => l.split('|'))));
const KANA = (() => { const m = {}, R = { '': 'アイウエオ', k: 'カキクケコ', g: 'ガギグゲゴ', s: 'サシスセソ', z: 'ザジズゼゾ', t: 'タチツテト', d: 'ダヂヅデド', n: 'ナニヌネノ', h: 'ハヒフヘホ', b: 'バビブベボ', p: 'パピプペポ', m: 'マミムメモ', r: 'ラリルレロ' };
  for (const c in R) [...R[c]].forEach((k, i) => { m[k] = c + 'aiueo'[i]; }); return Object.assign(m, { シ: 'shi', チ: 'chi', ツ: 'tsu', フ: 'fu', ジ: 'ji', ヂ: 'ji', ヅ: 'zu', ヤ: 'ya', ユ: 'yu', ヨ: 'yo', ワ: 'wa', ヲ: 'o', ン: 'n' }); })();
function kanaRom(s) {
  let o = ''; const t = [...s].map(c => /[ぁ-ゖ]/.test(c) ? String.fromCharCode(c.charCodeAt(0) + 96) : c);
  for (let i = 0; i < t.length; i++) { const c = t[i], y = { ャ: 'a', ュ: 'u', ョ: 'o', ァ: 'a', ィ: 'i', ゥ: 'u', ェ: 'e', ォ: 'o' }[c];
    if (c === 'ッ') { const n = KANA[t[i + 1]] || ''; o += n.startsWith('ch') ? 't' : n[0] || ''; }
    else if (c === 'ー') o = o.replace(/[aiueo]$/, v => ({ a: 'ā', i: 'ii', u: 'ū', e: 'ē', o: 'ō' })[v]);
    else if (y) o = o.replace(/(sh|ch|j|f|t|d|w|[a-z])?([aiueo])$/, (_, k, v) => 'ャュョ'.includes(c) ? (/^(sh|ch|j)$/.test(k) ? k + y : (k || '') + 'y' + y) : (k || (v === 'u' ? 'w' : '')) + y);
    else o += KANA[c] || c; }
  return o.replace(/ou/g, 'ō').replace(/oo/g, 'ō').replace(/uu/g, 'ū');
}
function jaCut(s) { // a text without spaces -> known pieces, longest first; です is cut off before, so that どこです is not read as どこで + す
  if (/.です|です./.test(s) && s !== 'ですか') return s.split(/(ですか|でした|です)/).filter(Boolean).flatMap(jaCut);
  const m = jaMap(), t = [...s], out = [];
  for (let i = 0; i < t.length;) { let n = Math.min(9, t.length - i); for (; n > 1 && !m.has(t.slice(i, i + n).join('')); n--); const w = t.slice(i, i + n).join('');
    const last = out[out.length - 1]; if (n === 1 && !m.has(w) && last && !last.k && /[\p{L}ー]/u.test(w)) last.w += w; else out.push({ w, k: m.has(w) }); i += n; }
  return out.map(x => x.w);
}
const JA_P = /[、。，．！？!?・「」]/g;
function jaRom(text) {
  const m = jaMap(); return text.replace(/何(?=\s*(です|の|と|で))/g, 'なん').replace(JA_P, ' ').split(/\s+/).filter(Boolean).map(w => m.get(w) || jaCut(w).map(p => m.get(p) || kanaRom(p).replace(/[一-鿿]+/g, '')).filter(Boolean).join(' ')).join(' ');
}
const ROMKEY = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z]/g, '').replace(/ou|oo/g, 'o').replace(/uu/g, 'u').replace(/([aei])\1/g, '$1').replace(/si/g, 'shi').replace(/ti/g, 'chi').replace(/([^s]|^)tu/g, '$1tsu').replace(/hu/g, 'fu').replace(/zi/g, 'ji'); // typed answers: long marks and small spelling habits do not count
// two words, one small difference (Practice, Listen): [name, tip, pairs of word~picture~meaning]
const snd = L => L.map(([id, tip, ps]) => ({ id, tip, pairs: ps.split(' | ').map(p => p.split(' / ').map(x => { const [w, pic, en] = x.split('~'); return { w, pic, en }; })) }));
const SOUNDS = {
  ko: snd([
    ['b p pp', 'ㅂ is soft. ㅍ comes with a puff of air: hold a hand in front of your mouth. ㅃ is tight, with no air at all.', '불~🔥~fire / 풀~🌿~grass | 방~🛏️~room / 빵~🍞~bread | 불~🔥~fire / 뿔~🦌~horn | 비~🌧️~rain / 피~🩸~blood'],
    ['g k kk', 'ㄱ is soft, ㅋ has a puff of air, ㄲ is tight with no air.', '굴~🦪~oyster / 꿀~🍯~honey | 공~⚽~ball / 콩~🫘~bean | 개~🐕~dog / 깨~🌱~sesame'],
    ['d t tt', 'ㄷ is soft, ㅌ has a puff of air, ㄸ is tight with no air.', '달~🌙~moon / 딸~👧~daughter | 달~🌙~moon / 탈~🎭~mask'],
    ['j ch jj', 'ㅈ is soft, ㅊ has a puff of air, ㅉ is tight with no air.', '자요~😴~to sleep / 짜요~🧂~salty | 자요~😴~to sleep / 차요~🥶~cold to touch'],
    ['s ss', 'ㅅ is light, almost with an h. ㅆ is strong and tight.', '사요~🛍️~to buy / 싸요~🏷️~cheap | 살~🎂~years old / 쌀~🍚~uncooked rice'],
    ['eo o', 'ㅓ: open mouth, lips relaxed. ㅗ: lips round and small.', '커피~☕~coffee / 코피~🩸~nosebleed | 벌~🐝~bee / 볼~😊~cheek | 거기~👉~there / 고기~🥩~meat'],
    ['eu u', 'ㅡ: lips flat, like a small smile. ㅜ: lips round.', '글~✍️~writing / 굴~🦪~oyster | 그~👨~he, that / 구~9️⃣~nine'],
    ['n ng m', 'ㄴ: tongue behind the teeth. ㅇ: back of the tongue, through the nose. ㅁ: lips closed.', '반~🌗~half / 방~🛏️~room | 산~⛰️~mountain / 상~🏆~prize | 강~🏞️~river / 감~🟠~persimmon']]),
  ja: snd([
    ['long vowel', 'A long vowel lasts two beats. Clap it: o-ba-sa-n is four beats, o-ba-a-sa-n is five.', 'おばさん~👩~aunt / おばあさん~👵~grandmother | おじさん~👨~uncle / おじいさん~👴~grandfather | ビル~🏢~building / ビール~🍺~beer | ここ~📍~here / 高校~🏫~high school'],
    ['double consonant', 'The small っ is one beat of silence before the next sound.', '来て~👋~come! / 切って~✂️~cut! | 音~🔊~sound / 夫~👨~husband | 坂~⛰️~slope / 作家~✍️~writer'],
    ['su tsu', 'つ starts with a small t, like the end of "cats".', '月~🌙~moon / 好き~❤️~to like | 夏~☀️~summer / ナス~🍆~eggplant'],
    ['pitch', 'Same letters, another melody: rain and chopsticks start high and fall, candy and bridge start low and rise.', '雨~🌧️~rain / 飴~🍬~candy | 箸~🥢~chopsticks / 橋~🌉~bridge'],
    ['n', 'ん is a full beat on its own: ki-n-e-n, not ki-ne-n.', '禁煙~🚭~no smoking / 記念~🎉~memory of a day']]),
  es: snd([
    ['r rr', 'One r is a single tap of the tongue, rr is a motor.', 'pero~↔️~but / perro~🐕~dog | caro~💎~expensive / carro~🚗~car | ahora~⏰~now / ahorra~🐖~he saves money'],
    ['n ñ', 'ñ is like the ny in canyon.', 'cana~👴~grey hair / caña~🎣~fishing rod | mono~🐒~monkey / moño~🎀~bow | pena~😢~sorrow / peña~🪨~rock'],
    ['stress', 'The written accent shows the loud syllable, and it can change the word.', 'papa~🥔~potato / papá~👨~dad | hablo~🗣️~I speak / habló~⏮️~he spoke | esta~👇~this one / está~📍~is (place)'],
    ['s j', 'j is a strong h from the back of the throat.', 'casa~🏠~house / caja~📦~box | rosa~🌹~rose / roja~🔴~red'],
    ['r d', 'Between two vowels, d is soft, like the th in "this"; r is a tap.', 'cara~🙂~face / cada~🔂~each | toro~🐂~bull / todo~💯~everything']]),
  fr: snd([
    ['u ou', 'u: say "ee" and round your lips without moving the tongue. ou: like "oo" in food.', 'rue~🏘️~street / roue~🛞~wheel | dessus~⬆️~on top / dessous~⬇️~underneath | vu~👀~seen / vous~🫵~you'],
    ['an on', 'an: open mouth, through the nose. on: small round mouth, through the nose.', "vent~💨~wind / vont~🚶~(they) go | blanc~⚪~white / blond~👱~blond | cent~💯~a hundred / son~🔊~sound"],
    ['in an', 'in: like a smile, through the nose. an: open mouth, jaw down.', 'vin~🍷~wine / vent~💨~wind | bain~🛁~bath / banc~🪑~bench'],
    ['s z', 'One s between two vowels is a z. Two s stay an s.', 'poisson~🐟~fish / poison~☠️~poison | dessert~🍰~dessert / désert~🏜️~desert | coussin~🛋️~cushion / cousin~👦~cousin'],
    ['eu ou', 'eu: lips round, tongue forward. ou: lips round, tongue back.', 'deux~2️⃣~two / doux~🧸~soft | jeu~🎲~game / joue~😊~cheek'],
    ['last letter', 'The last consonant is silent, until an e follows it.', 'petit~👦~small (a boy) / petite~👧~small (a girl) | grand~👨~tall (a man) / grande~👩~tall (a woman) | vert~🟢~green / verte~🥬~green (salad)']]),
};
