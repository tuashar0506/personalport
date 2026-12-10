const CACHE_PREFIX = "tushar-portfolio-";
const CACHE_NAME = `${CACHE_PREFIX}v2`;
const APP_SHELL = ["/resume.html", "/manifest.webmanifest", "/favicon.svg"];

async function cachePortfolioShell(cache) {
  const page = await fetch("/");
  if (!page.ok) throw new Error("The portfolio page could not be cached.");
  await cache.put("/", page.clone());

  const html = await page.text();
  const entryAssets = [...html.matchAll(/(?:src|href)=["']([^"']+)["']/g)]
    .map((match) => match[1])
    .filter((path) => path.startsWith("/assets/") || path.startsWith("/certificates/"));
  await cache.addAll([...new Set([...APP_SHELL, ...entryAssets])]);

  const assetPattern = /["'`()](\/(?:assets|certificates)\/[^"'`()?#]+)/g;
  const nestedAssets = new Set();
  for (const path of entryAssets) {
    const response = await cache.match(path);
    if (!response) continue;
    const source = await response.text();
    for (const match of source.matchAll(assetPattern)) nestedAssets.add(match[1]);
  }
  if (nestedAssets.size) await cache.addAll([...nestedAssets]);
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cachePortfolioShell)
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys
        .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
        .map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(async () => (await caches.match(request)) || (await caches.match("/"))),
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      const fresh = fetch(request).then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      }).catch(() => cached || Response.error());
      return cached || fresh;
    }),
  );
});
