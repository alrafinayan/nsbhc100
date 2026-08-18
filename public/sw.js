const CACHE_NAME = "nsh-100-v1";
const STATIC_ASSETS = [
  "/",
  "/app",
  "/register",
  "/verify",
  "/memories",
  "/alumni",
  "/schedule",
  "/history",
  "/teachers",
  "/images/logo.png",
  "/images/campus.jpg",
  "/manifest.json",
];

// Install Event: Pre-cache core app shells & assets
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS).catch((err) => {
        console.warn("Some assets failed to precache during install:", err);
      });
    })
  );
  self.skipWaiting();
});

// Activate Event: Cleanup older caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch Event: Network-First for API/Realtime, Cache-First for static assets, Stale-While-Revalidate for pages
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);

  // Do not cache SSE stream, chrome-extensions or admin routes
  if (
    url.pathname.startsWith("/api/realtime/stream") ||
    url.pathname.startsWith("/api/admin") ||
    url.protocol.startsWith("chrome-extension")
  ) {
    return;
  }

  // Network first for other API requests to keep data fresh, with cached fallback
  if (url.pathname.startsWith("/api/")) {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, clone);
            });
          }
          return response;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // Stale-While-Revalidate for navigation and static pages
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      const fetchPromise = fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, clone);
            });
          }
          return networkResponse;
        })
        .catch(() => cachedResponse);

      return cachedResponse || fetchPromise;
    })
  );
});
