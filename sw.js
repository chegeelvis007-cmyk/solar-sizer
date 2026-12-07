const C = 'solar-v2';

const F = [
  './',
  'index.html',
  'manifest.json',
  'icon-192_1.png',
  'icon-512_1.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(C).then(cache => cache.addAll(F))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key !== C)
          .map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    fetch(event.request).then(response => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(C).then(cache =>
          cache.put(event.request, copy)
        );
      }
      return response;
    }).catch(() => caches.match(event.request))
  );
});
