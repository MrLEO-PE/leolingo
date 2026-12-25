"""Stops 18 and up. data/route/shared.txt holds the English (one plan for every language), data/route/<lang>.txt the words.
Korean, Japanese, Spanish and French (FULL) have all 36 stops here: data/route/start.txt is the English plan of stops 1 to 17.
In their files a text can carry its own English and another text for the English course: "text::English=>text as a meaning"; a word: "word|hook|meaning for the English course|English~picture".
Checks that every language has the same number of items, lines, builds and fills, then writes data/route.json and docs/route-check.csv.
Run: python3 tools/make_route.py  (needs pypinyin), then tools/build.py"""
import csv, json, pathlib, re
from pypinyin import pinyin, Style, load_phrases_dict
R = pathlib.Path(__file__).resolve().parent.parent
D = R / 'data/route'
FULL = ['ko', 'ja', 'es', 'fr']
LG = ['id', 'vi', 'zh', 'tl', 'ceb'] + FULL
sp = lambda s: [x.strip() for x in s.split(' / ')]
HAN = lambda c: '\u4e00' <= c <= '\u9fff'
fix = {'朋友': 'péng you', '衣服': 'yī fu', '意思': 'yì si', '喜欢': 'xǐ huan', '为什么': 'wèi shén me', '什么': 'shén me', '怎么': 'zěn me', '多少': 'duō shao', '肚子': 'dù zi',
       '时候': 'shí hou', '哪里': 'nǎ li', '这里': 'zhè lǐ', '觉得': 'jué de', '两个': 'liǎng gè', '两张': 'liǎng zhāng', '这个': 'zhè ge', '那个': 'nà ge', '几个': 'jǐ gè', '下个': 'xià ge', '一起': 'yì qǐ',
       '一样': 'yí yàng', '一下': 'yí xià', '一点': 'yì diǎn', '一路': 'yí lù', '不要': 'bú yào', '不是': 'bú shì', '不去': 'bú qù', '不辣': 'bú là', '不对': 'bú duì', '不饿': 'bú è', '不贵': 'bú guì', '医生': 'yī shēng',
       '我们': 'wǒ men', '说慢': 'shuō màn', '觉得有': 'jué de yǒu', '发给': 'fā gěi', '忘了': 'wàng le', '坏了': 'huài le', '好了': 'hǎo le', '睡觉': 'shuì jiào', '这件': 'zhè jiàn', '还': 'hái', '地址': 'dì zhǐ', '照片': 'zhào piàn', '好吃': 'hǎo chī', '好看': 'hǎo kàn', '找': 'zhǎo', '和': 'hé', '脚': 'jiǎo', '药': 'yào', '头疼': 'tóu téng', '名字': 'míng zi',
       '谢谢': 'xiè xie', '一个月': 'yí gè yuè', '一个朋友': 'yí gè péng you', '两个星期': 'liǎng gè xīng qī', '上个星期': 'shàng ge xīng qī', '钥匙': 'yào shi', '孩子': 'hái zi', '别客气': 'bié kè qi', '找不到': 'zhǎo bú dào', '说得': 'shuō de', '什么时候': 'shén me shí hou', '包里': 'bāo lǐ', '车上': 'chē shàng', '吃的': 'chī de', '真的': 'zhēn de', '对了': 'duì le', '饱了': 'bǎo le', '丢了': 'diū le', '丢的': 'diū de', '重要': 'zhòng yào', '一点': 'yì diǎn', '找了': 'zhǎo le'}
load_phrases_dict({k: [[s] for s in v.split()] for k, v in fix.items()})
def py(t):
    sy = [x[0] for x in pinyin(t, style=Style.TONE, errors=lambda s: []) if x and x[0]]
    hz = [c for c in t if HAN(c)]; assert len(hz) == len(sy), (t, sy)
    for i in range(len(hz) - 1):  # 不 is said with a rising tone before a falling one
        if hz[i] == '不': sy[i] = 'bú' if re.search('[àèìòùǜ]', sy[i + 1]) else 'bù'
    return ' '.join(sy)
def parse(lines):
    stops, extra, cur = {}, [], None
    for l in lines:
        l = l.rstrip()
        if not l or l.startswith('// '): continue
        m = re.match(r'(?:# )?(\d\d) (.*)', l)
        if m and not extra: cur = stops[int(m[1])] = {'h': m[2]}
        elif l.startswith('= '): cur = {'h': l[2:], 'L': []}; extra.append(cur)
        elif extra: cur['L'].append(l)
        else: cur[l[0]] = l[2:]
    return stops, extra
def cut(t, en): # "text::English=>meaning" -> text, English, meaning
    t, _, rev = t.partition('=>'); t, _, own = t.partition('::'); return t, own or en, rev or t
E, EX = parse((D / 'shared.txt').read_text().split('\n'))
E1, EX1 = parse((D / 'start.txt').read_text().split('\n'))
# mixed sentences: words of several stops together (data/route/mix.txt)
MIX, cur = [], None
for l in (D / 'mix.txt').read_text().split('\n'):
    if l.startswith('## '): n, en = l[3:].split(' ', 1); cur = {'n': int(n), 'en': en}; MIX.append(cur)
    elif l and not l.startswith('//'): k, t = l.split(' ', 1); cur[k] = t.split('+')
for m in MIX: assert all(2 <= len(m[k]) <= 9 for k in LG) and m['n'] in E, m
out, rows = {}, []
NUMS = {7: 3, 8: 2} # number questions in a lesson
REV = {} # what tools/ need for the English course: {lang: {stop: {'w': [...], 'd': [...], 'b': [...], 'p': [...]}, 'x': [...]}}
for lg in LG:
    EN, XX = ({**E1, **E}, EX1 + EX) if lg in FULL else (E, EX); rv = REV[lg] = {'x': []}
    T, TX = parse((D / (lg + '.txt')).read_text().split('\n'))
    zh = lg == 'zh'; j = '' if zh else ' '
    assert sorted(T) == sorted(EN) and len(TX) == len(XX), (lg, len(T), len(TX), len(XX))
    L, P, K, C, S = [], [], [], [], []
    for n in sorted(EN):
        e, t = EN[n], T[n]; at = f'{lg} {n}'
        city, native = t['h'].split('|')
        ew, tw = [x.split('~') for x in sp(e['w'])], [x.split('|') for x in sp(t['w'])]
        ed, td, eb, tb, ep = [x.split('~') for x in sp(e['d'])], sp(t['d']), sp(e['b']), sp(t['b']), sp(e['p'])
        frame, fills = t['p'].split('|'); fills = sp(fills)
        for a, b in zip(ew, tw):
            if len(b) > 3: a[:] = b[3].split('~')
        rv[n] = {'w': [(b[2:3] or [''])[0] or b[0] for b in tw]}
        if lg in FULL: tw = [b[:2] for b in tw]
        def own(k, ts, es): # keeps the text, and its own English when it has one
            L = [cut(a, b) for a, b in zip(ts, es)]; rv[n][k] = [x[2] for x in L]; return [x[0] for x in L], [x[1] for x in L]
        td, x = own('d', td, [d[1] for d in ed]); ed = [[d[0], y] for d, y in zip(ed, x)]; tb, eb = own('b', tb, eb); fills, ep = own('p', fills, ep)
        assert len(ew) == len(tw) and (n < 18 or len(tw) == 6), (at, 'items', len(tw)); assert len(ed) == len(td) == 4, (at, 'dialog', len(td))
        assert len(eb) == len(tb) == 3, (at, 'builds'); assert len(ep) == len(fills) == 3, (at, 'fills'); assert frame.count('{}') == 1, at
        assert all(len(x) == (3 if zh else 2) for x in tw), (at, tw)
        if zh: assert all(len(x[1].split()) == sum(map(HAN, x[0])) for x in tw), (at, 'pinyin count')
        items = [[a[0], a[1], b[0], b[1], a[2]] if zh else [a[0], b[0], b[1], a[1]] for a, b in zip(tw, ew)]
        q = e['q'].split('~')
        L.append({'city': city, 'native': native, 'topic': e['h'], 'items': items, 'dialog': {'lines': [[d[0], x, py(x), d[1]] if zh else [d[0], x, d[1]] for d, x in zip(ed, td)], 'q': q[0], 'opts': q[1:]},
                  'builds': [[a, b.split('+')] for a, b in zip(eb, tb)], **({'nums': NUMS[n]} if lg in FULL and n in NUMS else {}), 'mix': [[m['en'], m[lg]] for m in MIX if m['n'] == n], 'card': t['t']})
        P.append({'f': frame.split('+'), 's': [[f, py(f) if zh else '', a] for f, a in zip(fills, ep)]})
        K.append(sp(t['k']))
        for a, b in zip(ew, tw): rows.append([lg, n, 'word', b[0], b[1] if zh else '', a[0]])
        for d, x in zip(ed, td): rows.append([lg, n, 'dialog', x, py(x) if zh else '', d[1]])
        for a, b in zip(eb, tb): rows.append([lg, n, 'sentence', b.replace('+', j), py(b) if zh else '', a])
        for m in MIX:
            if m['n'] == n: x = j.join(m[lg]); rows.append([lg, n, 'mixed', x, py(x) if zh else '', m['en']])
        for f, a in zip(fills, ep): x = frame.replace('+', j).replace('{}', f); rows.append([lg, n, 'pattern', x, py(x) if zh else '', a])
    for e, t in zip(XX, TX):
        kind, after, title = e['h'].split(' ', 2); assert t['h'] == kind, (lg, e['h'])
        body, qs = [l for l in e['L'] if not l.startswith('q ')], [l[2:].split('~') for l in e['L'] if l.startswith('q ')]
        assert len(body) == len(t['L']), (lg, title, len(body), len(t['L']))
        if kind == 'conv':
            turns = []
            for a, b in zip(body, t['L']):
                (ea, eb_), (ta, tb_) = a.split('~'), b.split('~'); (ta, ea, ra), (tb_, eb_, rb) = cut(ta, ea), cut(tb_, eb_); rv['x'].append(ra + '~' + rb); turns.append([[ta, py(ta) if zh else '', ea], [eb_, tb_.split('+')]])
                rows.append([lg, after, 'conversation', ta, py(ta) if zh else '', ea]); rows.append([lg, after, 'reply', tb_.replace('+', j), py(tb_) if zh else '', eb_])
            C.append({'t': title, 'after': int(after), 'turns': turns})
        else:
            L_ = [cut(x, a) for a, x in zip(body, t['L'])]; rv['x'] += [x[2] for x in L_]; body, t['L'] = [x[1] for x in L_], [x[0] for x in L_]
            S.append({'t': title, 'after': int(after), 'lines': [[x, py(x) if zh else '', a] for a, x in zip(body, t['L'])], 'qs': [[q[0], q[1:]] for q in qs]})
            for a, x in zip(body, t['L']): rows.append([lg, after, 'story', x, py(x) if zh else '', a])
    out[lg] = {'L': L, 'P': P, 'K': K, 'C': C, 'S': S}
    if lg in FULL: out[lg]['W'] = {n: rv[n]['w'] for n in EN if n > 17 and rv[n]['w'] != [i[0] for i in L[n - 1]['items']]} # meanings for the English course that differ from the word itself
# strokes for the new characters (hanzi-writer-data), kept in data/chars.json; run with the package folder as argument to refresh
import sys
base = set(re.findall(r'"(.)":\{"strokes"', (R / 'src/base.html').read_text()))
cf = R / 'data/chars.json'; chars = json.loads(cf.read_text()) if cf.exists() else {}
need = {c for L in out['zh']['L'] for it in L['items'] for c in it[0] if HAN(c)} - base
if len(sys.argv) > 1 and sys.argv[1] != '--rev':
    for c in sorted(need - set(chars)): d = json.loads((pathlib.Path(sys.argv[1]) / (c + '.json')).read_text()); chars[c] = {'strokes': d['strokes'], 'medians': d['medians']}
    cf.write_text(json.dumps({c: chars[c] for c in sorted(need)}, ensure_ascii=False, separators=(',', ':')))
assert not need - set(chars), ('no strokes for', need - set(chars))
(R / 'data/route.json').write_text(json.dumps(out, ensure_ascii=False, separators=(',', ':')))
with open(R / 'docs/route-check.csv', 'w', newline='', encoding='utf-8-sig') as f:
    w = csv.writer(f); w.writerow(['Language', 'Stop', 'Kind', 'Text', 'Pinyin', 'English', 'Correct? (Y/N)', 'Better version']); w.writerows(rows)
print({k: (len(v['L']), len(v['C']), len(v['S'])) for k, v in out.items()}, len(rows), 'rows')
if '--rev' in sys.argv: (R / 'dist').mkdir(exist_ok=True); (R / 'dist/rev.json').write_text(json.dumps({k: REV[k] for k in FULL}, ensure_ascii=False)) # texts for new columns of data/english.txt
