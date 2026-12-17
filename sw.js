// Pages: network first (3 s), cache as the offline fallback. Other files: serve from cache, refresh in the background.
// shortcut: 'reload'/'no-cache' skip the browser's 10-minute HTTP cache, which used to put an old index.html into a new cache.
const CACHE = 'leolingo-v43', FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'zhdata.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  // only the app's own files: translation services must never be cached (ignoreSearch made every translation the first one)
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const q = { ignoreSearch: true }, net = () => fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const k = r.clone(); caches.open(CACHE).then(c => c.put(e.request, k)); } return r; });
  if (e.request.mode === 'navigate') {
    e.respondWith(Promise.race([net(), new Promise((_, no) => setTimeout(no, 3000))]).catch(() => caches.match(e.request, q).then(hit => hit || caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(e.request, q).then(hit => { const n = net().catch(() => hit); return hit || n; }));
});
