"""Builds the Translate dictionaries.
  data/core.txt  (hand-written: en|id|vi|zh|tl|ceb|ko|ja|es|fr, alternatives split by /)  ->  data/core.tsv (same + zh pinyin column)
  CC-CEDICT words, ranked by jieba word frequency  ->  added as "w" to data/zhpack.b64
Get the inputs:  npm pack cc-cedict (package/data/dictionary.json)  and  pip download jieba --no-deps (jieba/dict.txt)
Run: python3 tools/make_dict.py <dictionary.json> <jieba dict.txt>"""
import json, gzip, base64, sys, re, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
ced, jdict = sys.argv[1], sys.argv[2]
KEEP = 16000  # shortcut: top words by frequency only; raise it if common words are missing (each 1,000 adds about 40 KB to the pack)

MARK = {'a': 'āáǎà', 'e': 'ēéěè', 'i': 'īíǐì', 'o': 'ōóǒò', 'u': 'ūúǔù', 'ü': 'ǖǘǚǜ'}
def syl(s):
    s = s.replace('u:', 'ü').replace('v', 'ü')
    m = re.match(r'^([a-zü]+)([1-5])$', s)
    if not m: return s
    b, t = m.group(1), int(m.group(2))
    if t == 5 or not re.search('[aeiouü]', b): return b
    i = b.find('a') if 'a' in b else b.find('e') if 'e' in b else b.find('ou') if 'ou' in b else max(b.rfind(v) for v in 'iouü')
    return b[:i] + MARK[b[i]][t - 1] + b[i + 1:]
def py(p): return ''.join(syl(x) for x in p.lower().split())  # joined: piàoliang

freq = {}
for l in open(jdict, encoding='utf8'):
    w, f, *_ = l.split(' '); freq[w] = max(freq.get(w, 0), int(f))

best = {}  # simp -> (score, pinyin, defs)
for trad, simp, p, d, *_ in json.load(open(ced, encoding='utf8'))['all']:
    if p[:1].isupper(): continue  # names and places
    segs = [s.strip() for s in re.split(r'/|; ', '; '.join(d) if isinstance(d, list) else d) if s.strip()]
    segs = [s for s in segs if not re.match(r'(CL:|surname |(old |archaic )?variant of|see |used in |abbr\. for|also written|Taiwan pr\.|erhua variant)', s)]
    if not segs: continue
    defs = '; '.join(segs)
    cand = (len(segs), py(p), defs)
    if simp not in best or cand[0] > best[simp][0]: best[simp] = cand

# core list + pinyin
FIX = {'长': 'cháng', '干': 'gān', '重': 'zhòng', '还': 'hái', '都': 'dōu', '好': 'hǎo', '地': 'dì', '和': 'hé', '得': 'děi', '没': 'méi',
       '背': 'bèi', '种': 'zhǒng', '空': 'kōng', '少': 'shǎo', '要': 'yào', '花': 'huā', '数字': 'shùzì', '东西': 'dōngxi', '为了': 'wèile', '胖': 'pàng', '雨': 'yǔ', '切': 'qiē', '长大': 'zhǎngdà', 'T恤': 'T xù', '了': 'le', '着': 'zhe', '的': 'de', '个': 'gè', '么': 'me'}
def zpy(w):
    if w in FIX: return FIX[w]
    if w in best: return best[w][1]
    return ''.join(FIX.get(c) or (best[c][1] if c in best else '') for c in w if '一' <= c <= '鿿')
out = []
for l in open(R / 'data/core.txt', encoding='utf8'):
    c = l.rstrip('\n').split('|')
    assert len(c) == 10, l
    c.insert(4, '/'.join(zpy(w) for w in c[3].split('/')))
    out.append('|'.join(c))
(R / 'data/core.tsv').write_text('\n'.join(out) + '\n', encoding='utf8')

# CEDICT words for the Mandarin pack, most frequent first
words = sorted((w for w in best if w in freq), key=lambda w: -freq[w])[:KEEP]
tidy = lambda d: re.sub(r'\s*\[[a-z0-9: ]+\]|\s*\(Taiwan pr\.[^)]*\)|\s*\(bound form\)', '', d)[:90]
W = [[w, FIX.get(w, best[w][1]), tidy(best[w][2])] for w in words]
pk = R / 'data/zhpack.b64'
P = json.loads(gzip.decompress(base64.b64decode(pk.read_text().strip())))
P['w'] = W
pk.write_text(base64.b64encode(gzip.compress(json.dumps(P, ensure_ascii=False, separators=(',', ':')).encode(), 9)).decode())
print(len(out), 'core rows;', len(W), 'zh words')
