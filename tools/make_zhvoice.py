"""Real recordings for the Mandarin lesson words (two characters or more) -> data/zhvoice.json {word: mp3 in base64}.
Source: Audio-CMN, CC BY-SA 4.0, 2015, Yue Tan, Nicolas Vion, Hugo Pierre Lopez, https://github.com/hugolpz/audio-cmn (here: silence cut, loudness levelled, smaller files).
Single characters stay with the phone voice: many have several readings and the recording may be the other one.
Run after adding Mandarin words: python3 tools/make_zhvoice.py (needs ffmpeg), then tools/build.py. Your own recordings: put <word>.mp3 in data/voice-zh/, they win."""
import base64, json, pathlib, re, subprocess, tempfile, urllib.parse, urllib.request, urllib.error
R = pathlib.Path(__file__).resolve().parent.parent; OUT = R / 'data/zhvoice.json'; OWN = R / 'data/voice-zh'
b = (R / 'src/base.html').read_text(); i = b.index('const ZH_LESSONS'); b = b[i:b.index('\nconst ', i + 20)]
words = re.findall(r"^\s+\['([一-鿿]{2,})','", b, re.M) + [x[0] for L in json.loads((R / 'data/route.json').read_text())['zh']['L'] for x in L['items'] if len(x[0]) > 1]
CUT = 'silenceremove=start_periods=1:start_threshold=-47dB:start_silence=0.04,areverse,silenceremove=start_periods=1:start_threshold=-46dB:start_silence=0.06,areverse'
out, miss = {}, []
with tempfile.TemporaryDirectory() as T:
    for w in dict.fromkeys(words):
        src = OWN / f'{w}.mp3'
        if not src.exists():
            src = pathlib.Path(T) / 'in.mp3'
            try: src.write_bytes(urllib.request.urlopen('https://raw.githubusercontent.com/hugolpz/audio-cmn/master/64k/hsk/cmn-' + urllib.parse.quote(w) + '.mp3', timeout=40).read())
            except urllib.error.HTTPError as e:
                if e.code != 404: raise
                miss.append(w); continue
        wav, mp3 = f'{T}/x.wav', f'{T}/x.mp3'
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', src, '-af', CUT, '-ac', '1', wav], check=True)
        v = subprocess.run(['ffmpeg', '-i', wav, '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True).stderr
        gain = min(-18 - float(re.search(r'mean_volume: (\S+)', v)[1]), -1 - float(re.search(r'max_volume: (\S+)', v)[1])) # same loudness, never clipped
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-af', f'volume={gain}dB', '-ar', '22050', '-b:a', '32k', '-write_xing', '0', mp3], check=True)
        out[w] = base64.b64encode(pathlib.Path(mp3).read_bytes()).decode()
OUT.write_text(json.dumps(out, ensure_ascii=False, separators=(',', ':')))
print(len(out), 'words', OUT.stat().st_size // 1024, 'KB; no recording:', ' '.join(miss))
