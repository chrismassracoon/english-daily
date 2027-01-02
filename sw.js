/* Робота без інтернету. Свіжа версія береться з мережі, збережена — коли мережі немає. */
const C = 'english-v9', A = 'english-audio';
const FILES = ['./', 'index.html', 'css/style.css', 'fonts/commissioner-cyrillic.woff2', 'fonts/commissioner-latin.woff2', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png', ...['audio', 'words', 'grammar', 'test', 'test2', 'texts', 'dialogs', 'glossary', 'basic', 'puzzles', 'cloud'].map(x => `data/${x}.js`), ...['fix', 'core', 'lesson', 'level', 'talk', 'call', 'games', 'extra', 'cabinet', 'sync', 'app', 'old'].map(x => `js/${x}.js`)];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('english-') && x !== C && x !== A).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (/\/audio\/[\w-]+\.js$/.test(u.pathname)) { // записи голосу не змінюються: раз завантажили — беремо збережене
    e.respondWith(caches.open(A).then(c => c.match(e.request).then(r => r || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }))));
    return;
  }
  e.respondWith(fetch(e.request, {cache: 'no-cache'}).then(r => { if (r.ok) { const x = r.clone(); caches.open(C).then(c => c.put(e.request, x)); } return r; }).catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match('index.html'))));
});
