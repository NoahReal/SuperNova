// Offline: the app shell and course data are cached as you use them; photos are cached the first time they load.
const C = 'supernova-2-v49';
const SHELL = ['./', 'index.html', 'css/app.css', 'css/ui.css', 'js/app.js', 'js/core.js', 'js/visuals.js', 'js/diagrams.js', 'js/teams.js', 'js/scenes.js', 'js/chessplay.js', 'js/cities.js', 'js/tts.js', 'js/tts-worker.js', 'js/courseicons.js', 'js/tutor.js', 'js/reference.js', 'js/audio.js', 'js/maths.js', 'js/sync.js', 'js/config.js', 'js/play.js', 'js/encyclopedia.js', 'js/onboard.js', 'js/careers.js', 'js/lab.js', 'js/sheet.js', 'js/py-worker.js', 'js/sql-worker.js', 'data/careers.json', 'css/play.css', 'css/site.css', 'data/placement.json', 'data/decks.json', 'data/index.json', 'manifest.webmanifest', 'icon-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
// the voice model and the recorded lesson audio live in their own cache, kept across releases (110 MB should download once, not every update)
const V = 'supernova-voice-1';
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C && !k.startsWith('supernova-voice')).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// pages are served cross-origin isolated (Chrome, Edge, Firefox), so the voice can use every processor core instead of one
const isolate = r => { if (!r || !r.ok || r.type === 'opaque') return r; const h = new Headers(r.headers); h.set('Cross-Origin-Opener-Policy', 'same-origin'); h.set('Cross-Origin-Embedder-Policy', 'credentialless');
  return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h }); };
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/legacy/')) return;
  if (u.pathname.includes('/vendor/') || u.pathname.includes('/audio/')) {   // the voice model and recorded lessons: fetched once, kept across releases
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(n => { if (n.ok && n.status === 200) { const c = n.clone(); caches.open(V).then(x => x.put(e.request, c)); } return n; })).then(isolate)); return; }
  if (u.pathname.includes('/img/')) {   // photos: fetched once, then from the cache
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(n => { const c = n.clone(); caches.open(C).then(x => x.put(e.request, c)); return n; }))); return; }
  if (e.request.mode === 'navigate') { e.respondWith(fetch(e.request).then(n => { const c = n.clone(); caches.open(C).then(x => x.put(e.request, c)); return isolate(n); }).catch(() => caches.match(e.request).then(r => isolate(r)).then(r => r || caches.match('index.html').then(isolate)))); return; }
  // scripts and workers carry the same headers, or an isolated page may not start them (the voice runs in a worker)
  const iso = /^(script|worker|sharedworker)$/.test(e.request.destination) ? isolate : r => r;
  e.respondWith(fetch(e.request).then(n => { const c = n.clone(); caches.open(C).then(x => x.put(e.request, c)); return iso(n); }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html')).then(iso)));
});
