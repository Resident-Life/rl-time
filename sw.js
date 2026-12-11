// Minimal service worker: lets phones install the app; always fetches fresh pages.
const CACHE = 'rl-time-v1';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icons/rl-icon-192.png', 'icons/rl-icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
