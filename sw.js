/* Service worker: بيخزّن ملفات محرّك بايثون بعد أول تحميل، فالتشغيل التاني بيبقى من الكاش */
var CACHE = 'pysec-pyodide-v1';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var url = e.request.url;
  if (url.indexOf('cdn.jsdelivr.net/pyodide/') === -1) return;
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(e.request).then(function (hit) {
      if (hit) return hit;
      return fetch(e.request).then(function (res) {
        if (res && res.ok && e.request.method === 'GET') c.put(e.request, res.clone());
        return res;
      });
    });
  }));
});
