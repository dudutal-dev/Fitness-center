// הקול והמוזיקה. שניהם נגני <audio> רגילים ולא Web Audio, כי מנוע Web Audio נעצר באייפון כשהמסך נעול.
// באייפון אי אפשר לשנות volume מתוך הדף, ולכן המוזיקה מוקלטת מראש חלשה מהקול (tools/build_media.py); במקום שאפשר, היא גם יורדת כשמדברים.
const SILENCE = 'media/silence.mp3';
const mk = () => { const a = new Audio(); a.preload = 'auto'; a.setAttribute('playsinline', ''); return a; };
const V = mk(), KEEP = mk(), M = [mk(), mk()]; KEEP.loop = true;
export const canFade = (() => { try { const a = new Audio(); a.volume = 0.5; return a.volume === 0.5; } catch { return false; } })();

const blobs = new Map();   // url → blob: כל הקבצים של ההליכה בזיכרון לפני היציאה, כדי שלא תהיה תלות ברשת בדרך
async function grab(url) {
  if (blobs.has(url)) return;
  for (let k = 0; ; k++) { try { const r = await fetch(url); if (!r.ok) throw new Error(r.status); blobs.set(url, URL.createObjectURL(await r.blob())); return; } catch (e) { if (k >= 2) throw e; await new Promise((r) => setTimeout(r, 500 * (k + 1))); } }
}
export async function prepare(urls, onProgress) {
  const list = [...new Set(urls)]; for (const [u, b] of blobs) if (!list.includes(u)) { URL.revokeObjectURL(b); blobs.delete(u); }
  let done = 0, i = 0; const work = async () => { while (i < list.length) { await grab(list[i++]); onProgress?.(++done / list.length); } };
  await Promise.all([work(), work(), work(), work()]);
}
// חייב לרוץ בתוך נגיעה: פותח את כל הנגנים, כדי שהטלפון ירשה להם לנגן אחר כך לבד
export function unlock() { KEEP.src = SILENCE; KEEP.play().catch(() => {}); for (const a of [V, ...M]) { a.src = SILENCE; a.play().then(() => { if (a.src.endsWith(SILENCE)) a.pause(); }).catch(() => {}); } }
export function release() { for (const a of [V, KEEP, ...M]) { a.onended = a.onerror = null; a.pause(); a.removeAttribute('src'); a.load(); } speaking = false; clearInterval(fadeT); }
export const onBeat = (fn) => { KEEP.ontimeupdate = fn; };   // פעימה שממשיכה גם כשהדפדפן מאט טיימרים ברקע

// ── הקול
let speaking = false, vTimer = 0, vEnd = null;
export const isSpeaking = () => speaking;
export function speak(url, dur, onEnd) {
  hush(); speaking = true; duck();
  const fin = () => { if (vEnd !== fin) return; vEnd = null; clearTimeout(vTimer); speaking = false; duck(); onEnd?.(); }; vEnd = fin;
  V.src = blobs.get(url) || url; V.onended = fin; V.onerror = fin; V.play().catch(() => {}); vTimer = setTimeout(fin, (dur + 2.5) * 1000);   // רשת ביטחון: נגן שנתקע לא עוצר את ההליכה
}
export function hush() { vEnd = null; clearTimeout(vTimer); V.onended = V.onerror = null; V.pause(); speaking = false; }

// ── המוזיקה: שני נגנים לסירוגין. הכניסה והיציאה הרכות נמצאות בקובץ עצמו, ולכן המעבר חלק גם בלי שליטה בעוצמה
let cur = 0, pool = [], idx = 0, on = false, level = 1, fadeT = 0, tail = 6;
const target = () => (speaking ? 0.5 : 1);
function duck() { if (!canFade) return; clearInterval(fadeT); const step = speaking ? 0.08 : 0.02; fadeT = setInterval(() => { const t = target(); level += Math.sign(t - level) * Math.min(step, Math.abs(t - level)); M.forEach((m) => { if (!m._out) m.volume = level; }); if (level === t) clearInterval(fadeT); }, 50); }
function next(cut = false) {
  if (!on || !pool.length) return;
  const old = M[cur], f = pool[idx++ % pool.length]; cur = 1 - cur; const a = M[cur];
  clearInterval(a._out); a._out = 0; a.src = blobs.get(f.url) || f.url; a.currentTime = 0; if (canFade) a.volume = level; a._next = false; a.play().catch(() => {});
  if (cut && !old.paused) { let v = old.volume; if (canFade) old._out = setInterval(() => { v -= 0.03; if (v <= 0) { clearInterval(old._out); old._out = 0; old.pause(); } else old.volume = v; }, 80); else setTimeout(() => old.pause(), 1500); }
}
for (const a of M) { a.ontimeupdate = () => { if (on && a === M[cur] && !a._next && a.duration && a.duration - a.currentTime < tail) { a._next = true; next(); } }; a.onended = () => { if (on && a === M[cur] && !a._next) { a._next = true; next(); } }; }
export function playMusic(files, soft) { if (!files?.length) return stopMusic(); const same = on && pool.length === files.length && pool.every((p, i) => p.url === files[i].url); if (same) return; pool = files; idx = 0; tail = soft ? 5 : 1.6; const cut = on; on = true; next(cut); }
export function stopMusic() { on = false; pool = []; M.forEach((m) => { clearInterval(m._out); m._out = 0; m.pause(); }); }
export function pauseAll() { M.forEach((m) => { m._was = !m.paused; m.pause(); }); if (speaking) V.pause(); clearTimeout(vTimer); }
export function resumeAll(voice = true) { KEEP.play().catch(() => {}); if (on) { const a = M[cur]; a.play().catch(() => {}); } if (voice && speaking) { V.play().catch(() => {}); const f = vEnd; vTimer = setTimeout(() => f?.(), Math.max(1, (V.duration || 8) - V.currentTime + 2.5) * 1000); } }
export const musicAlive = () => { if (on && M[cur].paused && M[cur].src) M[cur].play().catch(() => {}); if (KEEP.paused && KEEP.src) KEEP.play().catch(() => {}); };
export const debug = () => ({ on, cur, file: [...blobs].find(([, b]) => b === M[cur].src)?.[0], paused: M.map((m) => m.paused), t: M[cur].currentTime, level, speaking, voice: [...blobs].find(([, b]) => b === V.src)?.[0] });

// דוגמה קצרה במסך ההכנה
let S = null; export function sample(url, onEnd) { stopSample(); S = new Audio(url); S.onended = S.onerror = () => { S = null; onEnd?.(); }; S.play().catch(() => { S = null; onEnd?.(); }); }
export function stopSample() { if (S) { S.pause(); S = null; } }

// מסך נעול: שם השלב והשהיה בלבד. בלי נוסח של שאלה אישית, כי אחרים רואים את המסך
export function lockScreen({ title, artist, art, onPause, onPlay, onRepeat }) {
  try { const ms = navigator.mediaSession; if (!ms) return; ms.metadata = new MediaMetadata({ title, artist, artwork: [{ src: new URL(art, location.href).href, sizes: '512x512' }] });
    for (const [k, f] of [['play', onPlay], ['pause', onPause], ['previoustrack', onRepeat], ['nexttrack', null], ['seekto', null], ['seekforward', null], ['seekbackward', null]]) try { ms.setActionHandler(k, f || null); } catch { /* */ } } catch { /* */ }
}
export function lockState(paused, pos, total) { try { navigator.mediaSession.playbackState = paused ? 'paused' : 'playing'; navigator.mediaSession.setPositionState?.({ duration: total, position: Math.min(pos, total), playbackRate: 1 }); } catch { /* */ } }
export function lockClear() { try { const ms = navigator.mediaSession; ms.metadata = null; ms.playbackState = 'none'; for (const k of ['play', 'pause', 'previoustrack']) ms.setActionHandler(k, null); } catch { /* */ } }
