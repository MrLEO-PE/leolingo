// Self-check for the Korean and Japanese readings and the numbers of src/more.js. Run: node tools/check.js
const fs = require('fs'), path = require('path'), assert = require('assert'), rd = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const M = new Function('JA_R', rd('src/more.js') + '; return { koRom, jaRom, koNum, jaNum, esNum, frNum, ROMKEY };')(rd('data/ja-read.txt'));
const eq = (f, rows) => rows.forEach(([a, b]) => assert.strictEqual(M[f](a), b, `${f}(${a})`));
eq('koRom', [['합니다', 'hamnida'], ['좋아요', 'joayo'], ['많이', 'mani'], ['싫어요', 'sireoyo'], ['읽어요', 'ilgeoyo'], ['같이', 'gachi'], ['한국어', 'hangugeo'], ['못해요', 'motaeyo'], ['신라', 'silla'], ['정류장', 'jeongnyujang'], ['괜찮아요', 'gwaenchanayo'],
  ['앉으세요', 'anjeuseyo'], ['없어요', 'eopseoyo'], ['독립문', 'dongnimmun'], ['설날', 'seollal'], ['좋다', 'jota'], ['영어', 'yeongeo'], ['십만', 'simman']]);
eq('jaRom', [['駅はどこですか？', 'eki wa doko desu ka'], ['私は学生です。', 'watashi wa gakusei desu'], ['行って ください', 'itte kudasai'], ['ファミリー', 'famirii'], ['チェック', 'chekku'], ['キャッシュ', 'kyasshu'], ['お名前は 何 ですか', 'onamae wa nan desu ka'], ['何を', 'nani o']]);
eq('koNum', [[11, '십일'], [100, '백'], [10000, '만'], [18000, '만 팔천'], [365402, '삼십육만 오천사백이']]);
eq('jaNum', [[21, '二十一'], [10000, '一万'], [1800, '千八百']]);
eq('esNum', [[16, 'dieciséis'], [100, 'cien'], [101, 'ciento uno'], [21000, 'veintiún mil'], [31000, 'treinta y un mil']]);
eq('frNum', [[71, 'soixante et onze'], [80, 'quatre-vingts'], [81, 'quatre-vingt-un'], [91, 'quatre-vingt-onze'], [200, 'deux cents'], [201, 'deux cent un'], [80000, 'quatre-vingt mille'], [200000, 'deux cent mille']]);
assert.strictEqual(M.ROMKEY('Arigatō'), M.ROMKEY('arigatou'));
console.log('ok');
