// Offline support: cache the app shell on install, cache Google Fonts on first use.
// Bump VERSION when shell files change so old caches are dropped.
const VERSION = 'v4';
const CACHE = 'doodleloop-' + VERSION;
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('doodleloop-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

function put(req, res) {
  if (res && (res.ok || res.type === 'opaque')) {
    const copy = res.clone();
    caches.open(CACHE).then(c => c.put(req, copy));
  }
  return res;
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Page: network first so updates show up when online, cache when offline.
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(res => put('index.html', res))
      .catch(() => caches.match('index.html')));
    return;
  }

  // Same-origin files and fonts: cache first, fetch and store on a miss.
  if (url.origin === location.origin || FONT_HOSTS.includes(url.hostname)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => put(req, res))));
  }
});
