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
J = lambda n, f: 'const ' + n + ' = ' + __import__('json').dumps(rd(f), ensure_ascii=False) + ';\n'
code = J('CORE', 'data/core.tsv') + J('NOTES', 'data/notes.txt') + J('EMO', 'data/emoji.txt') + J('PART', 'data/particles.txt') + rd('src/travel.js') + rd('src/translate.js') + rd('src/extras.js') + rd('src/flash.js') + rd('src/talk.js') + rd('src/practice.js') + J('UI', 'data/ui.txt') + rd('src/i18n.js')
zt = rd('src/zhtools.js')
CSS = """
/* translate */
.tr{display:flex;flex-wrap:wrap;gap:2px 6px;align-items:center;justify-content:flex-end;border-bottom:1.5px dashed var(--grid-soft);padding:4px 0 6px;margin:0}
.tr .sr{flex:1 1 100%;border-bottom:0;padding:2px;align-items:center;gap:10px;min-height:0}
.tr .sr b{font-size:1rem;line-height:1.25}.tr .sr b.han{font-size:1.3rem}
.tr .sr span{max-width:46%;font-size:.95rem;color:var(--ink)}
.tr .btn.play{flex:none;min-height:30px;padding:2px 12px;font-size:.8rem;border-radius:8px}.tr .btn.star{padding:2px 10px;min-width:0}
.tr .gl{flex:1 1 100%;gap:2px 9px;padding:0 2px 2px;justify-content:flex-start}.tr .gl span{min-width:0;align-items:flex-start}
.tr .gl b{font-size:.95rem}.tr .gl b.han{font-size:1.05rem}.tr .gl i,.tr .gl small{font-size:.68rem;line-height:1.2}
.star{padding:4px 10px;min-width:40px}
.best{display:grid;gap:8px}.best .emo{font-size:3rem;line-height:1}.best .bw{display:flex;flex-wrap:wrap;gap:8px}.best .bw .sr{flex:0 1 auto;width:auto}
.best .bw b{font:700 1.8rem/1.2 var(--display)}.best .bw b.han{font-family:var(--han)}.best .note{margin:0;padding:8px 12px;border-left:4px solid var(--ink);background:var(--grid-soft);border-radius:6px}
.sr.ex{flex-direction:column;align-items:flex-start}
.gl{display:flex;flex-wrap:wrap;gap:6px 10px;padding:6px 2px 10px}.gl span{display:inline-flex;flex-direction:column;align-items:center;min-width:2em}
.gl b{font:600 1.15rem/1.2 var(--display)}.gl b.han{font:500 1.5rem/1.2 var(--han)}.gl i{font:400 .8rem var(--body);font-style:normal;color:var(--muted)}.gl small{font:400 .8rem var(--body);color:var(--seal)}
input.pin.wide{max-width:none}
#dtq{flex:1;width:100%;font:1rem/1.4 var(--body);padding:10px;border:2px solid var(--ink);border-radius:10px;background:var(--sheet);color:var(--ink);resize:none;min-height:46px}.dtrow{flex-wrap:nowrap;align-items:stretch}
.dthead{display:flex;gap:6px;align-items:center}.dthead .btn{white-space:nowrap;padding:4px 10px}.dthead span{flex:1}
#dth{display:flex;flex-direction:column;gap:10px;padding:10px 0;max-height:max(150px,calc(100dvh - 490px));overflow-y:auto}
.bub{max-width:88%;padding:8px 12px;border-radius:16px;border:2px solid var(--ink);background:var(--sheet);display:grid;gap:2px}
.bub.me{align-self:flex-end;background:color-mix(in srgb,#5b86e5 24%,var(--sheet));border-color:transparent;border-bottom-right-radius:4px}.bub.them{align-self:flex-start;background:color-mix(in srgb,var(--muted) 18%,var(--sheet));border-color:transparent;border-bottom-left-radius:4px}
.bub b{font:600 1.3rem/1.3 var(--display)}.bub .han{font-family:var(--han)}.bub small{color:var(--muted);font-size:.9rem}.bub i{font-style:normal;font-size:.85rem;color:var(--muted)}
.bub .bact{display:flex;gap:6px;align-items:center;flex-wrap:wrap}.bub em{font-size:.7rem;color:var(--muted)}
.bub.live{border-style:dashed;opacity:.7;font-size:1.1rem}
#dth .bub{overflow-wrap:anywhere}#dth b{font-size:calc(1.3rem*var(--dts,1))}#dth small{font-size:calc(.9rem*(.7 + .3*var(--dts,1)))}#dth i{font-size:calc(.85rem*(.7 + .3*var(--dts,1)))}#dth .live{font-size:calc(1.1rem*var(--dts,1))}
.dtbar{display:grid;gap:8px;border-top:2px solid var(--ink);padding-top:10px}
.dtmics{display:flex;justify-content:space-between;align-items:center;gap:8px}.mlab{text-align:center;font-size:.8rem;color:var(--muted)}
.mic{flex:none;width:96px;height:96px;border-radius:50%;border:0;display:grid;place-content:center;gap:2px;cursor:pointer;font:600 .78rem/1.15 var(--body);padding:8px;text-align:center;color:#111}.mic span:first-child{font-size:1.7rem}
.mic.them{background:color-mix(in srgb,var(--muted) 35%,var(--sheet));color:var(--ink)}.mic.me{background:#9db8f0}
.mic.on{background:var(--seal);color:#fff;animation:pulse 1.2s infinite}@keyframes pulse{50%{transform:scale(1.06)}}.mic:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
.dtcard.full{position:fixed;inset:0;z-index:9;margin:0;border-radius:0;display:flex;flex-direction:column;padding:12px 12px calc(12px + env(safe-area-inset-bottom))}
.dtcard.full #dth{flex:1;max-height:none}.dtcard.full .bub{max-width:96%}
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
#inapp{margin-top:8px}#inapp p{margin:0 0 8px}#inapp .row{gap:8px;flex-wrap:nowrap}#inapp ~ #app .notice{display:none}#inapp a.btn{text-decoration:none}body.focus:has(.top) #inapp{display:none}
#cv{width:100%;max-width:300px;aspect-ratio:1;background:var(--sheet);border:2px solid var(--grid);touch-action:none;border-radius:6px}
.zline{display:flex;flex-wrap:wrap;gap:6px 4px}
.zc{display:inline-flex;flex-direction:column;align-items:center;border:0;background:none;padding:2px 3px;min-width:1.2em}
button.zc{cursor:pointer;border-radius:8px}button.zc:hover{background:var(--grid-soft)}
.zc i{font:400 .8rem/1.2 var(--body);font-style:normal;color:var(--muted)}.zc b{font:500 1.9rem/1.2 var(--han)}.zc.sp{min-width:.6em}
.zinfo{display:grid;grid-template-columns:auto 1fr;gap:14px;align-items:start;margin-top:10px}
.fcgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.fcgrid .opt{justify-content:center;text-align:center;flex-direction:column;gap:2px;min-height:64px}.opt.sel{border-color:var(--ink);background:var(--grid-soft)}.opt.fc.right{opacity:.45}
"""
s = rd('src/base.html')
s = sub(s, '@media (prefers-reduced-motion:reduce){*{', CSS + '@media (prefers-reduced-motion:reduce){*{')
s = sub(s, '<div class="fb" id="fb" hidden', '<div id="show" hidden></div>\n<div class="fb" id="fb" hidden')
s = sub(s, '/*ROUTE*/null', rd('data/route.json'))
s = sub(s, '/*CHARS*/null', rd('data/chars.json'))
s = sub(s, '/*MORE*/', J('JA_R', 'data/ja-read.txt') + rd('src/more.js'))
s = sub(s, '/*ENGLISH*/', J('ENSRC', 'data/english.txt') + rd('src/english.js'))
zv = rd('data/zhvoice.json')
def inject(base, zdata_inline):
    base = sub(base, '/*ZHVOICE*/', 'self.ZHVOICE = ' + zv + ';' if zdata_inline else '')
    pre = ('const ZH_INLINE = true;\nconst ZHDATA = "' + b64 + '";\n') if zdata_inline else 'const ZH_INLINE = false;\n'
    return sub(base, '// ================= sessions (a lesson', code + pre + zt + '\n// ================= sessions (a lesson')
(R / 'dist').mkdir(exist_ok=True)
(R / 'dist/artifact.html').write_text(inject(s, True))
o = s
o = sub(o, '<link rel="preconnect" href="https://fonts.googleapis.com">\n', '')
o = re.sub(r'<link href="https://fonts.googleapis.com/[^>]*>\n', '', o)
o = sub(o, '<script src="https://cdn.jsdelivr.net/npm/hanzi-writer@3.7.2/dist/hanzi-writer.min.js"></script>', '<script>' + hwp.read_text() + '</script>')
o = sub(o, '<meta name="theme-color" content="#eef4ec">', '<meta name="theme-color" content="#eef4ec">\n<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="icon-192.png">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="mobile-web-app-capable" content="yes">')
reg = "\nP.t ? render() : langPage();\ninApp();\ncountDay('o');\nif ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => {});\n</script>"
o = sub(o, '\nP.t ? render() : langPage();\n</script>', reg)
(R / 'dist/Leolingo-offline-single.html').write_text(inject(o, True))
# the website only: the picture and text people see when someone sends them the link
SITE, TXT = 'https://mrleo-pe.github.io/leolingo/', 'Free app, no sign-up. Learn Mandarin, Korean, Japanese, Spanish, French, Indonesian, Vietnamese, Tagalog, Bisaya or English.'
og = f'<meta name="description" content="{TXT}">\n' + ''.join(f'<meta property="og:{k}" content="{v}">\n' for k, v in [('type', 'website'), ('site_name', 'Leolingo'), ('title', 'Leolingo: talk to people, not to horses'), ('description', TXT), ('url', SITE), ('image', SITE + 'share.jpg'), ('image:width', '1200'), ('image:height', '630'), ('image:alt', 'Leo and his horse')]) + '<meta name="twitter:card" content="summary_large_image">\n'
o = sub(o, '<link rel="manifest" href="manifest.webmanifest">', og + '<link rel="manifest" href="manifest.webmanifest">')
(R / 'index.html').write_text(inject(o, False))
(R / 'zhvoice.js').write_text('self.ZHVOICE=' + zv + ';\n')
(R / 'zhdata.js').write_text('self.ZHDATA="' + b64 + '";\n')
import hashlib  # the service worker keeps zhdata.js between updates while its content stays the same
sw = R / 'sw.js'; sw.write_text(re.sub(r"leolingo-zh-[0-9a-f]+", 'leolingo-zh-' + hashlib.sha256((R / 'zhdata.js').read_bytes()).hexdigest()[:16], sw.read_text(), count=1))
print('ok')
