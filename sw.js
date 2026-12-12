const CACHE_NAME = 'kasir-elghani-v1';
const ASSETS = [
  '/kasirelghani/',
  '/kasirelghani/index.html',
  '/kasirelghani/manifest.json'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
