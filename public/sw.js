// Service Worker: Seiten zuerst aus dem Netz (immer aktuell), sonst aus dem Cache.
// Notrufe, Müllplan, Busfahrplan und Start sind ab dem ersten Besuch offline da, auf Deutsch und Englisch.
const CACHE = 'rs-v3';
const PRECACHE = ['/', '/buergerinfo/notrufe/', '/buergerinfo/muellplan/', '/buergerinfo/busfahrplan/', '/aktuelles/',
  '/en/', '/en/residents/emergency/', '/en/residents/waste-collection/', '/en/residents/bus-timetable/', '/en/news/',
  '/manifest.webmanifest', '/favicon.svg', '/icons/icon-192.png', '/icons/icon-512.png'];
const notruf = (url) => (new URL(url).pathname.startsWith('/en/') ? '/en/residents/emergency/' : '/buergerinfo/notrufe/');

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req).then((hit) => hit || caches.match(notruf(req.url))))
  );
});
