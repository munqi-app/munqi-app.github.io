// Keeps the whole game on the device: after the first opening it works with no internet.
// The build writes the file list and a version; a new version replaces the old copy at the next opening.
const VERSION = 'munqidh-8ff6699122', FILES = ["./","acts.js","book.js","edition.js","icon-180.png","icon-192.png","icon-512.png","index.html","manifest.json","paid.bin","pics.js","rewards.js","start.js","sub.js","voice-items.js","voice.js","web.css","web.js","fonts/OFL-LICENSE.txt","fonts/naskh-400.woff2","fonts/naskh-700.woff2"];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(r => {
    if (r.ok && new URL(e.request.url).origin === location.origin) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => e.request.mode === 'navigate' ? caches.match('index.html') : Response.error())));
});
