/* Offline cache. Bump VERSION after changing any file, so phones pick up the update. */
const VERSION = "da-companion-10";
const SHELL = ["./", "index.html", "catalog.js", "vendor/zxing.min.js", "manifest.webmanifest", "app-icon.svg", "app-icon-192.png", "app-icon-512.png", "app-icon-180.png", "icons/case-study.svg", "icons/opinion.svg", "icons/practitioner.svg", "icons/research.svg", "icons/story.svg", "figures/archipelago.svg", "figures/arsenal.svg", "figures/book-voyage-v05.svg", "figures/dp-dial-en.svg", "figures/fair-cubes.svg", "figures/fortresses-to-archipelago.svg", "figures/kk-four-quadrants.svg", "figures/kk-matrix-swaps.svg", "figures/north-star-v04.svg", "figures/sv-dial.svg", "figures/tactical-two-as.svg", "figures/vortex.svg"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Network first for the page and the catalog (fresh content when online), cache first for the rest.
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const fresh = req.mode === "navigate" || url.pathname.endsWith("catalog.js");
  if (fresh) {
    e.respondWith(fetch(req, { cache: "no-cache" }).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return r; })
      .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match("index.html"))));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok || r.type === "opaque") { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
    return r;
  })));
});
