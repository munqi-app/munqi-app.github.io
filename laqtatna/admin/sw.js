// An empty worker for /laqtatna/admin/: it takes this folder away from the site's offline worker, so the panel always reads fresh files.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
