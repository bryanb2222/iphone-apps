// Offline cache for Bryan's Apps
const CACHE = 'bryan-apps-v6';
const FILES = [
  './', './index.html', './base.css', './store.js', './pwa-tools.js', './manifest.webmanifest',
  './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/favicon-32.png', './favicon.ico',
  './apps/notes/index.html', './apps/jobs/index.html', './apps/calc/index.html',
  './apps/war-room/', './apps/war-room/index.html', './apps/war-room/manifest.json', './apps/war-room/sw.js',
  './apps/war-room/icons/icon-192.png', './apps/war-room/icons/icon-512.png', './apps/war-room/icons/icon.svg', './apps/war-room/icons/apple-touch-icon.png',
  './apps/simple-cyberchef/', './apps/simple-cyberchef/index.html',
  './apps/field-toolkit/', './apps/field-toolkit/index.html',
  './apps/woodworking-shop/', './apps/woodworking-shop/index.html'
];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(res => {
    const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return res;
  }).catch(() => caches.match(new URL('./index.html', self.registration.scope).href))));
});
self.addEventListener('message', e => { if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting(); });
