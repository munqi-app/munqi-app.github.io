// An empty worker for /laqtatna/: it takes this folder away from the site's offline worker, so this page and the app file are always fresh.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
