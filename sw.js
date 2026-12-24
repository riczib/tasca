// Service worker: tiene l'app in cache per funzionare completamente offline.
// Quando aggiorni i file, cambia il numero di versione qui sotto.
const CACHE = 'tasca-v1.3.2';
// File indispensabili: se ne manca uno, l'aggiornamento non parte.
const CORE = ['./', './index.html', './manifest.webmanifest'];
// File utili ma non bloccanti: se mancano, l'app si aggiorna lo stesso.
const EXTRA = ['./icon-192.png', './icon-512.png', './apple-touch-icon.png', './titillium-400.woff2', './titillium-600.woff2', './titillium-700.woff2', './titillium-900.woff2'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    await c.addAll(CORE);
    await Promise.all(EXTRA.map(u => c.add(u).catch(() => {})));
  }).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(e.request, {ignoreSearch: true}).then(hit => hit || fetch(e.request).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
