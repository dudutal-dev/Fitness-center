// עובד בלי רשת: המעטפת נשמרת בהתקנה, והקול והמוזיקה של כל הליכה נשמרים בפעם הראשונה שמכינים אותה.
const V = 'walk-0.1.0', MEDIA = 'walk-media-1';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'css/app.css', 'css/font.css', 'media/font/miriam-400.woff2', 'media/font/miriam-700.woff2', 'media/silence.mp3', ...['app', 'audio', 'data', 'gps', 'map', 'pace', 'pick', 'plan', 'session', 'store', 'version'].map((f) => `js/${f}.js`), ...['steps', 'senses', 'metta', 'gratitude', 'evening', 'coaching', 'wish', 'journey', 'forest', 'walk', 'easy_walk', 'intervals', 'finish', 'icon-180', 'icon-192', 'icon-512'].map((f) => `media/img/${f}.${f.startsWith('icon') ? 'png' : 'webp'}`)];
self.addEventListener('install', (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(CORE.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('walk-') && x !== V && x !== MEDIA).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (/\/media\/[vm]\//.test(u.pathname)) {
    if (e.request.headers.has('range')) return;   // דוגמאות שמנוגנות ישירות: הדפדפן מבקש טווחים, והרשת עונה
    return e.respondWith(caches.open(MEDIA).then(async (c) => { const hit = await c.match(u.pathname); if (hit) return hit; const r = await fetch(e.request); if (r.status === 200) c.put(u.pathname, r.clone()).catch(() => {}); return r; }));
  }
  // קוד: מהרשת כשיש, ומהמטמון כשאין או כשהשרת מחזיר שגיאה
  e.respondWith(caches.open(V).then(async (c) => { const old = () => c.match(e.request, { ignoreSearch: true }); try { const r = await fetch(e.request); if (r.ok) return r; return (await old()) || r; } catch (x) { const h = (await old()) || (e.request.mode === 'navigate' && (await c.match('index.html'))); if (h) return h; throw x; } }));
});
