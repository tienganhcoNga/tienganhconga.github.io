/* Web App:
   - File có ?v=… (js, css, dữ liệu bài): mỗi lần sửa đổi số v nên lấy ngay trong bộ nhớ máy, không chờ mạng (nhanh).
   - Trang bài học và file khác: lấy bản mới trên mạng trước (bé không kẹt bản cũ); mạng chậm quá 4 giây
     hoặc mất mạng thì mở bản đã lưu lần trước, bản mới vẫn tải ngầm cho lần sau.
   - Font Google lấy từ bộ nhớ cho nhanh. */
const CACHE = 'conga-v1', FONTS = 'conga-fonts-v1', WAIT = 4000;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['/', '/index.html', '/manifest.webmanifest', '/assets/app/icon-192.png'])).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== FONTS).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

function save(req, r) {
  if (r && r.ok && r.status === 200) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
  return r;
}
function fromCache(req) {
  return caches.open(CACHE).then(c =>
    c.match(req).then(hit => hit || c.match(req, { ignoreSearch: true })).then(hit =>
      hit || (req.mode === 'navigate' ? c.match('/index.html', { ignoreSearch: true }) : undefined)));
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;          // ghi âm, phát tiếng: để máy tự lo
  const url = new URL(req.url);
  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.open(FONTS).then(c => c.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }))));
    return;
  }
  if (url.origin !== location.origin) return;

  /* file có số phiên bản: mở ngay bản trong bộ nhớ (đúng nguyên địa chỉ, kể cả ?v=), đồng thời tải ngầm bản mới
     cho lần sau (lỡ quên đổi ?v= thì lần mở kế tiếp vẫn có bản mới); chưa có thì chờ tải về */
  if (url.searchParams.has('v')) {
    const net = fetch(req).then(r => save(req, r));
    e.waitUntil(net.catch(() => {}));
    e.respondWith(caches.open(CACHE).then(c => c.match(req)).then(hit => hit || net));
    return;
  }

  /* còn lại: mạng trước, chờ tối đa WAIT ms rồi dùng bản đã lưu (nếu có) */
  const net = fetch(req).then(r => save(req, r));
  e.waitUntil(net.catch(() => {}));
  e.respondWith(new Promise(resolve => {
    let done = false;
    const give = r => { if (!done && r) { done = true; resolve(r); } };
    const t = setTimeout(() => fromCache(req).then(give), WAIT);
    net.then(r => { clearTimeout(t); give(r); })
       .catch(() => { clearTimeout(t); fromCache(req).then(hit => { give(hit); if (!done) { done = true; resolve(Response.error()); } }); });
  }));
});
