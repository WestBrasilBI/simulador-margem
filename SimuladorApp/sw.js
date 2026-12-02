const CACHE = 'simulador-mg-202612021755';
const STATIC = ['./', './index.html', './manifest.json', './data/oportunidades.js', './config.js', './auth.js', './vendor/msal-browser.min.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(STATIC)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  // Login MSAL: NUNCA interceptar cross-origin (login.microsoftonline.com) nem requisições não-GET
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // data.js: sempre da rede real, ignorando cache HTTP do navegador
  if (e.request.url.includes('data/data.js')) {
    e.respondWith(
      fetch(e.request, { cache: 'no-store' }).catch(() => caches.match(e.request))
    );
    return;
  }
  // demais assets: network-first ignorando cache HTTP, fallback para SW cache
  e.respondWith(
    fetch(e.request, { cache: 'no-store' })
      .then(res => {
        const clone = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, clone));
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
