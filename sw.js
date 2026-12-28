// Last Breath service worker: the page is fetched fresh when online (new builds show at once, no ?v= needed);
// icons and three.js come from the cache; offline, the last saved page still starts.
const CACHE = 'thv-b177';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-512-maskable.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
const save = (req, r) => { if (r && (r.status === 200 || r.type === 'opaque')) { const c = r.clone(); caches.open(CACHE).then(ch => ch.put(req, c)); } return r; };
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (req.mode === 'navigate') {                                    // the game page: network first, cache as fallback
    e.respondWith(fetch(req).then(r => save('./index.html', r)).catch(() => caches.match('./index.html', { ignoreSearch: true })));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => save(req, r))));   // everything else: cache first (no HTML fallback for scripts)
});
