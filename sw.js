// Simpan halaman tiles supaya app cepat dibuka. Sentiasa cuba versi terbaru dulu.
const CACHE = 'mka-apps-v9';
const FILES = ['./', 'manifest.json', 'icon-m-192.png', 'icon-m-512.png', 'logo.png', 'report.svg', 'sign.svg', 'tool.svg', 'check.svg', 'car.svg', 'meeting.svg', 'calendar.svg', 'progress.svg', 'arrange.svg', 'target.svg', 'schedule.svg'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, k))); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
