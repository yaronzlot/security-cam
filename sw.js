// Service Worker למצלמת אבטחה - שומר את קבצי האפליקציה לעבודה אופליין
const CACHE_NAME = 'security-cam-v1';
const ASSETS = [
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(names.filter((n) => n !== CACHE_NAME).map((n) => caches.delete(n)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  // cache-first עבור קבצי האפליקציה, network עבור כל השאר
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
