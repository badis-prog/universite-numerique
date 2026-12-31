const CACHE = 'almarifa-v7-20261231';
const ASSETS = ['./','index.html?v=7','styles.css?v=7','lessons.js?v=7','app.js?v=7','passages.js?v=7','v7.js?v=7','manifest.webmanifest?v=7','icons/icon.svg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(res => {
    const copy = res.clone();
    caches.open(CACHE).then(c => c.put(e.request, copy));
    return res;
  }).catch(() => caches.match(e.request, {ignoreSearch:true}).then(hit => hit || caches.match('index.html?v=7'))));
});
