const CACHE_NAME = '375-ore-cache-v1';
const urlsToCache = [
  './',
  './index.html',
  './manifest.json'
];

// Installa il Service Worker e salva in cache i file base
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache);
      })
  );
});

// Intercetta le richieste di rete (permette l'uso offline)
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        return response || fetch(event.request);
      })
  );
});