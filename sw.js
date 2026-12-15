/* Web App: luôn lấy bản mới trên mạng trước (bé không bao giờ kẹt bản cũ);
   mất mạng thì dùng bản đã mở lần trước. Font Google lấy từ bộ nhớ cho nhanh. */
const CACHE = 'conga-v1', FONTS = 'conga-fonts-v1';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['/', '/index.html', '/manifest.webmanifest', '/assets/app/icon-192.png'])).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== FONTS).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;          // ghi âm, phát tiếng: để máy tự lo
  const url = new URL(req.url);
  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.open(FONTS).then(c => c.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }))));
    return;
  }
  if (url.origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(r => {
      if (r.ok && r.status === 200) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return r;
    }).catch(() => caches.open(CACHE).then(c =>
      c.match(req).then(hit => hit || c.match(req, { ignoreSearch: true })).then(hit =>
        hit || (req.mode === 'navigate' ? c.match('/index.html', { ignoreSearch: true }) : Response.error()))))
  );
});
