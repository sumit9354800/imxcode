/*
 * IMX service worker.
 * - Built files, fonts and icons: cache first (their names change when they do)
 * - Pictures: cached copy now, fresh copy for next time
 * - Pages: network first, then the last copy seen, then /offline
 * The admin, API routes and other sites are never touched.
 *
 * On localhost it removes itself: `npm run dev` reuses file names, so a saved
 * copy would show old code after every change.
 */
const VERSION = "v2";
const LOCAL = ["localhost", "127.0.0.1", "[::1]"].includes(self.location.hostname);
const STATIC = `imx-static-${VERSION}`;
const PICTURES = `imx-pictures-${VERSION}`;
const PAGES = `imx-pages-${VERSION}`;

self.addEventListener("install", (event) => {
  if (LOCAL) return event.waitUntil(self.skipWaiting());
  event.waitUntil(
    caches
      .open(PAGES)
      .then((cache) => cache.add(new Request("/offline", { cache: "reload" })))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key.startsWith("imx-") && (LOCAL || !key.endsWith(VERSION))).map((key) => caches.delete(key))),
      )
      .then(() => self.clients.claim())
      .then(() => LOCAL && self.registration.unregister()),
  );
});

async function trim(name, max) {
  const cache = await caches.open(name);
  const keys = await cache.keys();
  await Promise.all(keys.slice(0, Math.max(0, keys.length - max)).map((key) => cache.delete(key)));
}

async function cacheFirst(request) {
  const cache = await caches.open(STATIC);
  const hit = await cache.match(request);
  if (hit) return hit;
  const response = await fetch(request);
  if (response.ok) {
    await cache.put(request, response.clone());
    trim(STATIC, 200);
  }
  return response;
}

async function refreshInBackground(event) {
  const cache = await caches.open(PICTURES);
  const hit = await cache.match(event.request);
  const fresh = fetch(event.request).then(async (response) => {
    if (response.ok) {
      await cache.put(event.request, response.clone());
      trim(PICTURES, 120);
    }
    return response;
  });
  if (!hit) return fresh;
  event.waitUntil(fresh.catch(() => {}));
  return hit;
}

async function page(request) {
  const cache = await caches.open(PAGES);
  try {
    const response = await fetch(request);
    if (response.ok && !response.redirected) {
      await cache.put(request, response.clone());
      trim(PAGES, 40);
    }
    return response;
  } catch {
    return (
      (await cache.match(request, { ignoreSearch: true })) ||
      (await cache.match("/offline")) ||
      new Response("You are offline.", { status: 503, headers: { "Content-Type": "text/plain" } })
    );
  }
}

self.addEventListener("fetch", (event) => {
  if (LOCAL) return;
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (/^\/(admin|api|dev)(\/|$)/.test(url.pathname)) return;

  if (request.mode === "navigate") event.respondWith(page(request));
  else if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/icons/")) event.respondWith(cacheFirst(request));
  else if (request.destination === "image") event.respondWith(refreshInBackground(event));
});
