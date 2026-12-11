"""Builds data/zhpack.b64 from Make Me a Hanzi (https://github.com/skishore/makemeahanzi).
Download dictionary.txt and graphics.txt from that repo into a folder, then: python3 make_zhpack.py <folder>
Keeps the 6,763 GB2312 characters (common simplified), level 1 (3,755 most common) first."""
import json, gzip, base64, sys, pathlib
d = pathlib.Path(sys.argv[1]); gfx = {}
for l in open(d / 'graphics.txt'):
    x = json.loads(l); gfx[x['character']] = x['medians']
r1, r2 = [], []
for l in open(d / 'dictionary.txt'):
    x = json.loads(l); ch = x['character']
    try: b = ch.encode('gb2312')
    except UnicodeEncodeError: continue
    if ch not in gfx or not x.get('pinyin'): continue
    med = [[v for (px, py) in s for v in (round(px / 4), round((900 - py) / 4))] for s in gfx[ch]]
    row = [ch, ','.join(dict.fromkeys(x['pinyin'])), x.get('definition', ''), x.get('radical', ''), x.get('etymology', {}).get('hint', ''), x.get('decomposition', ''), med]
    (r1 if b[0] <= 0xD7 else r2).append(row)
raw = json.dumps({'n1': len(r1), 'c': r1 + r2}, ensure_ascii=False, separators=(',', ':')).encode()
pathlib.Path(__file__).parent.parent.joinpath('data', 'zhpack.b64').write_text(base64.b64encode(gzip.compress(raw, 9)).decode())
