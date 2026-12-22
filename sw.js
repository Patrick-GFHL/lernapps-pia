// Offline-Cache für Pias Tierhof.
// Jede Seite wird unter IHRER EIGENEN Adresse zwischengespeichert (kein Umleiten aller Seiten auf index.html),
// damit sich die einzelnen Lern-Apps nicht gegenseitig überschreiben.
// Strategie: erst Netz (aktuelle Version), bei fehlendem Netz der gespeicherte Stand.
const CACHE = 'piahof-v14';
const FILES = [
  './', './index.html', './manifest.webmanifest',
  './icon-180.png', './icon-192.png', './icon-512.png', './shared/sync.js', './shared/sync-ui.js', './shared/profil.js', './eltern.html',
  './technik/', './technik/index.html', './religion/', './religion/index.html', './geschichte/', './geschichte/index.html', './museum/', './museum/index.html', './bnt/', './bnt/index.html', './musik/', './musik/index.html',
  './bruch/', './bruch/index.html', './bruch/aufgaben.js', './vokabeln/', './vokabeln/index.html', './vokabeln/woerter.js'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(req, { cache: 'no-cache' });  // immer beim Server nachfragen (sonst bis zu 10 Min. alte Version)
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    } catch (err) {
      const cached = await cache.match(req, { ignoreSearch: true });
      return cached || new Response('Offline – bitte einmal mit Internet öffnen.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
  })());
});
