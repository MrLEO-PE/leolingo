# Leolingo

Phone language app for Bahasa Indonesia, Vietnamese, Mandarin, Tagalog, Bisaya, Korean, Japanese, Spanish and French, and English for speakers of each of these nine. Works offline after one visit.

Live site (GitHub Pages): https://mrleo-pe.github.io/leolingo/ . Open it once with internet, then Add to Home Screen.

## Modes
- Learn: the same route in every language: 5 units, 36 stops, a test per unit, one daily plan. Spaced review, tone gym (Vietnamese, Mandarin), stroke writing (Mandarin).
- Survival: quick tabs of lines to tap, hear and self-test.
- Translate: offline phrasebook, search, numbers to 999,999, big "Show" card, a reply board so the other person can answer by tapping, record yourself, saved cards with spaced practice, and pre-trip check. Mandarin also has a handwriting pad, a character reader and character lookup.

## Files
- `index.html`, `zhdata.js`, `sw.js`, `manifest.webmanifest`, icons: the published site (built, do not edit by hand).
- `src/`: `base.html` (the app), `travel.js` (phrasebook), `translate.js`, `extras.js`, `zhtools.js`.
- `src/more.js`: Korean, Japanese, Spanish and French: numbers, sound training, Latin letters for Korean (by rule) and Japanese (`data/ja-read.txt`).
- `data/zhvoice.json`: 89 Mandarin lesson words spoken by a native speaker (Audio-CMN by Yue Tan, Nicolas Vion and Hugo Pierre Lopez, 2015, https://github.com/hugolpz/audio-cmn, CC BY-SA 4.0; shortened and levelled here, same licence). `tools/make_zhvoice.py` rebuilds it; put your own recordings in `data/voice-zh/<word>.mp3`.
- `data/zhpack.b64`: Mandarin character data. `tools/make_zhpack.py` rebuilds it from Make Me a Hanzi.
- `tools/build.py`: builds the site and `dist/` (Claude artifact version and one-file offline version).
- `docs/phrasebook-check.csv`: every phrase in the first five languages, for native speakers to correct.

## Build
```
npm install --prefix tools hanzi-writer@3.7.2
python3 tools/build.py
```
After changing the site, bump `CACHE` in `sw.js` so phones fetch the new files.

## Data and credits
Mandarin character data: Make Me a Hanzi (skishore/makemeahanzi), which derives from Arphic PL fonts and CC-CEDICT, under the Arphic Public License and LGPL-style terms. Stroke animation: hanzi-writer (MIT).

## Known gaps
No word dictionary yet (CC-CEDICT), so the Mandarin reader explains one character at a time. Vietnamese, Tagalog, Bisaya, Korean, Japanese, Spanish, French and the phrasebook were written by Claude and need a native check. Tagalog and Bisaya number joining rules above 99 are from memory.

English courses: `data/english.txt` (stops 1 to 17, topics and grammar tips; stops 18 to 36 are the route turned around by `src/english.js`) and `data/ui.txt` (every menu and instruction in the nine languages, swapped in by `src/i18n.js`: a new interface text needs a line there). Written by Claude, not checked by native speakers.

Stops 18 to 36: `data/route/shared.txt` (one English plan) + `data/route/<lang>.txt`; run `python3 tools/make_route.py` (needs pypinyin), then `python3 tools/build.py`.

Korean, Japanese, Spanish and French: all 36 stops are in `data/route/<lang>.txt`, with `data/route/start.txt` as the English plan of stops 1 to 17. After changing Japanese anywhere: `python3 tools/make_ja.py` (needs fugashi and unidic-lite) before the build.

Mixed sentences that reuse words across stops: `data/route/mix.txt`, same build steps.
