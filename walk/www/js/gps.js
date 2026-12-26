// מרחק, מהירות ומסלול. באפליקציה המותקנת המיקום מגיע מתוסף שעובד גם כשהמסך נעול; בדפדפן מ-navigator.geolocation (באייפון נעצר בנעילה).
// הסינון (מסנן קלמן פשוט, והבחנה בין הליכה לרעד בעמידה) הגיע מ-MOVA, שם הוא נבדק בסימולציות ובשטח.
export const isNative = () => !!window.Capacitor?.isNativePlatform?.();
let plugin = null;
async function nativePlugin() {
  if (plugin) return plugin;
  if (!window.capacitorExports) await new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'vendor/capacitor.js'; s.onload = res; s.onerror = rej; document.head.append(s); });
  return (plugin = window.capacitorExports.registerPlugin('BackgroundGeolocation'));
}
export const gpsSupported = () => isNative() || (typeof navigator !== 'undefined' && 'geolocation' in navigator);

export function gpsTracker(seed = {}) {
  let watch = null, dead = false, dist = seed.dist || 0, paused = false;
  let lastFix = 0, accuracy = null, error = null, fixes = 0;
  const path = [...(seed.path || [])];
  let here = null, o = null, fx = 0, fy = 0, v = 0, ft = 0, ref = null, far = 0, spd = null, spdAt = 0;
  const hist = [], pend = [], WALK_Q = 2.2;
  const toLL = (x, y) => [o.lat + y / 110540, o.lon + x / (111320 * Math.cos((o.lat * Math.PI) / 180))];

  function onPos(p) {
    const { latitude: lat, longitude: lon, accuracy: acc, speed } = p.coords, now = Date.now();
    accuracy = Math.round(acc); lastFix = now; fixes++; error = null;
    if (typeof speed === 'number' && speed >= 0) { spd = spd == null ? speed : spd * 0.65 + speed * 0.35; spdAt = now; }
    if (!(acc <= 120)) { if (!o) here = [lat, lon]; return; }
    let t = p.timestamp; if (!(t > ft)) t = Math.max(now, ft + 1);
    if (!o) { o = { lat, lon }; fx = fy = 0; v = acc * acc; ft = t; here = [lat, lon]; if (!paused) { ref = { x: 0, y: 0, t }; path.push(here); } return; }
    const mx = (lon - o.lon) * 111320 * Math.cos((o.lat * Math.PI) / 180), my = (lat - o.lat) * 110540;
    const dt = Math.min(600, (t - ft) / 1000), off = Math.hypot(mx - fx, my - fy);
    if (off > Math.max(60, acc * 3) + dt * 9) { if (++far < 5) return; v = 1e6; hist.length = pend.length = 0; } else far = 0;
    v += dt * WALK_Q * WALK_Q * (spd != null && now - spdAt < 5000 ? Math.max(0.3, Math.min(4, (spd / WALK_Q) ** 2 + 0.2)) : 1);
    const k = v / (v + acc * acc); fx += k * (mx - fx); fy += k * (my - fy); v *= 1 - k; ft = t; here = toLL(fx, fy);
    const sd = Math.sqrt(v), C = Math.max(8, Math.min(3 * Math.max(sd, hist[0]?.s || 0), 40)), win = Math.max(15, Math.min(C / 0.5, 60)) * 1000;
    hist.push({ t, x: fx, y: fy, s: sd }); while (hist.length > 1 && hist[1].t <= t - win) hist.shift();
    if (paused) return;
    if (!ref) { ref = { x: fx, y: fy, t }; path.push(here); return; }
    const d = Math.hypot(fx - ref.x, fy - ref.y), secs = (t - ref.t) / 1000, still = spd != null && now - spdAt < 5000 && spd < 0.25;
    if (d < Math.max(3, Math.min(Math.sqrt(v) * 1.6, 25)) || still) return;
    if (d / Math.max(secs, 1) < 9) pend.push({ t, d, here });
    ref = { x: fx, y: fy, t };
    const moving = (spd != null && now - spdAt < 5000) || Math.hypot(fx - hist[0].x, fy - hist[0].y) > C;
    while (pend.length && t - pend[0].t > win + 5000) pend.shift();
    if (moving) { for (const q of pend) { dist += q.d; path.push(q.here); } pend.length = 0; }
  }
  const onErr = (e) => { if (e?.code === 1 || e?.code === 'NOT_AUTHORIZED') error = 'denied'; };
  return {
    start() {
      if (!gpsSupported()) return false;
      if (isNative()) {
        nativePlugin().then((P) => P.addWatcher({ backgroundTitle: 'קול הדרך', backgroundMessage: 'ההליכה נמשכת, והמסלול נמדד', requestPermissions: true, stale: false, distanceFilter: 0 },
          (p, e) => { if (e) return onErr(e); if (p) onPos({ timestamp: p.time, coords: { latitude: p.latitude, longitude: p.longitude, accuracy: p.accuracy, speed: p.speed } }); }))
          .then((id) => { watch = id; if (dead) this.stop(); }).catch(onErr);
      } else watch = navigator.geolocation.watchPosition(onPos, onErr, { enableHighAccuracy: true, maximumAge: 0, timeout: 20000 });
      return true;
    },
    stop() { dead = true; if (watch == null) return; if (isNative()) plugin?.removeWatcher({ id: watch }).catch(() => {}); else navigator.geolocation.clearWatch(watch); watch = null; },
    pause(p) { paused = p; pend.length = 0; if (!p) ref = null; },
    get dist() { return dist; }, get path() { return path; }, get here() { return here; }, get error() { return error; }, get fixes() { return fixes; },
    get ok() { return Date.now() - lastFix < 10000 && accuracy <= 30; },
    get speed() { return spd != null && Date.now() - spdAt < 5000 ? spd : null; },   // מ׳ לשנייה, רק כשהמכשיר מודד בעצמו
  };
}
// המסלול לשמירה: עד max נקודות, מעוגלות לכמטר
export function thin(path, max = 150) {
  const step = Math.max(1, (path.length - 1) / (max - 1)), out = [];
  for (let i = 0; i < path.length - 1 && out.length < max - 1; i += step) out.push(path[Math.round(i)]);
  if (path.length) out.push(path.at(-1));
  return out.map(([a, b]) => [Math.round(a * 1e5) / 1e5, Math.round(b * 1e5) / 1e5]);
}
