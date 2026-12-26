// הליכה חיה: שעון, תור דיבור אחד, מוזיקה, מיקום וקצב. לא נוגע במסך; מודיע לו דרך onChange.
import { SYS, CLIPS, MUSIC } from './data.js';
import * as A from './audio.js';
import { gpsTracker, thin } from './gps.js';
import { paceEngine } from './pace.js';
import { buildPlan } from './plan.js';
import { state, live } from './store.js';

export const clipUrl = (w, v, id) => `media/v/${w.role}/${v}/${id}.mp3`;
const track = (f) => ({ url: `media/m/${f.f}.mp3`, dur: f.d });
const SLEEP = 20;   // שניות: פער גדול מזה בין שתי פעימות אומר שהטלפון הרדים את הדף, והזמן הזה לא נספר

export function setup(walk, opts) {
  const plan = buildPlan(walk, opts, CLIPS), sys = SYS[walk.role], set = opts.set == null ? null : MUSIC[walk.music.profile][opts.set];
  const files = { base: (set?.base || []).map(track), hot: (set?.hot || []).map(track) };
  const urls = [...plan.events.map((e) => clipUrl(walk, opts.voice, e.id)), ...Object.values(sys).map((id) => clipUrl(walk, opts.voice, id)), ...(plan.km ? [clipUrl(walk, opts.voice, plan.km.id)] : []), ...files.base.map((f) => f.url), ...files.hot.map((f) => f.url)];
  return { plan, files, urls, sys };
}

export function startSession(walk, opts, kit, { from = null, onChange, onEnd }) {
  const { plan, files, sys } = kit, soft = !plan.work, clips = CLIPS[walk.role], rate = globalThis.__rate || 1;
  let el = from?.el || 0, last = Date.now(), paused = false, over = false, held = 0, stillFor = 0, idle = 0, slept = false, kmSaid = !!from?.km, music = opts.set != null, tag = null, lastEv = null, lastClip = null, cap = '', saved = 0, muted = false;
  let next = plan.events.findIndex((e) => e.t >= el - 1); if (next < 0) next = plan.events.length;
  const started = from?.started || Date.now(), gps = opts.gps ? gpsTracker(from || {}) : null, pace = paceEngine({ usual: state().usual }); let seg = null;
  gps?.start();

  const S = {
    walk, opts, plan, get el() { return el; }, get paused() { return paused; }, get held() { return !!held; }, get slept() { return slept; }, get music() { return music; }, get gps() { return gps; }, get cap() { return cap; }, get seg() { return seg; }, get word() { return pace.word; }, get speaking() { return A.isSpeaking(); },
    get speed() { return gps?.ok && gps.speed != null ? gps.speed * 3.6 : null; },
    get quiet() { const e = !muted && plan.events[next]; return e ? Math.max(0, e.t - el) : plan.total - el; },   // כמה עוד עד המשפט הבא
    pause(say = true) { if (paused || over) return; paused = true; gps?.pause(true); A.pauseAll(); if (say === 'soft') sysSay('pause'); lock(); onChange(); },
    resume() { if (!paused || over) return; paused = false; slept = false; last = Date.now(); gps?.pause(false); pace.reset(el); A.resumeAll(); lock(); onChange(); },
    again() { if (lastClip && !A.isSpeaking()) { if (paused) S.resume(); say(lastClip); } },
    toggleMusic() { music = !music; opts.set = music ? opts.set ?? 0 : opts.set; tag = null; if (!music) A.stopMusic(); else if (!paused) cue(); onChange(); },
    skip() { const g = plan.segments.find((s) => s.start > el + 1); if (!g) return; A.hush(); el = g.start; next = plan.events.findIndex((e) => e.t >= el - 6); if (next < 0) next = plan.events.length; if (paused) S.resume(); step(0); },
    sys: (k, done) => sysSay(k, done),
    finish(early = true) { if (over) return; over = true; clearInterval(timer); paused = false; const close = () => { stop(); onEnd(result(early)); }; if (!early) return close(); A.resumeAll(false); sysSay('end', () => sysSay('thanks', close)); },
    woke() { slept = false; },
    end() { paused = false; S.finish(true); },
    mute() { muted = true; cap = ''; },   // "ממשיכים בלי קול": ההליכה והמוזיקה נמשכות, והקול מוותר על שאר המשפטים
    kill() { over = true; clearInterval(timer); stop(); live.clear(); },
  };
  const say = (c, done) => { lastClip = c; A.speak(clipUrl(walk, opts.voice, c.id), (c.dur || 5) / 1, () => { onChange(); done?.(); }); onChange(); };
  const sysSay = (k, done) => { const id = sys[k], keep = lastClip; if (!id) return done?.(); say({ id, dur: clips[id][opts.voice] }, done); if (keep) lastClip = keep; };
  function cue() { if (!music) return; const c = plan.music.find((m) => el < m.end) || plan.music.at(-1); if (c.tag === tag) return; tag = c.tag; A.playMusic(files[c.tag].length ? files[c.tag] : files.base, soft); }
  function enter(g) {
    seg = g;
    const w = walk.id === 'brisk_walk' ? ['warm', 'fast', 'cool'][g.stage] : walk.id === 'intervals_33' ? (g.stage === 0 ? 'warm' : g.stage === 2 ? 'cool' : g.pace === 'fast' ? 'fast' : 'easy') : 'none';
    pace.enter({ work: w, per: walk.id === 'intervals_33', len: g.end - g.start, block: g.stage }, el); lock();
  }
  function lock() {
    A.lockScreen({ title: seg ? seg.label : walk.name, artist: `${walk.name} · קול הדרך`, art: 'media/img/icon-512.png', onPause: () => S.pause(false), onPlay: () => S.resume(), onRepeat: () => S.again() });
    A.lockState(paused, el, plan.total);
  }
  // "השעון מחכה": באימון, עמידה ליד כביש עוצרת את השעון. רק כשהמכשיר מודד מהירות בעצמו, כדי שלא לעצור בטעות
  function holding(dt) {
    if (!plan.work || !gps?.ok || gps.speed == null) { stillFor = 0; if (held) { held = 0; pace.reset(el); } return false; }
    stillFor = gps.speed < 0.4 ? stillFor + dt : 0;
    if (!held && stillFor > 8 && !A.isSpeaking()) { held = 1; onChange(); } else if (held && gps.speed > 0.6) { held = 0; pace.reset(el); onChange(); }
    return !!held;
  }
  function step(dt) {
    if (holding(dt)) return;
    el = Math.min(plan.total, el + dt);
    const g = plan.segments.find((s) => el < s.end) || plan.segments.at(-1);
    if (g !== seg) { const ns = !seg || g.stage !== seg.stage; enter(g); if (ns) cap = ''; cue(); onChange(); }
    const busy = A.isSpeaking(), e = plan.events[next]; idle = busy ? 0 : idle + dt;
    if (e && el >= e.t && !busy) {
      next++; lastEv = e;
      if (!muted && (!plan.work || el - e.t < 45)) { if (e.text.includes('?')) cap = e.text; say(e); }
    } else if (!busy && plan.km && !kmSaid && gps && gps.dist >= 1000 && idle > 5 && S.quiet > 12) { kmSaid = true; say(plan.km); }
    else if (plan.work) {
      const free = !busy && idle > 5 && S.quiet > 10 && opts.level !== 'quiet', k = pace.tick(el, gps?.dist || 0, !!gps?.ok, free);
      if (k && free) sysSay(k);
    }
    if (el >= plan.total && !A.isSpeaking()) S.finish(false);
  }
  function tick() {
    const now = Date.now(); let dt = ((now - last) / 1000) * rate; if (dt < 0.9) return; last = now;
    if (over || paused) return;
    if (dt > SLEEP * rate) { slept = true; pace.reset(el); A.musicAlive(); dt = 0; }
    A.musicAlive(); step(dt); if (over) return; A.lockState(false, el, plan.total); onChange('tick');
    if (now - saved > 10000) { saved = now; keep(); }
  }
  const keep = () => live.set({ walk: walk.id, opts, el, dist: gps?.dist || 0, path: gps ? thin(gps.path, 400) : [], km: kmSaid, started });
  function stop() { gps?.stop(); A.stopMusic(); A.hush(); A.release(); A.lockClear(); live.clear(); }
  function result(early) {
    if (pace.usual) state().usual = Math.round(pace.usual * 100) / 100;
    return { at: started, walk: walk.id, name: walk.name, min: opts.minutes, sec: Math.round(el), early: early && el < plan.total - 60, km: gps && gps.dist > 30 ? Math.round(gps.dist) / 1000 : 0, route: gps && gps.path.length > 5 ? thin(gps.path) : null };
  }
  const timer = setInterval(tick, 500 / Math.min(rate, 5)); A.onBeat(tick);
  step(0); if (!seg) enter(plan.segments[0]); lock();
  return S;
}
