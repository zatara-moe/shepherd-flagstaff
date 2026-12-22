// Shepherd Flagstaff offline support.
// Saves the emergency page, the offline page and the home page on first
// visit, then keeps a copy of every page someone opens. With no signal,
// saved pages still load and anything else shows the offline page, which
// has tap-to-call 911, 988 and 211.
const CACHE = "sf-v4-1";
const CORE = ["/", "/emergency/", "/es/", "/es/emergency/", "/offline/", "/safety/flood/", "/warm-tonight/", "/free-meals/", "/manifest.webmanifest", "/favicon.svg"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  // Pages: network first so listings are always fresh, saved copy if offline.
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
        return res;
      }).catch(() => caches.match(req).then((r) => r || caches.match("/offline/")))
    );
    return;
  }
  // Files (CSS, icons): saved copy first, then network.
  e.respondWith(caches.match(req).then((r) => r || fetch(req).then((res) => {
    const copy = res.clone();
    caches.open(CACHE).then((c) => c.put(req, copy));
    return res;
  })));
});
