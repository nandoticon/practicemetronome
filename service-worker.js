const CACHE_NAME = "practice-metronome-v23";
const APP_FILES = [
  "./",
  "./index.html",
  "./css/style.css",
  "./js/bundle.js",
  "./manifest.webmanifest",
  "./img/icon.svg",
  "./img/icon-192.png",
  "./img/icon-512.png",
  "./img/apple-touch-icon-v2.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys
        .filter((key) => key.startsWith("practice-metronome-") && key !== CACHE_NAME)
        .map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put("./index.html", copy));
          }
          return response;
        })
        .catch(async () => (await caches.match("./index.html")) || Response.error())
    );
    return;
  }

  const isCacheFirstFile = APP_FILES.includes(url.pathname.replace(self.location.pathname, "./")) ||
    APP_FILES.includes("./" + url.pathname.split("/").pop());

  const networkFirst = async () => {
    try {
      const response = await fetch(request);
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
      }
      return response;
    } catch {
      return (await caches.match(request)) || Response.error();
    }
  };

  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (isCacheFirstFile && cached) {
      // Serve the cached copy at once, but refresh it for next time.
      fetch(request).then((response) => {
        if (response.ok) caches.open(CACHE_NAME).then((cache) => cache.put(request, response.clone()));
      }).catch(() => {});
      return cached;
    }
    return networkFirst();
  })());
});
