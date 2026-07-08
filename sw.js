const CACHE_VERSION = "20260708-1";
const STATIC_CACHE = `rqinn-static-${CACHE_VERSION}`;
const RUNTIME_CACHE = `rqinn-runtime-${CACHE_VERSION}`;
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./index.html?v=20260708-1",
  "./style.css?v=20260708-1",
  "./app.js?v=20260708-1",
  "./manifest.webmanifest?v=20260708-1",
  "./RQinn_Log_color.png?v=20260708-1",
  "./RQinn_Log_mono.png?v=20260708-1",
  "./google32adbeb6748f4a9b.html"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => cache.addAll(PRECACHE_URLS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== STATIC_CACHE && key !== RUNTIME_CACHE)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") {
    return;
  }

  const url = new URL(request.url);

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request, { cache: "no-store" })
        .then((response) => {
          const cloned = response.clone();
          caches.open(RUNTIME_CACHE).then((cache) => cache.put("./index.html", cloned));
          return response;
        })
        .catch(async () => {
          const cached = await caches.match("./index.html");
          return cached || caches.match("./index.html?v=20260708-1");
        })
    );
    return;
  }

  if (url.origin !== self.location.origin) {
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) {
        return cached;
      }

      return fetch(request, { cache: "reload" }).then((response) => {
        const cloned = response.clone();
        caches.open(RUNTIME_CACHE).then((cache) => cache.put(request, cloned));
        return response;
      });
    })
  );
});
