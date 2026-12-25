"""Readings for Japanese: every word of the app that is written with signs -> Latin letters (data/ja-read.txt: word|reading).
Run after make_route.py or after changing Japanese in data/core.txt, src/travel.js or src/more.js: pip install fugashi unidic-lite; python3 tools/make_ja.py, then tools/build.py"""
import json, pathlib, re
import fugashi
R = pathlib.Path(__file__).resolve().parent.parent
T = fugashi.Tagger()
FIX = {'私': 'watashi', '私たち': 'watashi tachi', '明日': 'ashita', '九時': 'ku ji', '九時に': 'ku ji ni', '四時': 'yo ji', '七時': 'shichi ji', '七時に': 'shichi ji ni', '十分': 'juppun', '三十分': 'sanjuppun', '四十分': 'yonjuppun', '辛い': 'karai', '辛すぎます': 'karasugimasu',
       '一': 'ichi', '二': 'ni', '三': 'san', '四': 'yon', '五': 'go', '六': 'roku', '七': 'nana', '八': 'hachi', '九': 'kyū', '十': 'jū', '百': 'hyaku', '千': 'sen', '万': 'man', '零': 'rei', '三百': 'sanbyaku', '六百': 'roppyaku', '八百': 'happyaku', '三千': 'sanzen', '八千': 'hassen',
       '一本': 'ippon', '二本': 'nihon', '本': 'hon', '七人': 'nana nin', '人': 'hito', '時': 'toki', '分': 'fun', '月': 'tsuki', '日': 'hi', '家': 'ie', '家に': 'ie ni', '何': 'nani', '方': 'kata',
       'お兄さん': 'oniisan', 'お姉さん': 'onēsan', 'お母さん': 'okāsan', 'お父さん': 'otōsan', 'おばさん': 'obasan', 'おばあさん': 'obāsan', 'おじさん': 'ojisan', 'おじいさん': 'ojiisan', '何時': 'nanji', '何か': 'nanika', '何が': 'nani ga', '何を': 'nani o', '何も': 'nani mo',
       '七月': 'shichigatsu', '四月': 'shigatsu', '九月': 'kugatsu', '一泊': 'ippaku', '箱': 'hako', '深い': 'fukai', '米': 'kome', '角': 'kado', '間': 'aida', '市場': 'ichiba', '鶏肉': 'toriniku', '醜い': 'minikui', '丸い': 'marui', '十分に': 'jūbun ni', '二つとも': 'futatsu tomo',
       'した方がいい': 'shita hō ga ii', 'いつも': 'itsumo', 'どこか': 'dokoka', 'だから': 'dakara', 'だからです': 'dakara desu', 'でも': 'demo', 'ところで': 'tokorode', 'または': 'matawa', '十歳': 'jussai', '歳': 'sai', 'ここのつ': 'kokonotsu', '誕生日': 'tanjōbi', 'どこでも': 'dokodemo', '円': 'en', '日本語': 'nihongo'}
FIX.update({d + '曜日': r + 'yōbi' for d, r in zip('月火水木金土日', ['getsu', 'ka', 'sui', 'moku', "kin'", 'do', 'nichi'])})
KA = {'私': 'ワタシ', '明日': 'アシタ', '一': 'イチ', '二': 'ニ', '日本': 'ニホン', '円': 'エン'}
MAC = {'a': 'ā', 'i': 'ii', 'u': 'ū', 'e': 'ē', 'o': 'ō'}
K = {}
for c, r in zip(['', 'k', 'g', 's', 'z', 't', 'd', 'n', 'h', 'b', 'p', 'm', 'r'], ['アイウエオ', 'カキクケコ', 'ガギグゲゴ', 'サシスセソ', 'ザジズゼゾ', 'タチツテト', 'ダヂヅデド', 'ナニヌネノ', 'ハヒフヘホ', 'バビブベボ', 'パピプペポ', 'マミムメモ', 'ラリルレロ']):
    for k, v in zip(r, 'aiueo'): K[k] = c + v
K.update({'シ': 'shi', 'チ': 'chi', 'ツ': 'tsu', 'フ': 'fu', 'ジ': 'ji', 'ヂ': 'ji', 'ヅ': 'zu', 'ヤ': 'ya', 'ユ': 'yu', 'ヨ': 'yo', 'ワ': 'wa', 'ヲ': 'o', 'ン': 'n'})
SM = {'ャ': 'a', 'ュ': 'u', 'ョ': 'o', 'ァ': 'a', 'ィ': 'i', 'ゥ': 'u', 'ェ': 'e', 'ォ': 'o'}
def rom(pron, kana):
    o = ''
    for i, c in enumerate(pron):
        if c == 'ッ':
            n = K.get(pron[i + 1:i + 2], ''); o += 't' if n.startswith('ch') else n[:1]
        elif c == 'ー':
            e = kana[i:i + 1] == 'イ' and o.endswith('e'); o = o + 'i' if e else re.sub('[aiueo]$', lambda m: MAC[m[0]], o)
        elif c in SM:
            m = re.search(r'(sh|ch|j|f|t|d|w|[a-z])?([aiueo])$', o); k, v = m[1] or '', m[2]
            o = o[:m.start()] + (k + SM[c] if c not in 'ャュョ' or k in ('sh', 'ch', 'j') else k + 'y' + SM[c])
        elif c == 'ン' and re.match('[アイウエオヤユヨ]', pron[i + 1:i + 2]): o += "n'"
        else: o += K.get(c, '')
    return o
def read(text): # [(chunk between spaces, reading)]; pieces of one word are joined before they are read, because っ needs the next sound
    ch, out, buf, seg, prev = text.split(), [], '', [], ('', '')
    for w in T(text):
        s, f = w.surface, w.feature
        pron = f.pron if f.pron and f.pron != '*' else (f.kana or ''); kana = f.kana if f.kana and f.kana != '*' else pron
        if not pron and re.fullmatch('[ぁ-ゖァ-ヺー]+', s): pron = kana = ''.join(chr(ord(c) + 96) if 'ぁ' <= c <= 'ゖ' else c for c in s)
        if s in KA: pron = kana = KA[s]
        if s.startswith('辛'): pron, kana = [x.replace('ツラ', 'カラ') for x in (pron, kana)]
        if s.startswith('開い'): pron, kana = [x.replace('ヒライ', 'アイ') for x in (pron, kana)]
        small = f.pos1 == '助詞' and s in ('は', 'が', 'を', 'に', 'で', 'と', 'も', 'の', 'へ', 'か', 'ね', 'よ', 'から', 'まで', 'より', 'なら') and not (s == 'で' and prev[0] == '動詞')
        gap = small or s in ('です', 'でし', 'さん', '円') or prev[1] == '一番' or (f.lemma == '為る' and prev[0] == '名詞') or (f.pos1 in ('名詞', '動詞', '形容詞', '代名詞') and prev[0] == '助詞')
        x = [pron, kana, '' if pron else (s if re.fullmatch('[A-Za-z]+', s) else '')]
        if seg and not gap and not x[2] and not seg[-1][2]: seg[-1][0] += x[0]; seg[-1][1] += x[1]
        else: seg.append(x)
        buf += s; prev = (f.pos1, s)
        if ch and buf == ch[0]: out.append((ch.pop(0), ' '.join(z or rom(a, b) for a, b, z in seg if a or z))); buf, seg, prev = '', [], ('', '')
    assert not ch, (text, ch); return out
P = re.compile('[、。，．！？!?「」]')
rt = json.loads((R / 'data/route.json').read_text())['ja']; src = []
for L in rt['L']: src += [i[0] for i in L['items']] + [l[1] for l in L['dialog']['lines']] + [' '.join(b[1]) for b in L['builds'] + L['mix']]
for p in rt['P']: src += [' '.join(p['f']).replace('{}', s[0]) for s in p['s']] + [s[0] for s in p['s']]
for c in rt['C']: src += [x for a, b in c['turns'] for x in (a[0], ' '.join(b[1]))]
for s in rt['S']: src += [l[0] for l in s['lines']]
src += [x for l in (R / 'src/travel.js').read_text().split('\n') + (R / 'src/extras.js').read_text().split('\n') if l.startswith(' [') for x in re.findall(r"'([^']*[ぁ-ヿ一-鿿][^']*)','[^']*',(?:'[^']*'|\"[^\"]*\")\],$", l)]
talk = (R / 'src/talk.js').read_text(); talk = talk[talk.index('\n ja: ['):]; talk = talk[:talk.index('\n es: [')]
src += [re.sub(r'[\[\]]', '', x) for x in re.findall(r"'([^']*\[[^']*)'", talk)]
src += re.findall(r'([^~\'|/ ]+)~[^~]*~', re.search(r'ja: snd\((.*?)\]\),\n', (R / 'src/more.js').read_text(), re.S)[1])
src += [w for l in (R / 'data/core.tsv').read_text().strip().split('\n') for w in l.split('|')[8].split('/')]
out = {}
for t in src:
    for w, r in read(P.sub(' ', t.replace('…', ' ').replace('...', ' '))):
        if re.search('[一-鿿ぁ-ヿ]', w) and w not in out: out[w] = r
out.update(FIX)
(R / 'data/ja-read.txt').write_text('\n'.join(f'{w}|{r}' for w, r in sorted(out.items(), key=lambda x: (-len(x[0]), x[0]))) + '\n')
print(len(out), 'words')
