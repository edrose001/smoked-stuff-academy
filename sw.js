// Offline support. Change CACHE whenever any file changes so installed phones pick up the update.
// Add every new page to SHELL so it works offline. See README.md.
const CACHE = "ssa-20261218240000";
const SHELL = ["./", "./index.html", "./cook-guides.html", "./prime-rib.html", "./brisket.html", "./pork-butt.html", "./pork-ribs.html", "./chicken.html", "./guides.css", "./manifest.webmanifest",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Google Fonts: use the saved copy first.
  if (url.hostname.endsWith("fonts.googleapis.com") || url.hostname.endsWith("fonts.gstatic.com")) {
    e.respondWith(caches.open(CACHE).then(c => c.match(req).then(hit => hit ||
      fetch(req).then(res => { c.put(req, res.clone()); return res; }))));
    return;
  }
  if (url.origin !== location.origin) return;
  // The app itself: get the newest copy when online, fall back to the saved copy offline.
  e.respondWith(fetch(req, { cache: "no-cache" }).then(res => {
    const copy = res.clone();
    caches.open(CACHE).then(c => c.put(req, copy));
    return res;
  }).catch(() => caches.match(req).then(hit => hit || caches.match("./index.html"))));
});
