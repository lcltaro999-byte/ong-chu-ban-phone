/* Service Worker PWA cho "Ông Chủ bán Phone" — Network-First chuẩn cho HTML, không cache version.json */
const CACHE_NAME = 'zp-banphone-pwa-v2';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'CLEAR_CACHE_AND_UPDATE') {
    caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k)))).then(() => {
      self.skipWaiting();
    });
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Luôn đọc version.json trực tiếp từ mạng, tuyệt đối không lưu cache
  if (url.pathname.endsWith('version.json')) {
    event.respondWith(fetch(req.url, { cache: 'no-store', credentials: 'same-origin' }));
    return;
  }

  const isHtmlNav =
    req.mode === 'navigate' ||
    url.pathname.endsWith('/') ||
    url.pathname.endsWith('index.html');

  if (isHtmlNav) {
    // Truyền chuỗi req.url thay vì đối tượng Request mode='navigate' để tránh lỗi TypeError trên Chromium
    const cleanCacheKey = self.location.origin + url.pathname;
    event.respondWith(
      fetch(req.url, { cache: 'no-store', credentials: 'same-origin' })
        .then((res) => {
          if (res && res.ok) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(cleanCacheKey, clone)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(cleanCacheKey).then((m) => m || caches.match(req)))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
          }
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
