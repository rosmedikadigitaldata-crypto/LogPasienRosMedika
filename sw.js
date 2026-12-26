const CACHE_NAME = 'app-https-shell-v1';
const APP_SHELL = [
  './',
  './index.html'
  // Tambahkan file lokal lain yang PASTI ada di repo jika perlu, misal: './logo.png'
  // Jangan masukkan URL CDN luar di sini agar instalasi tidak gagal saat sinyal lemah.
];
const NETWORK_TIMEOUT_MS = 4000;

// 1. Install: simpan kerangka aplikasi ke cache HTTPS lokal
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

// 2. Activate: hapus cache versi lama agar pembaruan langsung bersih
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

// Helper: batasi waktu tunggu jaringan agar tidak menggantung di sinyal lemah
function fetchWithTimeout(request, timeoutMs) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error('Network timeout'));
    }, timeoutMs);

    fetch(request)
      .then((response) => {
        clearTimeout(timer);
        resolve(response);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
}

// 3. Strategi fetch: aman dari error offline & tidak mengganggu API luar
self.addEventListener('fetch', (event) => {
  const req = event.request;

  // Lewati request non-GET (POST/PUT/DELETE) dan domain luar (seperti API / Apps Script)
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Navigasi halaman (buka ulang / refresh / scan QR dengan query string)
  if (req.mode === 'navigate') {
    const scopePath = new URL(self.registration.scope).pathname;
    const isMainPage =
      url.pathname === scopePath || url.pathname.endsWith('/index.html');

    event.respondWith(
      fetchWithTimeout(req, NETWORK_TIMEOUT_MS)
        .then((response) => {
          // Hanya cache respons valid dari domain sendiri (mencegah captive portal Wi-Fi masuk cache)
          if (response && response.ok && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(isMainPage ? './index.html' : req, copy);
            });
          }
          return response;
        })
        .catch(() =>
          caches.match(req, { ignoreSearch: true })
            .then((cached) => cached || caches.match('./index.html'))
            .then((fallback) =>
              fallback ||
              new Response('Offline - halaman belum tersimpan di cache.', {
                status: 503,
                headers: { 'Content-Type': 'text/plain; charset=utf-8' }
              })
            )
        )
    );
    return;
  }

  // Aset statis lokal (JS, CSS, gambar, SVG): pakai cache dulu, perbarui di latar belakang
  event.respondWith(
    caches.match(req).then((cached) => {
      const networkUpdate = fetchWithTimeout(req, NETWORK_TIMEOUT_MS)
        .then((response) => {
          if (response && response.ok && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(req, copy);
            });
          }
          return response;
        })
        .catch(() =>
          cached || new Response('Offline', { status: 503, statusText: 'Offline' })
        );

      return cached || networkUpdate;
    })
  );
});
