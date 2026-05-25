const CACHE_NAME = 'dark-library-v1';

const ASSETS = [
  '/',
  '/index.html',
  '/reader.html',
  '/manifest.json',
  '/books/besy.txt',
  '/books/karamazovy.txt',
  '/books/meridian.fb2',
  '/books/cthulhu.fb2',
  '/books/mountains.fb2'
];


self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});


self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
});


self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request).catch(() => {
      return caches.match(event.request);
    })
  );
});