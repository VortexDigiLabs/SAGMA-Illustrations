/* SAGMA Illustration Library service worker
 *
 * 1. Caches the app shell (HTML, JS, CSS, logo, icons, manifest) so the app installs and opens instantly.
 * 2. NEVER downloads videos in the background. Videos are only cached when the student taps "Save Offline",
 *    which writes to the `sagma-offline-videos` cache from the page itself.
 * 3. Saved videos / posters are served from that cache when requested (cross-origin Cloudinary URLs).
 */
const SHELL_CACHE = 'sagma-shell-v13';
const OFFLINE_CACHE = 'sagma-offline-videos';

const SHELL_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/assets/sagma-icon.svg',
  '/assets/sagma-icon.png',
  '/assets/sagma-mark.png',
  '/assets/sagma-logo.png',
  '/icons/icon-180.png',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/favicon-32.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) =>
        // Cache each asset individually so one missing file (e.g. a logo not yet added) never breaks install.
        Promise.all(SHELL_ASSETS.map((url) => cache.add(url).catch(() => undefined)))
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k !== SHELL_CACHE && k !== OFFLINE_CACHE)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Cross-origin (Cloudinary): only answer from the on-demand offline cache, otherwise go to the network.
  if (url.origin !== self.location.origin) {
    if (req.headers.has('range')) return; // let the browser handle range requests natively
    event.respondWith(
      caches.open(OFFLINE_CACHE).then((cache) =>
        cache.match(req.url, { ignoreVary: true }).then((hit) => hit || fetch(req))
      )
    );
    return;
  }

  // Page navigations: network first, fall back to the cached shell.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(SHELL_CACHE).then((c) => c.put('/', copy));
          return res;
        })
        .catch(() => caches.match('/').then((r) => r || caches.match('/index.html')))
    );
    return;
  }

  // Same-origin assets: stale-while-revalidate.
  event.respondWith(
    caches.open(SHELL_CACHE).then((cache) =>
      cache.match(req).then((cached) => {
        const network = fetch(req)
          .then((res) => {
            if (res && res.ok) cache.put(req, res.clone());
            return res;
          })
          .catch(() => cached);
        return cached || network;
      })
    )
  );
});
