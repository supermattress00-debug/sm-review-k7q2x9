// Bump VERSION on every site change. Old caches are deleted on activate.
const VERSION = 'sm-v26';
const CACHE = 'sm-cache-' + VERSION;
const CORE = ['./', 'index.html', 'site.css', 'data.js', 'models.js', 'home.js', 'ext.js', 'cmp.js', 'wholesale.js', 'config.js', '2-logo.png', 'img/hero.jpg', 'img/photo-mattress.jpg', 'img/photo-fabric.jpg', 'img/photo-delivery.jpg', 'icon-192.png', 'manifest.webmanifest', 'app.html'];
const OFFLINE_HTML = '<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>سوبر ماتريس</title><body style="font-family:sans-serif;text-align:center;padding:48px 20px;color:#222"><h2>مفيش اتصال بالإنترنت</h2><p>افتح الموقع تاني لما النت يرجع.</p><p style="direction:ltr">01020983644</p></body></html>';

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(CORE.map(u => fetch(new Request(u, {cache: 'reload'})).then(r => r.ok && c.put(u, r)).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('sm-cache-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Network first: online users always get the newest files. Cache is only a fallback.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (url.pathname.endsWith('/sw.js')) return;
  e.respondWith(
    fetch(req, {cache: 'no-cache'}).then(res => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() =>
      caches.match(req, {ignoreSearch: false}).then(hit => hit ||
        (req.mode === 'navigate'
          ? caches.match('index.html').then(i => i || caches.match('./')).then(i => i || new Response(OFFLINE_HTML, {headers: {'Content-Type': 'text/html; charset=utf-8'}}))
          : Response.error()))
    )
  );
});
