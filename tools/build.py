"""Builds the three deliverables from src/. Run: python3 tools/build.py [path to hanzi-writer.min.js]
  dist/artifact.html        for the Claude artifact (Google Fonts + CDN kept, Chinese data inline)
  index.html + zhdata.js    the GitHub Pages site (offline after one visit; Chinese data loaded on demand)
  dist/Leolingo-offline-single.html   one self-contained file for phones without a server
"""
import re, sys, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
rd = lambda p: (R / p).read_text()
def sub(s, old, new):
    assert s.count(old) == 1, (old[:60], s.count(old))
    return s.replace(old, new)
hwp = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else R / 'tools/node_modules/hanzi-writer/dist/hanzi-writer.min.js')
b64 = rd('data/zhpack.b64').strip()
code = 'const CORE = ' + __import__('json').dumps(rd('data/core.tsv'), ensure_ascii=False) + ';\n' + rd('src/travel.js') + rd('src/translate.js') + rd('src/extras.js') + rd('src/flash.js') + rd('src/practice.js')
zt = rd('src/zhtools.js')
CSS = """
/* translate */
.tr{display:flex;gap:8px;align-items:center}.tr .sr{flex:1}
.star{padding:4px 10px;min-width:40px}
input.pin.wide{max-width:none}
#show{position:fixed;inset:0;z-index:9;background:var(--paper);display:grid;place-items:center;padding:24px;text-align:center;overflow:auto}
#show .in{display:grid;gap:22px;justify-items:center;max-width:720px;width:100%}
#show .en{color:var(--muted);font-size:1.1rem}
#show .tx{font:700 clamp(2.2rem,10vw,4rem)/1.15 var(--display);overflow-wrap:anywhere}
#show .tx.han{font-family:var(--han)}
#show .ruby{font-size:1.5em;justify-content:center}
#show .tabs{justify-content:center}
.rgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%}.rgrid.k3{grid-template-columns:repeat(3,1fr)}
.rkey{border:2px solid var(--ink);background:var(--sheet);border-radius:12px;min-height:64px;padding:8px;cursor:pointer;display:grid;gap:2px;place-items:center;font:700 1.6rem var(--display)}
.rkey b{font:700 1.4rem/1.2 var(--display)}.rkey b.han{font-family:var(--han)}.rkey small{font:400 .8rem var(--body);color:var(--muted)}
.rnum{font:700 clamp(2.4rem,12vw,4rem)/1.1 var(--display);min-height:1.2em;font-variant-numeric:tabular-nums}
ul.chk{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:8px}.chk .ok{color:var(--ink)}.chk .bad{color:var(--seal);font-weight:700}
details.card summary{cursor:pointer;min-height:32px}
#cv{width:100%;max-width:300px;aspect-ratio:1;background:var(--sheet);border:2px solid var(--grid);touch-action:none;border-radius:6px}
.zline{display:flex;flex-wrap:wrap;gap:6px 4px}
.zc{display:inline-flex;flex-direction:column;align-items:center;border:0;background:none;padding:2px 3px;min-width:1.2em}
button.zc{cursor:pointer;border-radius:8px}button.zc:hover{background:var(--grid-soft)}
.zc i{font:400 .8rem/1.2 var(--body);font-style:normal;color:var(--muted)}.zc b{font:500 1.9rem/1.2 var(--han)}.zc.sp{min-width:.6em}
.zinfo{display:grid;grid-template-columns:auto 1fr;gap:14px;align-items:start;margin-top:10px}
.fcgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.fcgrid .opt{justify-content:center;text-align:center;flex-direction:column;gap:2px;min-height:64px}.opt.sel{border-color:var(--ink);background:var(--grid-soft)}.opt.fc.right{opacity:.45}
"""
s = rd('src/base.html')
s = sub(s, '<button data-mode="survival">Survival</button>', '<button data-mode="survival">Survival</button><button data-mode="translate">Translate</button><button data-mode="cards">Cards</button>')
s = sub(s, '@media (prefers-reduced-motion:reduce){*{', CSS + '@media (prefers-reduced-motion:reduce){*{')
s = sub(s, '<div class="fb" id="fb" hidden', '<div id="show" hidden></div>\n<div class="fb" id="fb" hidden')
s = sub(s, "function render() { chrome(); P.mode === 'survival' ? survival() : home(); }",
        "function render() { chrome(); P.mode === 'survival' ? survival() : P.mode === 'translate' ? translate() : P.mode === 'cards' ? cards() : home(); }")
s = sub(s, '  <h2>Why the app works this way</h2>', '  ${backupHtml()}\n  <h2>Why the app works this way</h2>')
def inject(base, zdata_inline):
    pre = ('const ZH_INLINE = true;\nconst ZHDATA = "' + b64 + '";\n') if zdata_inline else 'const ZH_INLINE = false;\n'
    return sub(base, '// ================= sessions (a lesson', code + pre + zt + '\n// ================= sessions (a lesson')
(R / 'dist').mkdir(exist_ok=True)
(R / 'dist/artifact.html').write_text(inject(s, True))
o = s
o = sub(o, '<link rel="preconnect" href="https://fonts.googleapis.com">\n', '')
o = re.sub(r'<link href="https://fonts.googleapis.com/[^>]*>\n', '', o)
o = sub(o, '<script src="https://cdn.jsdelivr.net/npm/hanzi-writer@3.7.2/dist/hanzi-writer.min.js"></script>', '<script>' + hwp.read_text() + '</script>')
o = sub(o, '<meta name="theme-color" content="#eef4ec">', '<meta name="theme-color" content="#eef4ec">\n<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="icon-192.png">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="mobile-web-app-capable" content="yes">')
reg = "\nrender();\nif ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => {});\n</script>"
o = sub(o, '\nrender();\n</script>', reg)
(R / 'dist/Leolingo-offline-single.html').write_text(inject(o, True))
(R / 'index.html').write_text(inject(o, False))
(R / 'zhdata.js').write_text('self.ZHDATA="' + b64 + '";\n')
print('ok')
