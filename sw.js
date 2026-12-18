const CACHE_PREFIX = "suy-static-";
const CACHE_NAME = `${CACHE_PREFIX}v14`;
const CORE_APP_SHELL = [
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./league-simulation.js",
  "./cup-competition.js",
  "./investment-simulation.js",
  "./career-data.js",
  "./match-data.js",
  "./manifest.webmanifest"
];
const OPTIONAL_APP_SHELL = [
  "./assets/game-logo.jpg",
  "./assets/game-logo.png",
  "./assets/apple-touch-icon.png",
  "./assets/app-icon-192.png",
  "./assets/app-icon-512.png",
  "./assets/app-icon-512-maskable.svg",
  "./assets/items/accessory.svg",
  "./assets/items/bicycle.svg",
  "./assets/items/car.svg",
  "./assets/items/entertainment.svg",
  "./assets/items/football-boot.svg",
  "./assets/items/grooming.svg",
  "./assets/items/hamburger-cola.svg",
  "./assets/items/home.svg",
  "./assets/items/motorcycle.svg",
  "./assets/items/nutrition.svg",
  "./assets/items/protein-shake.svg",
  "./assets/items/recovery.svg",
  "./assets/items/rice-beans.svg",
  "./assets/items/simit-tea.svg",
  "./assets/items/supplements.svg",
  "./assets/items/tracksuit.svg"
];
function fetchWithTimeout(request) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 2500);
  return fetch(request, { signal: controller.signal }).finally(() => clearTimeout(timeout));
}

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(async cache => {
        await cache.addAll(CORE_APP_SHELL);
        await Promise.all(OPTIONAL_APP_SHELL.map(resource =>
          cache.add(resource).catch(error => {
            console.error(`İsteğe bağlı dosya önbelleğe alınamadı: ${resource}`, error);
          })
        ));
      })
  );
});

self.addEventListener("message", event => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys
        .filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
        .map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetchWithTimeout(request)
        .then(async response => {
          if (!response.ok) return (await caches.match("./index.html")) || response;
          try {
            const cache = await caches.open(CACHE_NAME);
            await cache.put("./index.html", response.clone());
          } catch (error) {
            console.error("Sayfa çevrimdışı önbelleğe alınamadı:", error);
          }
          return response;
        })
        .catch(async () => (await caches.match("./index.html")) || Response.error())
    );
    return;
  }

  event.respondWith(
    fetchWithTimeout(request)
      .then(async response => {
        if (!response.ok) return (await caches.match(request)) || response;
        if (response.type !== "basic") return response;
        try {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(request, response.clone());
        } catch (error) {
          console.error("Dosya çevrimdışı önbelleğe alınamadı:", error);
        }
        return response;
      })
      .catch(async () => (await caches.match(request)) || Response.error())
  );
});
