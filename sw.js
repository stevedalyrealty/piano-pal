// Piano Pal offline support. The app is one page plus a few files, so they are all kept on the device.
// Change VERSION whenever the app changes, so devices pick up the new copy.
const VERSION = 'piano-pal-v7';
const APP_FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(VERSION).then(cache => cache.addAll(APP_FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Serve from the device right away, and refresh the saved copy in the background when online.
// This also keeps the Google Fonts working offline once they've loaded one time.
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameSite = url.origin === self.location.origin;
  const fonts = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (!sameSite && !fonts) return;
  // The page itself: get the newest copy when online, so updates show up right away.
  if (req.mode === 'navigate') {
    event.respondWith(
      caches.open(VERSION).then(cache =>
        fetch(req)
          .then(res => { if (res.ok) cache.put('./index.html', res.clone()); return res; })
          .catch(async () => (await cache.match(req, { ignoreSearch: true })) || cache.match('./index.html'))
      )
    );
    return;
  }
  event.respondWith(
    caches.open(VERSION).then(async cache => {
      const saved = await cache.match(req, { ignoreSearch: sameSite });
      const fresh = fetch(req)
        .then(res => { if (res.ok || res.type === 'opaque') cache.put(req, res.clone()); return res; })
        .catch(() => saved);
      return saved || fresh;
    })
  );
});
