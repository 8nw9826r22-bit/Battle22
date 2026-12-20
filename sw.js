// Service worker: caches ONLY the static app shell, under a versioned cache name. Old caches are deleted on update.
// No game data, armies, results or replays are ever cached or stored.
const VERSION = 'bdfw-shell-v1.0.0';
const SHELL = [
  './', './index.html', './style.css', './manifest.json',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png',
  './js/main.js', './js/balance.js', './js/rng.js', './js/settings.js', './js/nozoom.js', './js/input.js',
  './js/terrain.js', './js/pathing.js', './js/spatial.js', './js/units.js', './js/stats.js', './js/stances.js',
  './js/combat.js', './js/ai.js', './js/formations.js', './js/sim.js', './js/sprites.js', './js/render.js',
  './js/audio.js', './js/build.js', './js/ui.js', './js/docks.js', './js/scenarios.js', './js/inputlab.js',
  './js/balance-page.js', './js/balance-runner.js',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // cache-first for the shell; network fallback (not written to cache, so nothing else is stored)
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req)));
});
