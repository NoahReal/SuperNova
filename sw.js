// Offline: the app shell and course data are cached as you use them; photos are cached the first time they load.
const C = 'supernova-2-v23';
const SHELL = ['./', 'index.html', 'css/app.css', 'js/app.js', 'js/core.js', 'js/visuals.js', 'js/diagrams.js', 'js/teams.js', 'js/scenes.js', 'js/chessplay.js', 'js/cities.js', 'js/tts.js', 'js/tts-worker.js', 'js/courseicons.js', 'js/tutor.js', 'js/reference.js', 'js/audio.js', 'js/maths.js', 'js/sync.js', 'js/config.js', 'js/play.js', 'data/index.json', 'manifest.webmanifest', 'icon-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/legacy/')) return;
  if (u.pathname.includes('/img/') || u.pathname.includes('/vendor/')) {   // photos and the voice model: fetched once, then from the cache
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(n => { const c = n.clone(); caches.open(C).then(x => x.put(e.request, c)); return n; }))); return; }
  e.respondWith(fetch(e.request).then(n => { const c = n.clone(); caches.open(C).then(x => x.put(e.request, c)); return n; }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
