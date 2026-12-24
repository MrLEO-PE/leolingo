// Pages: network first (3 s), cache as the offline fallback. Other files: serve from cache, refresh in the background.
// shortcut: 'reload'/'no-cache' skip the browser's 10-minute HTTP cache, which used to put an old index.html into a new cache.
const CACHE = 'leolingo-v71', FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
// The Chinese character file (1.8 MB to download) has its own cache, named after its content by tools/build.py: an update downloads it only if it changed.
const ZH = 'leolingo-zh-0d4a7028ea53e832';
const hash = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join('').slice(0, 16);
async function keepZh() {
  const c = await caches.open(ZH); if (await c.match('zhdata.js')) return;
  const old = await caches.match('zhdata.js'); // the same file in an older cache: copy it
  if (old && ZH.endsWith(await hash(await old.clone().arrayBuffer()))) return c.put('zhdata.js', old);
  try { await c.add(new Request('zhdata.js', { cache: 'reload' })); } catch (e) { if (old) await (await caches.open(CACHE)).put('zhdata.js', old); } // no signal: the old one until the next try
}
self.addEventListener('install', e => { e.waitUntil(Promise.all([caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))), keepZh().catch(() => {})]).then(() => self.skipWaiting())); });
// only old app versions go: 'leolingo-voice' holds the voice clips saved for offline use
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => /^leolingo-(v\d|zh-)/.test(k) && k !== CACHE && k !== ZH).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  // only the app's own files: translation services must never be cached (ignoreSearch made every translation the first one)
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname.endsWith('.mp4')) return; // the presentation video: the browser downloads it itself, so it can resume, and no copy is kept
  if (u.pathname.endsWith('/zhdata.js')) {
    e.respondWith(caches.open(ZH).then(async c => await c.match('zhdata.js') || fetch(e.request).then(r => { if (r.ok) c.put('zhdata.js', r.clone()); return r; }).catch(() => caches.match('zhdata.js'))));
    return;
  }
  const q = { ignoreSearch: true }, net = () => fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const k = r.clone(); caches.open(CACHE).then(c => c.put(e.request, k)); } return r; });
  if (e.request.mode === 'navigate') {
    e.respondWith(Promise.race([net(), new Promise((_, no) => setTimeout(no, 3000))]).catch(() => caches.match(e.request, q).then(hit => hit || caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(e.request, q).then(hit => { const n = net().catch(() => hit); return hit || n; }));
});
