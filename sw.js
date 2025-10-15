self.addEventListener('install', function(e){
  e.waitUntil(caches.open('cv-cache').then(function(cache){
    return cache.addAll(['/','/index.html','/styles.css','/app.js']);
  }));
});
self.addEventListener('fetch', function(event){
  event.respondWith(caches.match(event.request).then(function(response){
    return response || fetch(event.request);
  }));
});
