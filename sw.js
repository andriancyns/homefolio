const CACHE = "homefolio-preview-v2";
const FILES = ["./", "./index.html", "./style.css", "./app.js", "./manifest.webmanifest", "./icon.svg", "./icon-192.png", "./icon-512.png", "./assets/living.jpg", "./assets/tv.jpg"].map(path => new URL(path, self.registration.scope).href);
self.addEventListener("install", event =>
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()))
);
self.addEventListener("activate", event =>
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith("homefolio-preview-") && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()))
);
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET" || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(fetch(event.request).then(response => {
    if (response.ok) {
      const copy = response.clone();
      event.waitUntil(caches.open(CACHE).then(cache => cache.put(event.request, copy)));
    }
    return response;
  }).catch(() => caches.match(event.request).then(response => response || (event.request.mode === "navigate" ? caches.match(FILES[0]) : Response.error()))));
});
