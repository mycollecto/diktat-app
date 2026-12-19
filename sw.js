// Diktat-App Service Worker: Offline-Betrieb ohne veraltete Versionen.
// HTML: zuerst Netzwerk (immer aktuell), bei Offline aus dem Cache.
// Schriften, Icons: Cache zuerst (ändern sich nie).
// Bei neuer Version CACHE hochzählen, dann werden alte Caches gelöscht.
var CACHE = 'diktat-v2.1';
var ASSETS = [
  './', './index.html', './manifest.json',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon.svg', './icons/favicon.svg', './icons/apple-touch-icon.png',
  './fonts/lora-latin-400-normal.woff2', './fonts/lora-latin-400-italic.woff2', './fonts/lora-latin-600-normal.woff2',
  './fonts/dm-mono-latin-400-normal.woff2', './fonts/dm-mono-latin-500-normal.woff2'
];

self.addEventListener('install', function(e) {
  e.waitUntil(caches.open(CACHE).then(function(c) { return c.addAll(ASSETS); }));
  self.skipWaiting();
});

self.addEventListener('activate', function(e) {
  e.waitUntil(caches.keys().then(function(keys) {
    return Promise.all(keys.filter(function(k) { return k !== CACHE; }).map(function(k) { return caches.delete(k); }));
  }).then(function() { return self.clients.claim(); }));
});

self.addEventListener('fetch', function(e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;           // CDN (Texterkennung) nicht anfassen

  if (req.mode === 'navigate' || /\.(html|json)$/.test(url.pathname)) {
    e.respondWith(
      fetch(req).then(function(res) {
        var copy = res.clone();
        caches.open(CACHE).then(function(c) { c.put(req, copy); });
        return res;
      }).catch(function() {
        return caches.match(req).then(function(m) { return m || caches.match('./index.html'); });
      })
    );
    return;
  }
  e.respondWith(
    caches.match(req).then(function(m) {
      return m || fetch(req).then(function(res) {
        var copy = res.clone();
        caches.open(CACHE).then(function(c) { c.put(req, copy); });
        return res;
      });
    })
  );
});
