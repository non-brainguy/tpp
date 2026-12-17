// Minimal service worker: caches the app shell so it opens instantly and can be installed.
// Market data is always fetched live from Binance (never cached).
const CACHE = "tpp-v15";
const SHELL = ["./", "index.html", "manifest.json", "icon.svg",
  "https://unpkg.com/lightweight-charts@4.2.0/dist/lightweight-charts.standalone.production.js"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (url.hostname.includes("binance")) return;           // live data: network only
  if (url.pathname.endsWith("news.json")) return;         // news decisions: always fresh, never cached
  e.respondWith(
    fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request))
  );
});
