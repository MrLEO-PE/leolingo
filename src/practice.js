// ================= quick briefs: little words with no exact English match, explained side by side; keyed by city =================
// each: [title, rows [word, pronunciation or '', what it does, example], tip]
const BR_ID = ['Sudah, belum, pernah, baru', [
  ['sudah / udah', '', 'already, done', 'Udah makan? Have you eaten?'],
  ['belum', '', 'not yet: the polite no', 'Belum. Not yet (maybe later).'],
  ['pernah', '', 'ever, at least once in your life', 'Pernah ke Bali? Have you ever been to Bali?'],
  ['baru', '', 'just, a moment ago', 'Aku baru makan. I have just eaten.']],
  'Indonesian verbs never change for time: these small words do that job. Answer an udah? question with udah or belum, never tidak.'];
const BR_VI = ['Đã, rồi, chưa, từng', [
  ['đã', '', 'marks the past, often left out', 'Tôi đã ăn. I ate.'],
  ['rồi', '', 'already, done (at the end)', 'Tôi ăn rồi. I have eaten.'],
  ['chưa', '', 'not yet; at the end it asks "yet?"', 'Ăn cơm chưa? Have you eaten yet?'],
  ['từng', '', 'ever, at least once in your life', 'Tôi từng đi Huế. I have been to Huế.']],
  'Like Chinese, Vietnamese has no tenses, only markers: rồi works like 了, từng like 过. Answer a chưa? question with rồi (yes) or chưa (not yet), not không.'];
const BR_TL = ['Na, pa, hindi pa, naka-', [
  ['na', '', 'already, now: the change has happened', 'Kumain na ako. I have eaten.'],
  ['pa', '', 'still, yet', 'Gutom pa ako. I am still hungry.'],
  ['hindi pa', '', 'not yet: the polite no', 'Kumain ka na? Hindi pa. Have you eaten? Not yet.'],
  ['naka- (nakapunta)', '', 'have been, have managed to', 'Nakapunta ka na sa Coron? Have you been to Coron?']],
  'Na and pa are tiny but everywhere: na means it has happened, pa means not yet or still. The verb itself also changes shape (kumain ate, kakain will eat).'];
const BR_CEB = ['Na, pa, wala pa, naka-', [
  ['na', '', 'already, now: the change has happened', 'Nikaon na ko. I have eaten.'],
  ['pa', '', 'still, yet', 'Gigutom pa ko. I am still hungry.'],
  ['wala pa', '', 'not yet: the polite no', 'Nikaon ka na? Wala pa. Have you eaten? Not yet.'],
  ['naka- (nakaadto)', '', 'have been, have managed to', 'Nakaadto ka na sa Malapascua? Have you been to Malapascua?']],
  'Same idea as Tagalog: na means it has happened, pa means not yet or still. For things that did not happen, say wala, not dili.'];
const BRIEF = {
  zh: { Qingdao: ['了, 过 and 已经: only 已经 has an English word', [
    ['了', 'le', '"it happened" or "it changed". English shows this with the past tense, not a word', '我吃了。 I ate. 下雨了。 It is raining now.'],
    ['过', 'guo', '"at least once in my life": an experience', '我去过北京。 I have been to Beijing.'],
    ['已经', 'yǐ jīng', 'already: sooner than expected; before the verb, with 了 at the end', '我已经吃了。 I already ate.']],
    'Quick test: it happened? 了. Ever in your life? 过. Already, earlier than expected? 已经…了. To say no, use 没 and drop 了: 我没吃 (I did not eat), 我没去过 (I have never been).'],
    Shenzhen: ['有, 有点 and 过: three things English says with "have" or "a bit"', [
    ['有', 'yǒu', 'to have, there is; before a thing', '我有一个问题。 I have a question.'],
    ['有点', 'yǒu diǎn', 'a bit, and I am not happy about it; before an adjective', '今天有点冷。 It is a bit cold today.'],
    ['过', 'guo', 'have done it before; after the verb', '我去过北京。 I have been to Beijing.']],
    'Before a thing? 有. Before an adjective? 有点. After a verb? 过.'] },
  id: { Lombok: BR_ID, Manado: BR_ID },
  vi: { 'Quy Nhơn': BR_VI },
  tl: { Batangas: BR_TL, Coron: BR_TL },
  ceb: { Camiguin: BR_CEB, Malapascua: BR_CEB },
  ko: { Suwon: ['은/는, 이/가, 을/를, 에/에서: the small endings', [
    ['은 / 는', 'eun / neun', 'the topic, "as for ..."', '저는 학생이에요. As for me, I am a student.'],
    ['이 / 가', 'i / ga', 'who or what does it, or is there', '친구가 있어요. I have a friend.'],
    ['을 / 를', 'eul / reul', 'the thing you act on', '커피를 마셔요. I drink coffee.'],
    ['에 / 에서', 'e / eseo', 'to a place / at a place where you do something', '집에 가요. I go home. 집에서 먹어요. I eat at home.']],
    'The first form comes after a consonant, the second after a vowel (에 and 에서 never change). In fast speech people often drop them, and they still understand you.'],
    Gyeongju: ['하나 or 일? Two sets of numbers', [
    ['하나, 둘, 셋, 넷, 다섯', 'hana, dul, set, net, daseot', 'things, people, hours, age', '커피 두 잔, 세 명, 네 시'],
    ['일, 이, 삼, 사, 오', 'il, i, sam, sa, o', 'money, dates, minutes, phone numbers', '삼천 원, 오 분']],
    'Counting something you can touch? 하나, 둘. Reading digits? 일, 이.'] },
  ja: { Osaka: ['は, が, を, に, で: the small words after a word', [
    ['は', 'wa', 'the topic, "as for ..."', '私は 学生です。 I am a student.'],
    ['が', 'ga', 'who or what; always with 好き, 欲しい, あります', 'お茶が 好きです。 I like tea.'],
    ['を', 'o', 'the thing you act on', '水を 飲みます。 I drink water.'],
    ['に', 'ni', 'to a place, at a time', '家に 帰ります。 I go home.'],
    ['で', 'de', 'at a place where you do something, or by what means', 'バスで 行きます。 I go by bus.']],
    'They come after the word, not before. If you forget one, people still understand you.'] },
  es: { Barcelona: ['ser or estar: two ways to say "to be"', [
    ['soy, eres, es', '', 'who, what, from where: it does not change today', 'Soy profesor. Soy de Francia.'],
    ['estoy, estás, está', '', 'how you feel, where things are: today, now', 'Estoy cansado. El hotel está aquí.'],
    ['hay', '', 'there is, there are', 'Hay un hotel cerca.']],
    'Quick test: can it change in an hour? estar. Is it who you are? ser.'],
    'San Juan': ['por or para: two ways to say "for"', [
    ['para', '', 'for someone, in order to, towards', 'Este regalo es para ti.'],
    ['por', '', 'because of, through, in exchange for', 'Gracias por la comida.']],
    'Para looks forward to a goal. Por looks back at a reason. And learn por favor, por ejemplo, por qué as whole pieces.'] },
  fr: { Bordeaux: ['du, de la, des, de: how French says "some"', [
    ['du', '', 'some, before a masculine word', 'du café, du riz'],
    ['de la', '', 'some, before a feminine word', 'de la viande'],
    ["de l'", '', 'some, before a vowel', "de l'eau"],
    ['des', '', 'some, several things', 'des fruits'],
    ['pas de', '', 'after a "not", always de', 'Je ne bois pas de café.']],
    'English can leave "some" out. French cannot: say du café, never just café.'],
    Marseille: ['ne ... pas: a "not" in two pieces', [
    ['ne + verb + pas', '', 'not', 'Je ne comprends pas.'],
    ["n' + vowel", '', 'before a vowel', "Je n'aime pas le café."],
    ['ne + verb + jamais', '', 'never', 'Je ne bois jamais de café.']],
    'When people talk, the ne disappears: je comprends pas. The pas is the part to listen for.'] },
};
const briefOf = L => (BRIEF[lang] || {})[L.city];
const briefHtml = b => `<div class="card brief"><h3>Quick brief: ${b[0]}</h3><div class="bl">${b[1].map(r => `<div class="br"><b${X.han ? ' class="han"' : ''}>${r[0]}${r[1] ? `<small>${r[1]}</small>` : ''}</b><div><span>${r[2]}</span><i${X.han ? ' class="han"' : ''}>${r[3]}</i></div></div>`).join('')}</div><p class="tip">${b[2]}</p></div>`;
// ================= "Known for": what each stop's city is famous for (traditions, food, places); index = stop number =================
const JB_KNOWN = ['The causeway to Singapore, crossed by hundreds of thousands of people every day', 'Chingay: a yearly night parade of the Old Chinese Temple, with lion dances and giant flags', 'Laksa Johor, made with spaghetti instead of rice noodles'];
const KNOWN = {
  zh: [
    ['Peking roast duck, sliced at the table and rolled in thin pancakes', 'Hutongs: old alleys of courtyard houses', 'The Great Wall, about an hour north of the city'],
    ['The start of the Silk Road to Central Asia and Europe', 'A Ming city wall you can cycle all the way round', 'The Muslim Quarter street food, like ròujiāmó, meat in a flat bun'],
    ['Giant pandas at the Panda Base', 'Spicy hotpot shared from one bubbling pot', 'Teahouses in People\'s Park, where some people have their ears cleaned'],
    ['The "City of Eternal Spring", mild all year', 'Dounan, one of Asia\'s biggest flower markets', 'Crossing-the-bridge noodles (过桥米线): raw ingredients cooked in a bowl of hot broth'],
    ['Karst peaks along the Li River, printed on the 20 yuan note', 'Guilin rice noodles for breakfast', 'The Longji rice terraces in the nearby hills'],
    ['Dim sum with morning tea (早茶), often taken with the whole family', 'Cantonese, spoken here more than Mandarin at home', 'The Canton Fair, China\'s oldest trade fair'],
    ['West Lake, painted and written about for a thousand years', 'Longjing (Dragon Well) green tea grown in the hills around the lake'],
    ['The Bund: old banks on one side of the river, skyscrapers on the other', 'Xiaolongbao, soup dumplings', 'Shanghainese, a local language Mandarin speakers cannot follow'],
    ['The Ice and Snow Festival every winter', 'Russian-style buildings on Central Street and St Sophia Cathedral', 'Red sausage, a local habit from the Russian past'],
    ['Gulangyu, a car-free island famous for its pianos', 'Minnan tea culture: small cups of oolong poured again and again'],
    ['Classical gardens listed by UNESCO', 'Canals that earned it the name "Venice of the East"', 'Silk, made here for centuries'],
    ['The Naxi people and Dongba, one of the last picture scripts still used', 'The old town\'s stone lanes and canals', 'Jade Dragon Snow Mountain above the town'],
    ['Hot dry noodles (热干面), the city breakfast', 'The Yellow Crane Tower, subject of a famous Tang poem', 'The first bridge across the Yangtze, opened in 1957'],
    ['Tsingtao beer, brewed here since 1903', 'A beer festival every summer', 'Seafood and beaches, rare for a Chinese city'],
    ['Capital of China several times, including at the start of the Ming', 'One of the longest city walls ever built', 'Salted duck'],
    ['A fishing town that became China\'s first special economic zone in 1980', 'Huaqiangbei, a giant electronics market', 'One of the youngest populations in China'],
    JB_KNOWN],
  id: [
    ['Monas, the national monument with a gold flame on top', 'Kota Tua, old Dutch Batavia', 'Ondel-ondel, giant Betawi puppets that dance in the street'],
    ['Its nickname Paris van Java', 'Angklung, bamboo instruments shaken to play one note each', 'Tangkuban Perahu, a volcano shaped like an upturned boat'],
    ['A city that still has a sultan and a palace, the Kraton', 'Borobudur and Prambanan temples nearby', 'Batik and gudeg, young jackfruit stewed sweet'],
    ['Kota Pahlawan, city of heroes: the battle of 10 November 1945 is remembered as Heroes\' Day', 'Rawon, a black beef soup'],
    ['Nyepi, the Hindu new year: one day of total silence on the whole island', 'Canang sari, small flower offerings placed every morning', 'Subak, the shared rice field water system listed by UNESCO'],
    ['Mount Rinjani, the second highest volcano in Indonesia', 'The Sasak people and their woven cloth', 'Bau Nyale, when people go out at night to catch sea worms'],
    ['Pinisi, wooden sailing ships built by the Bugis', 'Fort Rotterdam on the sea front', 'Coto Makassar, a rich beef soup'],
    ['The largest volcanic lake on Earth, left by an eruption about 74,000 years ago', 'Samosir island in the middle', 'Batak houses with tall curved roofs'],
    ['The Minangkabau, who pass land and houses down through the women', 'Rumah gadang, houses with roofs like buffalo horns', 'Jam Gadang, the big clock tower in the town centre'],
    ['Lawang Sewu, "a thousand doors", an old railway office', 'Sam Poo Kong temple, linked to the Chinese admiral Zheng He', 'Lumpia, Semarang spring rolls'],
    ['Apples and a cool climate', 'Bakso Malang, meatball soup', 'Mount Bromo, reached from here before sunrise'],
    ['Nasi Padang: many dishes on the table, you pay for what you eat', 'Rendang, slow-cooked beef in coconut and spices'],
    ['Maimun Palace of the Deli sultans', 'Durian, the "king of fruits"', 'A mix of Batak, Malay, Chinese and Indian food'],
    ['Bunaken marine park and its coral walls', 'Tinutuan, a vegetable rice porridge', 'Very spicy food'],
    ['The gateway to Komodo National Park and the Komodo dragons', 'Pink Beach and island hopping by boat'],
    ['Kebun Raya, the botanical garden from 1817', 'Deer on the lawns of Bogor Palace'],
    JB_KNOWN],
  vi: [
    ['Phở, eaten for breakfast', 'Water puppet theatre, played in a pool of water', 'The Old Quarter, where each street once sold one trade'],
    ['Nearly 2,000 limestone islands, listed by UNESCO', 'The legend behind the name: a dragon came down to protect the coast', 'Floating fishing villages'],
    ['Imperial capital of the Nguyễn dynasty from 1802 to 1945', 'The Citadel and royal tombs along the Perfume River', 'Bún bò Huế, spicy beef noodle soup'],
    ['The old town lit by silk lanterns, especially on full moon nights', 'Tailors who make clothes in a day', 'The Japanese covered bridge'],
    ['Cool highland air, flowers and strawberries', 'French villas from the colonial hill station', 'Coffee farms around the city'],
    ['Long beaches and diving', 'The Po Nagar towers built by the Cham people'],
    ['Millions of motorbikes', 'Bánh mì', 'Bến Thành market'],
    ['The Cái Răng floating market at dawn', 'Fruit orchards along the canals', 'Hủ tiếu noodle soup'],
    ['A big port city, called the city of red flowers for its flame trees', 'Bánh đa cua, crab noodle soup'],
    ['Rice terraces on steep mountains', 'The Hmong and Red Dao peoples', 'Fansipan, the highest peak of Indochina at 3,143 m'],
    ['Tràng An boat trips through caves and karst', 'Rowers who row with their feet', 'Hoa Lư, Vietnam\'s capital in the 10th century'],
    ['The Hà Giang loop by motorbike', 'The Mã Pí Lèng pass', 'Buckwheat flowers in autumn and the Lũng Cú flag at Vietnam\'s northern tip'],
    ['Sơn Đoòng, the largest cave passage in the world', 'Phong Nha-Kẻ Bàng national park, listed by UNESCO'],
    ['Bình Định martial arts', 'Cham towers', 'Quiet beaches'],
    ['Fish sauce made in wooden barrels', 'Pepper farms', 'Sunsets over the sea'],
    ['Red and white sand dunes', 'Kitesurfing', 'A fishing harbour full of round basket boats'],
    JB_KNOWN],
  tl: [
    ['Jeepneys, the colourful shared buses', 'Binondo, the oldest Chinatown in the world (1594)', 'Rizal Park'],
    ['Spanish colonial streets listed by UNESCO', 'Kalesa horse carts', 'Vigan longganisa and empanada'],
    ['Rice terraces carved by hand by the Ifugao people', 'Hudhud chants, sung during rice harvest'],
    ['The summer capital: cool air and pine trees', 'Panagbenga, the flower festival in February', 'Strawberries from nearby La Trinidad'],
    ['The view over Taal Volcano', 'Bulalo, beef bone marrow soup'],
    ['Kapeng barako, a strong local coffee', 'The balisong, butterfly knife', 'Diving in Anilao'],
    ['The Puerto Princesa underground river', 'The lagoons of El Nido'],
    ['White Beach and its fine sand', 'Paraw, sailing boats at sunset'],
    ['The walled city built from 1571', 'San Agustin, the oldest stone church in the country', 'Fort Santiago, where José Rizal was held'],
    ['A volcano on an island in a lake', 'Old wooden ancestral houses', 'Taal Basilica, one of the biggest churches in Asia'],
    ['Calamba, birthplace of José Rizal', 'Pagsanjan Falls, reached by canoe', 'Buko pie, young coconut pie'],
    ['The capital from 1948 to 1976', 'The most populous city in the country', 'The University of the Philippines in Diliman'],
    ['The May pilgrimage to Our Lady of Peace and Good Voyage', 'Suman rice cakes and cashews'],
    ['Diving on Japanese shipwrecks from 1944', 'Kayangan Lake'],
    ['Diving and coral', 'The Mangyan people, who still use their own old script'],
    ['Stone houses built to stand up to typhoons', 'The Ivatan people', 'The vakul, a head cover woven from palm leaves'],
    JB_KNOWN],
  ceb: [
    ['Sinulog, the January festival for the Santo Niño', 'Magellan\'s Cross from 1521', 'Lechon, whole roast pig'],
    ['The Chocolate Hills', 'Tarsiers, tiny primates with huge eyes', 'Old stone churches'],
    ['The sardine run: millions of sardines just off the shore', 'Sea turtles'],
    ['Its reputation for folk healers and love potions', 'The Lazi church and convent'],
    ['The "City of Gentle People"', 'Silliman University', 'Silvanas, frozen cashew cookies'],
    ['An island born from volcanoes', 'The Lanzones Festival in October', 'The sunken cemetery marked by a cross in the sea'],
    ['White water rafting', 'Its nickname, City of Golden Friendship'],
    ['Mount Apo, the highest mountain in the country', 'Durian', 'Kadayawan, the harvest festival in August'],
    ['Whale shark watching, though feeding them is debated', 'Tumalog Falls'],
    ['Crowded beaches at Holy Week', 'Dried fish'],
    ['Surfing at Cloud 9', 'Coconut palm forests'],
    ['The City of Majestic Waterfalls', 'Maria Cristina Falls, which makes much of Mindanao\'s electricity'],
    ['Pineapple plantations', 'Kaamulan, a festival of the seven local tribes', 'Cool highland air'],
    ['Thresher sharks, seen by divers at dawn'],
    ['The tuna capital of the Philippines', 'Home of boxer Manny Pacquiao'],
    ['Lake Danao', 'Caves with pools to swim in'],
    JB_KNOWN],
};
// ================= talk practice: patterns, ear training, shadowing, conversations, daily mix =================
// pinyin for any Chinese text, without waiting for the big character file: lesson words, then the core dictionary
// (whole word first, so 还/长/得 get the reading of that word), then character by character, then the character file
let PYW = null, PYC = null, PYL = null;
// the dictionary writes gōngzuò as one block: cut it into gōng zuò, one syllable per character
const PYV = 'aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ', PYSYL = new RegExp(`[^${PYV}\\s'’]*[${PYV}]+(?:ng(?![${PYV}])|n(?![${PYV}])|r(?![${PYV}]))?`, 'gi');
const cutPy = (hz, py) => { const n = [...hz].filter(isHan).length; if (py.trim().split(/\s+/).length === n) return py; const s = py.match(PYSYL) || []; return s.length === n ? s.join(' ') : py; };
function pyMaps() {
  if (PYW && PYL === lang) return; PYL = lang; PYW = new Map(); PYC = new Map();
  const put = (hz, py) => { if (!hz || !py || !/[\u4e00-\u9fff]/.test(hz)) return; py = cutPy(hz, py); if (!PYW.has(hz)) PYW.set(hz, py);
    const ch = [...hz].filter(c => /[\u4e00-\u9fff]/.test(c)), sy = py.trim().split(/\s+/);
    if (ch.length === sy.length) ch.forEach((c, i) => { if (!PYC.has(c)) PYC.set(c, sy[i]); }); };
  // place names on the route, which are not in the dictionary
  [['北京', 'běi jīng'], ['西安', 'xī ān'], ['成都', 'chéng dū'], ['昆明', 'kūn míng'], ['桂林', 'guì lín'], ['广州', 'guǎng zhōu'], ['杭州', 'háng zhōu'], ['上海', 'shàng hǎi'],
   ['哈尔滨', 'hā ěr bīn'], ['厦门', 'xià mén'], ['苏州', 'sū zhōu'], ['丽江', 'lì jiāng'], ['武汉', 'wǔ hàn'], ['青岛', 'qīng dǎo'], ['南京', 'nán jīng'], ['深圳', 'shēn zhèn'],
   ['新山', 'xīn shān'], ['两张', 'liǎng zhāng'], ['拍', 'pāi'], ['得', 'de'], ['下个', 'xià ge'], ['西湖', 'xī hú'], ['外滩', 'wài tān'], ['长城', 'cháng chéng'], ['天安门', 'tiān ān mén'], ['马来西亚', 'mǎ lái xī yà'], ['法国', 'fǎ guó'], ['中国', 'zhōng guó']].forEach(([h, y]) => put(h, y));
  Object.keys(IT).forEach(k => IT[k] && IT[k].py && put(k, IT[k].py));
  try { coreRows().forEach(r => { const z = (r[3] || '').split('/'), y = (r[4] || '').split('/'); z.forEach((w, i) => put(w.trim(), (y[i] || y[0] || '').trim())); }); } catch (e) { PYW = null; }
}
function pyOf(t) {
  if (X.rom) return t ? X.rom(t) : '';
  if (!t) return ''; if (IT[t] && IT[t].py) return IT[t].py;
  pyMaps(); if (PYW && PYW.has(t)) return PYW.get(t);
  const hz = [...t].filter(c => /[\u4e00-\u9fff]/.test(c)); if (!hz.length) return '';
  const out = []; // longest known piece first, so 喝茶 = 喝 + 茶 and 已经 stays one word
  for (let i = 0; i < hz.length;) { let k = Math.min(4, hz.length - i), hit = '';
    for (; k > 1; k--) { const w = hz.slice(i, i + k).join(''); const p = (IT[w] && IT[w].py) || (PYW && PYW.get(w)); if (p) { hit = p; break; } }
    if (!hit) { const c = hz[i]; hit = (IT[c] && IT[c].py) || (PYC && PYC.get(c)) || (typeof zPy === 'function' ? zPy(c) : '') || ''; k = 1; }
    out.push(hit || '?'); i += k; }
  return out.join(' ');
}
const doneN = () => S.done.length;
function allDone(n) { for (let i = 0; i < n; i++) if (!S.done.includes(i)) return false; return true; }
const doneLessons = () => S.done.filter(i => X.lessons[i]);
// per-language practice data (the *_PATS, *_CONV and *_STORIES arrays live in src/talk.js)
const PT = () => X.pats || ({ zh: ZH_PATS, id: ID_PATS, vi: VI_PATS, tl: TL_PATS, ceb: CEB_PATS })[lang] || [];
const CV = () => X.conv || ({ zh: ZH_CONV, id: ID_CONV, vi: VI_CONV, tl: TL_CONV, ceb: CEB_CONV })[lang] || [];
const ST = () => X.stories || ({ zh: ZH_STORIES, id: ID_STORIES, vi: VI_STORIES, tl: TL_STORIES, ceb: CEB_STORIES })[lang] || [];
ORDER.forEach(k => { // stops 18 and up, from data/route.json
  const R = ROUTE[k], add = (a, b) => a.push(...b); if (FULL.includes(k)) return void (KNOWN[k] = R.K);
  add({ zh: ZH_PATS, id: ID_PATS, vi: VI_PATS, tl: TL_PATS, ceb: CEB_PATS }[k], R.P); add({ zh: ZH_CONV, id: ID_CONV, vi: VI_CONV, tl: TL_CONV, ceb: CEB_CONV }[k], R.C);
  add({ zh: ZH_STORIES, id: ID_STORIES, vi: VI_STORIES, tl: TL_STORIES, ceb: CEB_STORIES }[k], R.S); add(KNOWN[k], R.K);
});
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
// look-alikes: the pair you have got right least often in a row; only pairs from finished stops, because one form at a time comes first
function cmpStep(n) {
  const got = g => (S.cmp || {})[g[1]] || 0, G = (X.cmp || CMP[lang] || []).filter(g => g[0] <= n), low = Math.min(...G.map(got)), g = pick(G.filter(x => got(x) === low));
  return g ? [{ k: 'cmp', o: g[1], r: g[2], s: pick(g[3]) }] : [];
}
// one free sentence about you, with an old word you can already recall and a line from the app as an example
function freeStep(n) {
  const old = S.free || [], sents = X.lessons.slice(0, n).flatMap((L, i) => lessonSents(i)).filter(x => /^(I|My|We|Today|This|It|She|He)\b(?! am not mum)/.test(X.nat ? x.hz : x.en));
  const c = shuffle(learned().filter(id => IT[id].li < n && S.items[id].b > 1)).sort((a, b) => old.indexOf(a) - old.indexOf(b)).map(id => ({ k: 'free', id, q: ((X.free || FREE).find(f => f[0].test(X.nat ? id : IT[id].en)) || [])[1], sn: carrier(id, sents) })).find(x => x.q && x.sn);
  return c ? [c] : [];
}
function earSteps(n) { return shuffle(doneLessons()).slice(0, n || 5).map(li => ({ k: 'ear', li })); }
function mixSteps() {
  const ids = learned(), weak = ids.slice().sort((a, b) => (S.items[a].b || 0) - (S.items[b].b || 0)).slice(0, 8);
  const rest = shuffle(ids.filter(id => !weak.includes(id))).slice(0, 6);
  const st = reviewSteps([...weak, ...rest]);
  shuffle(pats()).slice(0, 2).forEach(li => st.push(...patSteps(li)));
  st.push(...sentSteps(Object.keys(sentAll())).slice(0, 3));
  if (hasAudio()) st.push(...earSteps(1));
  st.push(...cmpStep(S.done.length), ...freeStep(S.done.length));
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
  view = 'gym'; document.body.classList.add('focus'); fb.hidden = true;
  SH = { lines: shuffle(shadowLines()).slice(0, 8), i: 0 };
  shadowLine();
}
function shadowLine() {
  if (REC.url) { URL.revokeObjectURL(REC.url); REC.url = ''; }
  if (SH.i >= SH.lines.length) {
    S.shadow = (S.shadow || 0) + SH.lines.length; bumpStreak(S, today()); planMark('t');
    app.innerHTML = `<div class="stack"><h1>Shadowing done</h1><p>${SH.lines.length} lines said aloud. Doing this a few minutes a day trains your mouth, not just your ears.</p>
      ${nextHtml('<button class="btn" data-act="shadow">Another 8</button>')}</div>`;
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

// ---- sentences on the spaced schedule: sentence-building lines, patterns and conversation replies ----
const tilePy = t => X.rd ? pyOf(t) : '';
const mkSent = (en, tiles) => ({ sid: tiles.join('|'), en, tiles, hz: tiles.join(X.han ? '' : ' '), py: tiles.map(tilePy).filter(Boolean).join(' ') });
function lessonSents(li) {
  const L = X.lessons[li], out = L.builds.concat(L.mix || []).map(b => mkSent(b[0], b[1]));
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
// ---- one review for everything: lesson words, saved lines (the star) and words met in audio lessons ----
// Sentences are not cards of their own (that added 9 cards per stop, more than anyone can review): they carry the words, see reviewSteps
// S.xw = { word: { en, py, b, d, a } }: audio words that no finished stop has taught yet
const savedOf = w => cardsOf().find(c => c.w === w);
function itOf(id) { // a lesson word, or a saved or audio word in the same shape
  if (IT[id]) return IT[id]; const x = savedOf(id) || (S.xw || {})[id];
  return x ? { w: id, py: x.py || '', en: x.en, pic: '', hook: '', li: 0, x: 1 } : undefined;
}
function gradeAny(w, ok, soft) { // the same word can sit in several lists: keep them in step
  if (S.items[w]) S.items[w] = grade(S.items[w], ok, today(), soft);
  for (const c of [savedOf(w), (S.xw || {})[w]]) if (c) Object.assign(c, grade(c, ok, today(), soft));
}
function audioWord(x, missed) { // a new word from an audio lesson comes back tomorrow; 4 a day at most, because a round of 30 carries no more; missed ones always
  if (!x || !x.w || x.sent) return; const xw = S.xw = S.xw || {}, t = today();
  if (missed && (S.items[x.w] || savedOf(x.w))) gradeAny(x.w, false);
  if (S.items[x.w] || savedOf(x.w)) return;
  if (xw[x.w]) { if (missed) Object.assign(xw[x.w], grade(null, false, t)); return; }
  if (missed || Object.values(xw).filter(c => c.a === t).length < 4) xw[x.w] = { en: x.en, py: x.py || '', b: 0, d: t + 1, a: t };
}
const dueAll = () => { const t = today(), saved = cardsOf().filter(c => (c.d || 0) <= t && !S.items[c.w]).map(c => c.w);
  return [due(), saved, Object.keys(S.xw || {}).filter(w => isDue(S.xw[w], t) && !S.items[w] && !saved.includes(w))]; };
function reviewQueue() { // 30 cards at most, the most overdue first, with room for each list; the rest waits for the next round
  const late = w => { const c = S.items[w] || savedOf(w) || S.xw[w]; return (today() - (c.d || 0) + 1) / (GAPS[c.b] || 1); };
  const L = dueAll().map(a => shuffle(a).sort((x, y) => late(y) - late(x))), out = [18, 7, 5].map((q, i) => L[i].splice(0, q)); let left = 30 - out.flat().length;
  L.forEach((a, i) => { const m = a.splice(0, left); out[i].push(...m); left -= m.length; });
  return reviewSteps(out.flat());
}

// ---- speaking check: the phone listens and shows which words it understood ----
// Browser speech recognition (Chrome, Safari; needs internet). No Bisaya recogniser exists, and the Claude copy blocks the mic.
const SPK = { off: false, stop: null };
const canListen = () => !!SR && !SPK.off && navigator.onLine && lang !== 'ceb' && !(window.claude && claude.use);
function listenOnce() { // resolves { alts: what it may have heard } or { err }
  return new Promise(res => {
    if (hasSynth) speechSynthesis.cancel();
    if (X.han && !ZH) loadZH().catch(() => {}); // pinyin for whatever characters come back
    const r = new SR(); let alts = [], err = '', t = 0; r.lang = X.lang; r.interimResults = true; r.maxAlternatives = 5;
    r.onresult = e => { const rs = [...e.results], pre = rs.slice(0, -1).map(x => x[0].transcript).join(' '); alts = [...rs[rs.length - 1]].map(a => (pre + ' ' + a.transcript).trim()); };
    r.onerror = e => { err = e.error; };
    r.onend = () => { clearTimeout(t); SPK.stop = null; res(alts.length ? { alts } : { err }); };
    SPK.stop = () => { try { r.stop(); } catch (e) {} }; t = setTimeout(() => SPK.stop && SPK.stop(), 9000);
    try { r.start(); } catch (e) { clearTimeout(t); SPK.stop = null; res({ err: 'failed' }); }
  });
}
const SAME = { id: { enggak: 'nggak', gak: 'nggak', ga: 'nggak', tidak: 'nggak', ngga: 'nggak', sudah: 'udah', aja: 'saja', makasi: 'makasih' } }; // spellings a recogniser prefers
function near(a, b) { // one letter off in a longer word is the recogniser's spelling, not your mouth
  if (a === b) return true;
  if (lang === 'id' && a.length > 3 && b.length > 3 && (a.endsWith(b) || b.endsWith(a))) return true; // mengerti = ngerti, membaca = baca
  if (Math.min(a.length, b.length) < 4 || Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++; const s = a.length === b.length ? [1, 1] : a.length > b.length ? [1, 0] : [0, 1]; return a.slice(i + s[0]) === b.slice(i + s[1]);
}
function gradeRom(alts, hz) { // Korean, Japanese: recognisers put spaces where they like and choose their own signs, so each word is looked for, by sign or by sound
  const flat = s => s.replace(/[^\p{L}\p{N}ー]/gu, ''), face = spoken(hz).split(/\s+/).filter(w => flat(w)); let best = null;
  for (const a of alts) { let h = flat(a.replace(/\d+/g, n => +n > 0 && +n < 1e6 ? X.num(+n) : n)), r = ROMKEY(X.rom(h)).replace(/shi(?=chi)/, 'shi');
    const k = face.map(w => { const x = flat(w), y = ROMKEY(X.rom(w)); let i = h.indexOf(x); if (i >= 0) h = h.slice(i + x.length); const j = r.indexOf(y); if (j >= 0) r = r.slice(j + y.length); return i >= 0 || (j >= 0 && y.length > 1) ? 2 : 0; });
    const s = k.reduce((p, q) => p + q, 0) / (2 * face.length); if (!best || s > best.s) best = { k, s, heard: a }; }
  const lost = face.some((w, i) => !best.k[i] && /^(안|못|아니요)$|(아니에요|없어요|마세요|ません|ない|ないで)$/.test(flat(w))); // without this word the sentence says the opposite
  return { ok: best.s >= 0.75 && !lost, heard: best.heard, tone: false, off: '', html: `<span class="ruby">${face.map((w, i) => `<span class="rb hk${best.k[i]}"><i>${esc(X.rom(w))}</i><b>${esc(w)}</b></span>`).join(' ')}</span>` };
}
function gradeSpeech(alts, hz, py) { // every syllable (Chinese) or word: 2 understood, 1 right sound but wrong tone, 0 missed; best guess of the recogniser counts
  if (X.rom) return gradeRom(alts, hz);
  const digits = s => s.replace(/\d+/g, n => +n > 0 && +n < 1000000 ? ' ' + BIG[lang](+n) + ' ' : n), words = s => (X.nat ? norm(digits(s)).replace(/can't|cannot/g, 'can not').replace(/won't/g, 'will not').replace(/n't\b/g, ' not').replace(/'(m|re|s|ll|ve|d)\b/g, '') : norm(digits(s))).replace(/-/g, ' ').replace(/terima kasih/g, 'makasih').split(' ').filter(Boolean).map(w => (SAME[lang] || {})[w] || w);
  const face = X.han ? [...hz].filter(isHan) : spoken(hz).split(/[\s-]+/).filter(w => /[\p{L}\d]/u.test(w)), want = X.han ? (cutPy(hz, py || '').split(' ').length === face.length ? cutPy(hz, py) : pyOf(hz)).split(' ') : face.map(w => words(w)[X.nat && /n['’]t$/.test(w) ? 1 : 0] || w);
  const cmp = X.han ? (a, b) => { const p = parseSyl(a), q = parseSyl(b); return p.base !== q.base ? 0 : p.tone === q.tone || !p.tone || !q.tone || p.base === 'bu' || p.base === 'yi' ? 2 : 1; }
    : (a, b) => a === b ? 2 : lang === 'vi' ? (plain(a) === plain(b) ? 1 : 0) : near(a, b) ? 2 : 0;
  const mark = got => { const n = want.length, m = got.length, D = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) { const c = cmp(want[i], got[j]); D[i][j] = Math.max(D[i + 1][j], D[i][j + 1], c ? c + D[i + 1][j + 1] : 0); }
    const out = new Array(n).fill(0); for (let i = 0, j = 0; i < n && j < m;) { const c = cmp(want[i], got[j]); if (c && D[i][j] === c + D[i + 1][j + 1]) { out[i] = c; i++; j++; } else if (D[i][j] === D[i + 1][j]) i++; else j++; }
    return out; };
  let best = null; for (const a of alts) { const k = mark(X.han ? pyOf([...digits(a)].filter(isHan).join('')).split(' ') : words(a)), s = k.reduce((x, y) => x + y, 0) / (2 * want.length); if (!best || s > best.s) best = { k, s, heard: a }; }
  const flip = /^(not|no|never|he|she|nggak|bukan|không|chưa|不|没|hindi|dili|wala|nunca|él|ella|ne|pas|jamais|il|elle)$/, lost = face.some((c, i) => !best.k[i] && (flip.test(want[i]) || flip.test(c.toLowerCase().replace(/[.,!?]/g, '')))); // without this word the sentence says the opposite
  return { ok: best.s >= 0.75 && !lost, heard: best.heard, tone: best.k.includes(1), off: face.filter((c, i) => best.k[i] === 1).join(', '),
    html: X.han ? `<span class="ruby">${face.map((c, i) => `<span class="rb hk${best.k[i] || 0}"><i>${want[i] || ''}</i><b>${c}</b></span>`).join('')}</span>` : face.map((w, i) => `<span class="hk${best.k[i]}">${esc(w)}</span>`).join(' ') };
}

function sentSteps(sids) {
  const all = sentAll();
  return shuffle(sids).map((k, i) => { const x = all[k]; return i % 2 ? { k: 'build', en: x.en, tiles: x.tiles, x: 2 } : { k: 'say', hz: x.hz, py: x.py, en: x.en }; });
}

// ---- stories: short reads that use only words from the stops ----
const storiesOpen = () => ST().map((x, i) => i).filter(i => allDone(ST()[i].after));
// split a line into known words (longest match) so each can be tapped for its meaning
function segLine(hz, py) {
  if (!X.han) { // whole words, longest known phrase first (up to 3 words), case and punctuation ignored
    const tok = hz.split(/\s+/), key = t => t.toLowerCase().replace(/[^\p{L}\p{N}'-]/gu, ''), find = w => IT[w] ? w : Object.keys(IT).find(k => k.toLowerCase() === w) || (X.rom && Object.keys(IT).filter(k => w.startsWith(k)).sort((a, b) => b.length - a.length)[0]); // Korean and Japanese glue small words to the end: 커피를 is 커피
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
  view = 'gym'; document.body.classList.add('focus'); fb.hidden = true;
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
// ---- sounds (English for everyone; Korean, Japanese, Spanish and French in src/more.js): hear one word, choose between two that sound close (ship, sheep). Many words, changing voices and speeds, the answer at once:
// high variability training, helpful in a meta-analysis of 79 studies (Uchihara, Karas & Thomson, high variability phonetic training). Pairs: "= sound" in data/english.txt, only those that are hard for this language.
function sounds() {
  view = 'gym'; document.body.classList.add('focus'); fb.hidden = true;
  const G = X.sounds, st = S.snd = S.snd || { n: 0, ok: 0, miss: {} }, miss = {}; let n = 0, ok = 0;
  const trial = () => {
    if (n === 20) {
      bumpStreak(S, today()); st.n += 20; st.ok += ok; planMark('t');
      const worst = G.find(g => g.id === Object.keys(miss).sort((a, b) => miss[b] - miss[a])[0]);
      app.innerHTML = `<div class="stack"><h1>${soundName()} done</h1><p class="score">${ok} / 20</p>
        ${worst ? `<div class="card"><h3>Most mixed up today:</h3><p class="bigw">${worst.pairs[0].map(o => o.w).join(' / ')}</p><p class="hook">${worst.tip}</p></div>` : '<p>A clean round.</p>'}
        ${nextHtml('<button class="btn" data-act="sounds">Another 20</button>')}</div>`;
      return;
    }
    const g = pick(G.flatMap(x => Array(1 + Math.min(4, st.miss[x.id] || 0)).fill(x))), pair = shuffle(pick(g.pairs)), it = pick(pair); n++; // sounds you miss come back more often
    app.innerHTML = `<div class="top"><button class="btn quiet" data-act="home">Leave</button><div class="progress"><i style="width:${5 * (n - 1)}%"></i></div></div>
      <div class="stack" id="st"><p class="prompt">Which word do you hear?</p><div class="row"><button class="btn" data-say="${esc(it.w)}" data-vary="1">Listen again</button></div></div>`;
    say(it.w, true);
    choices($('#st'), pair.map(o => `<span class="pic">${o.pic}</span><span class="wd">${o.w}${X.rom ? `<small class="hzpy"> ${esc(X.rom(o.w))}</small>` : ''}</span><span class="muted">${esc(o.en)}</span>`), k => pair[k] === it, good => {
      if (good) { ok++; if (st.miss[g.id]) st.miss[g.id]--; } else { miss[g.id] = (miss[g.id] || 0) + 1; st.miss[g.id] = (st.miss[g.id] || 0) + 1; }
      save();
      $('#st').insertAdjacentHTML('beforeend', `${good ? '' : `<p class="hook">${g.tip}</p>`}<div class="row">${pair.map(o => `<button class="btn quiet" data-say="${esc(o.w)}">🔊 <span class="word">${o.w}</span></button>`).join('')}<button class="btn primary" id="go">Next</button></div>`);
      if (!good) say(pair.map(o => o.w), { r: 0.7 }); // hear the two side by side
      $('#go').onclick = trial; $('#go').focus();
    });
  };
  trial();
}
