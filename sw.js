const CACHE_VERSION = "20260722-2";
const STATIC_CACHE = `rqinn-static-${CACHE_VERSION}`;
const RUNTIME_CACHE = `rqinn-runtime-${CACHE_VERSION}`;
const VERSIONED_ASSET_PATTERN = /[?&]v=/;
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./index.html?v=20260722-2",
  "./style.css?v=20260722-2",
  "./app.js?v=20260722-2",
  "./manifest.webmanifest?v=20260722-2",
  "./RQinn_Log_color.png?v=20260722-2",
  "./RQinn_Log_mono.png?v=20260722-2",
  "./google32adbeb6748f4a9b.html"
];

function shouldRefreshFromNetwork(request, url) {
  if (request.mode === "navigate") {
    return true;
  }

  if (request.destination === "script" || request.destination === "style" || request.destination === "manifest") {
    return true;
  }

  if (request.destination === "image" && VERSIONED_ASSET_PATTERN.test(url.search)) {
    return true;
  }

  return VERSIONED_ASSET_PATTERN.test(url.search);
}

async function updateRuntimeCache(request, response) {
  if (!response || !response.ok) {
    return response;
  }

  const cache = await caches.open(RUNTIME_CACHE);
  await cache.put(request, response.clone());
  return response;
}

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
        .then((response) => updateRuntimeCache("./index.html", response))
        .catch(async () => {
          const cached = await caches.match("./index.html");
          return cached || caches.match("./index.html?v=20260722-2");
        })
    );
    return;
  }

  if (url.origin !== self.location.origin) {
    return;
  }

  if (shouldRefreshFromNetwork(request, url)) {
    event.respondWith(
      fetch(request, { cache: "reload" })
        .then((response) => updateRuntimeCache(request, response))
        .catch(async () => {
          const cached = await caches.match(request);
          if (cached) {
            return cached;
          }
          throw new Error(`Network request failed for ${request.url}`);
        })
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) {
        return cached;
      }

      return fetch(request, { cache: "reload" }).then((response) => updateRuntimeCache(request, response));
    })
  );
});
