// המסכים. כל מסך הוא תמונה אחת, מילה גדולה אחת, והקרקע למטה היא הפעולה.
import { WALKS, CLIPS, MUSIC } from './data.js';
import { state, save, addWalk, dropWalk, live, wipe } from './store.js';
import * as A from './audio.js';
import { setup, startSession, clipUrl } from './session.js';
import { gpsSupported, isNative } from './gps.js';
import { routeMap } from './map.js';
import { MOODS, recommend } from './pick.js';
import { VERSION } from './version.js';

const app = document.getElementById('app'), $ = (s, r = app) => r.querySelector(s), $$ = (s, r = app) => [...r.querySelectorAll(s)];
const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const byId = (id) => WALKS.find((w) => w.id === id), img = (k) => `media/img/${k}.webp`;
const mmss = (s) => { s = Math.max(0, Math.round(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const LEVEL = { full: 'מלא', light: 'מועט', quiet: 'כמעט בשקט' }, VOICE = { f: 'אישה', m: 'גבר' };
const FAMILY = { meditation: 'מדיטציה', coaching: 'שאלות', journey: 'מסע', walk: 'אימון' };
const BASIS = { E: 'יש מחקרים על התרגול הזה, או על תרגול קרוב מאוד.', C: 'תרגול מקובל. לא מצאנו מחקר על ההליכה הזאת עצמה.', T: 'מסורת. לא נבדק במחקר.' };
const say = (t) => { document.getElementById('say').textContent = t; };
let mood = null, S = null, leave = null, wake = null;

// ── תשתית מסך
function show(html, { accent = '#FF6B4A', cls = '', pic = null } = {}) {
  leave?.(); leave = null; A.stopSample();
  app.style.setProperty('--a', accent);
  app.innerHTML = `<main class="scr in ${cls}">${pic ? `<div class="pic"><img src="${img(pic)}" alt=""></div>` : ''}${html}</main>`;
  return $('.scr');
}
const on = (sel, fn, root = app) => $$(sel, root).forEach((b) => b.addEventListener('click', (e) => fn(b, e)));
function swapPic(k) { const p = $('.pic'); if (!p || p.lastElementChild.src.endsWith(img(k))) return; const i = new Image(); i.alt = ''; i.onload = () => { p.append(i); setTimeout(() => { while (p.children.length > 1) p.firstElementChild.remove(); }, 700); }; i.src = img(k); }
function toast(t) { $('.toast')?.remove(); const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = t; app.append(d); setTimeout(() => d.remove(), 3500); }
function sheet(title, body, wire) {
  const back = document.activeElement, v = document.createElement('div'); v.className = 'veil'; const s = document.createElement('div'); s.className = 'sheet'; s.setAttribute('role', 'dialog'); s.setAttribute('aria-modal', 'true'); s.setAttribute('aria-label', title);
  s.innerHTML = `<h2>${esc(title)}</h2>${body}`; const scr = $('.scr'); if (scr) scr.inert = true; app.append(v, s);
  const close = () => { v.remove(); s.remove(); if (scr) scr.inert = false; removeEventListener('keydown', key); back?.focus?.({ preventScroll: true }); }, key = (e) => e.key === 'Escape' && close();
  v.addEventListener('click', close); addEventListener('keydown', key); wire(s, close); (s.querySelector('[aria-checked=true]') || s.querySelector('button'))?.focus({ preventScroll: true });
}
const choose = (title, opts, cur, done) => sheet(title, `<div role="radiogroup">${opts.map((o, i) => `<button class="opt" role="radio" aria-checked="${o.v === cur}" data-i="${i}"><span>${o.l}</span>${o.s ? `<small>${o.s}</small>` : ''}</button>`).join('')}</div>`, (s, close) => on('.opt', (b) => { close(); done(opts[b.dataset.i].v); }, s));

// ── הבחירות של ההליכה, עם מה שנבחר בפעם הקודמת
const optsOf = (w, minutes) => {
  const s = state(), sets = MUSIC[w.music.profile].length; let set = s.sets[w.id];
  if (set === undefined || (set === null && !w.music.optional)) set = s.log.filter((x) => x.walk === w.id).length % sets;   // הסט מתחלף לבד בין הליכות, עד שבוחרים אחד
  return { minutes: minutes && w.choices.includes(minutes) ? minutes : w.choices.includes(s.minutes[w.id]) ? s.minutes[w.id] : w.minutes, voice: s.voice || 'f', level: s.level, set, gps: s.gps && gpsSupported() };
};

// ── פעם ראשונה
function first() {
  const w = byId('steps'), id = w.stages[2].lines[0].id;
  show(`<div class="top"><span>קול הדרך</span></div><h1 class="name">הולכים,<br>ויש קול בדרך.</h1><p class="one">בוחרים קול. אפשר להחליף בכל הליכה.</p>
    <div class="mid"></div><div class="two" style="padding-bottom:0"><button class="play" data-v="f"><i></i><span>לשמוע קול של אישה</span></button><button class="play" data-v="m"><i></i><span>לשמוע קול של גבר</span></button></div>
    <div class="feel" role="radiogroup" aria-label="קול" style="margin-top:12px"><button data-p="f" role="radio" aria-checked="true" aria-pressed="true">אישה</button><button data-p="m" role="radio" aria-checked="false" aria-pressed="false">גבר</button></div>
    <button class="go big" id="ok">מתחילים</button><p class="fine" style="padding-bottom:calc(var(--b) + 14px)">הקולות והתמונות הופקו בבינה מלאכותית. המסלול והתשובות נשארים בטלפון.</p>`, { pic: 'steps' });
  let v = 'f'; const set = (x) => { v = x; $$('[data-p]').forEach((b) => { const y = b.dataset.p === x; b.setAttribute('aria-pressed', y); b.setAttribute('aria-checked', y); }); };
  on('[data-p]', (b) => set(b.dataset.p)); on('.play', (b) => { set(b.dataset.v); player(b, clipUrl(w, b.dataset.v, id)); });
  on('#ok', () => { save({ voice: v }); home(); });
}
function player(b, url) { if (b.classList.contains('on')) { b.classList.remove('on'); return A.stopSample(); } $$('.play.on').forEach((x) => x.classList.remove('on')); b.classList.add('on'); A.sample(url, () => b.classList.remove('on')); }

// ── פתיחה: איך מגיעים, כמה זמן יש, והמלצה אחת
function home() {
  const s = state(), cut = live.get(), h = new Date().getHours(); mood ||= h >= 18 || h < 5 ? 'full' : 'move';
  const cutWalk = cut && byId(cut.walk); let r;
  show(`<div class="top"><span>קול הדרך</span><button id="log">ההליכות שלי</button></div><p class="ask" id="q">איך מגיעים היום?</p>
    <div class="moods" role="group" aria-labelledby="q">${MOODS.map((m) => `<button data-m="${m.id}"><span>${m.name}</span></button>`).join('')}</div>
    <div class="mid"></div><p class="sent">יש לי <button class="lnk" id="time"></button></p><p class="rec" id="rec"></p><p id="line"></p>
    <button class="go big" id="go">יוצאים</button><div class="foot"><button id="all"><span>כל ההליכות</span></button><button id="more"><span>לשנות</span></button></div>`, { pic: recommend(mood, s.time, s.log).walk.img, cls: 'home' });
  const draw = () => {
    r = recommend(mood, s.time, s.log); $$('[data-m]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.m === mood)); app.style.setProperty('--a', r.walk.accent); swapPic(r.walk.img);
    $('#time').textContent = s.time >= 60 ? 'שעה' : `${s.time} דקות`; $('#rec').innerHTML = `${esc(r.walk.name)}, <bdi>${r.minutes}</bdi> דקות`; $('#line').textContent = r.walk.line;
  };
  on('[data-m]', (b) => { mood = b.dataset.m; draw(); }); on('#log', log); on('#all', library); on('#more', () => prep(r.walk, r.minutes));
  on('#time', () => choose('כמה זמן יש?', [10, 15, 20, 30, 45, 60].map((v) => ({ v, l: v === 60 ? 'שעה' : `${v} דקות` })), s.time, (v) => { save({ time: v }); draw(); }));
  on('#go', (b) => depart(r.walk, optsOf(r.walk, r.minutes), b)); draw();
  if (cutWalk) sheet('ההליכה נעצרה באמצע', `<p>${esc(cutWalk.name)}, דקה <bdi>${Math.floor(cut.el / 60)}</bdi> מתוך <bdi>${cut.opts.minutes}</bdi>.</p><button class="opt" id="back"><span>ממשיכים מאותו מקום</span></button><button class="opt" id="drop"><span>לא, תודה</span></button>`, (sh, close) => { on('#back', (b) => { depart(cutWalk, cut.opts, b, cut, close); }, sh); on('#drop', () => { live.clear(); close(); }, sh); });
}

// ── כל ההליכות
function library() {
  const g = Object.keys(FAMILY).map((f) => `<h2 class="fam">${FAMILY[f]}</h2>${WALKS.filter((w) => w.family === f).map((w) => `<button class="strip" data-w="${w.id}" style="--a:${w.accent}"><img src="${img(w.img)}" alt="" loading="lazy"><div><b>${esc(w.name)}</b><span>${esc(w.line)}</span><span><em><bdi>${w.choices[0]}</bdi> עד <bdi>${w.choices.at(-1)}</bdi> דקות</em></span></div></button>`).join('')}`).join('');
  show(`<div class="list"><div class="bar-top"><h1>כל ההליכות</h1><button id="x">חזרה</button></div>${g}</div>`); on('#x', home); on('[data-w]', (b) => prep(byId(b.dataset.w), null, library));
}

// ── לפני היציאה: משפט אחד שאפשר לערוך
function prep(w, minutes = null, back = home) {
  const o = optsOf(w, minutes), sets = MUSIC[w.music.profile];
  show(`<div class="top"><button id="x">חזרה</button><button id="info">מה יש בהליכה</button></div><h1 class="name${w.name.length > 14 ? ' long' : ''}">${esc(w.name)}</h1><p class="one">${esc(w.line)}</p>${w.note ? `<p class="warn">${esc(w.note)}</p>` : ''}
    <div class="mid"></div><p class="sent">קול של <button class="lnk" id="v"></button>, ליווי <button class="lnk" id="l"></button>, <span id="mu"></span><button class="lnk" id="s"></button>. <button class="lnk" id="t"></button>.</p>
    <button class="play" id="hear"><i></i><span>לשמוע דוגמה</span></button><button class="go big" id="go">יוצאים</button><p style="padding-bottom:calc(var(--b) + 18px)">בכל כביש: עוצרים, מסתכלים, חוצים.</p>`, { pic: w.img, accent: w.accent, cls: 'prep' });
  const draw = () => { $('#v').textContent = VOICE[o.voice]; $('#l').textContent = LEVEL[o.level]; $('#mu').textContent = o.set == null ? '' : 'מוזיקה: '; $('#s').textContent = o.set == null ? 'בלי מוזיקה' : sets[o.set].name; $('#t').textContent = `${o.minutes} דקות`; };
  on('#x', () => back()); on('#info', () => info(w, o));
  on('#v', () => choose('של מי הקול?', [{ v: 'f', l: 'אישה' }, { v: 'm', l: 'גבר' }], o.voice, (v) => { o.voice = v; save({ voice: v }); draw(); }));
  on('#l', () => choose('כמה ליווי?', [{ v: 'full', l: 'מלא', s: 'קול לאורך הדרך' }, { v: 'light', l: 'מועט', s: 'יותר זמן לבד' }, { v: 'quiet', l: 'כמעט בשקט', s: 'פתיחה, מעברים, סיום' }], o.level, (v) => { o.level = v; save({ level: v }); draw(); }));
  on('#s', () => choose('איזו מוזיקה?', [...sets.map((x, i) => ({ v: i, l: esc(x.name) })), ...(w.music.optional ? [{ v: null, l: 'בלי מוזיקה' }] : [])], o.set, (v) => { o.set = v; save({ sets: { ...state().sets, [w.id]: v } }); draw(); if (v != null) { $('#hear').classList.remove('on'); player($('#hear'), `media/m/${sets[v].base[0].f}.mp3`); } }));
  on('#t', () => choose('כמה זמן?', w.choices.map((v) => ({ v, l: `${v} דקות`, s: v === w.minutes ? 'מומלץ' : '' })), o.minutes, (v) => { o.minutes = v; save({ minutes: { ...state().minutes, [w.id]: v } }); draw(); }));
  on('#hear', (b) => { const st = w.stages[1], l = st.lines[0]; player(b, clipUrl(w, o.voice, l.id || l.by[o.minutes])); });
  on('#go', (b) => depart(w, o, b)); draw();
}
function info(w, o) {
  const { plan } = setup(w, o);
  sheet('מה יש בהליכה', `<ul class="steps">${plan.stages.map((s) => `<li><span>${esc(s.label)}</span><bdi>${Math.max(1, Math.round((s.end - s.start) / 60))} דק׳</bdi></li>`).join('')}</ul><p>${BASIS[w.evidence] || ''}</p>${w.family !== 'walk' ? '<p>אם עולה משהו קשה, בכל רגע אפשר ללחוץ על "זה יותר מדי".</p>' : ''}<button class="opt"><span>סגירה</span></button>`, (s, close) => on('.opt', close, s));
}

// ── יציאה: כל הקבצים יורדים לפני שמתחילים, כדי שבדרך לא תהיה תלות ברשת
async function depart(w, o, btn, from = null, close = null) {
  if (btn.disabled) return; btn.disabled = true; A.stopSample(); A.unlock(); const old = btn.innerHTML; btn.innerHTML = '<span>מכינים את הדרך</span><div class="bar"><i></i></div>'; btn.classList.add('wait'); btn.style.fontSize = '30px';
  const kit = setup(w, o), here = $('.scr');
  try { await A.prepare(kit.urls, (p) => { const i = btn.querySelector('i'); if (i) i.style.width = `${p * 100}%`; }); } catch { A.release(); btn.disabled = false; btn.innerHTML = old; btn.style.fontSize = ''; return toast('ההורדה לא הושלמה. צריך רשת לרגע, ואז מנסים שוב.'); }
  if ($('.scr') !== here) return A.release();   // בינתיים עברו למסך אחר
  close?.(); play(w, o, kit, from);
}
const keepAwake = async (v) => { try { if (v) wake = await navigator.wakeLock?.request('screen'); else { await wake?.release(); wake = null; } } catch { /* */ } };

// ── ההליכה עצמה
function play(w, o, kit, from) {
  const work = w.family === 'walk', plan = kit.plan; let mapV = null;
  show(`<div class="top"><span id="name">${esc(w.name)}</span><span id="left"></span></div>
    ${work ? '<p class="stage" id="stage" style="font-size:30px"></p><div class="clock" id="clock"></div><p class="word" id="word"></p><p class="meas" id="meas"></p>' : '<h1 class="stage" id="stage"></h1><p class="now" id="now"></p><p class="cap" id="cap"></p>'}
    <div class="mid"></div><div class="menu" id="menu" hidden><button id="end">מסיימים</button>${work ? '<button id="skip">לדלג לשלב הבא</button>' : ''}<button id="mus"></button></div>
    <div class="road" id="road" role="progressbar" aria-valuemin="0" aria-valuemax="100"><i></i>${plan.stages.slice(1).map((s) => `<b style="inset-inline-start:${(s.start / plan.total) * 100}%"></b>`).join('')}</div>
    <button class="go big" id="hold">השהה</button><div class="foot">${work ? `<button id="map"${o.gps ? '' : ' hidden'}><span>מפה</span></button>` : '<button id="again"><span>עוד פעם</span></button>'}<button id="much"><span>${work ? 'לא טוב לי' : 'זה יותר מדי'}</span></button></div>`, { pic: w.img, accent: w.accent, cls: work ? 'live work' : 'live' });
  const im = $('.pic img'); if (!work) im.classList.add('near'); let stage = null;
  const put = (id, t) => { const e = document.getElementById(id); if (e && e.textContent !== t) e.textContent = t; };
  const quiet = (s) => (S.speaking ? 'מדברים' : s > 75 ? `שקט. עוד כ-${Math.max(1, Math.round(s / 60)) === 1 ? 'דקה' : Math.round(s / 60) + ' דקות'}.` : 'שקט');
  const draw = () => {
    if (!S || !$('.live')) return; const p = S.el / plan.total, g = S.seg, m = Math.ceil((plan.total - S.el) / 60);
    put('left', m <= 1 ? 'עוד דקה' : `עוד ${m} דקות`); $('#road i').style.width = `${p * 100}%`; $('#road').setAttribute('aria-valuenow', Math.round(p * 100));
    if (g !== stage) { stage = g; put('stage', g.rep ? `${g.label}, סיבוב ${g.rep} מתוך ${g.reps}` : g.label); $('#road').setAttribute('aria-valuetext', `שלב ${g.stage + 1} מתוך ${plan.stages.length}: ${g.label}`); say(g.label); }
    if (work) { put('clock', mmss(g.end - S.el)); put('word', S.paused ? 'מושהה' : S.held ? 'מחכים' : S.word || ''); const km = S.gps?.dist || 0, v = S.speed; put('meas', S.gps?.error === 'denied' ? 'בלי מיקום: הולכים לפי ההרגשה' : [v > 1 ? `${v.toFixed(1)} קמ״ש` : '', km > 50 ? `${(km / 1000).toFixed(2)} ק״מ` : ''].filter(Boolean).join('  ·  ')); } else {
      put('now', S.paused ? 'מושהה' : quiet(S.quiet)); put('cap', S.cap); im.style.setProperty('--z', (1 + p * 0.28).toFixed(3)); }
    const pa = S.paused; if ($('.scr').classList.contains('paused') !== pa) { $('.scr').classList.toggle('paused', pa); $('#menu').hidden = !pa; put('hold', pa ? 'ממשיכים' : 'השהה'); if ($('#cap')) $('#cap').hidden = pa; }
    if (!w.music.optional && !pa) return; put('mus', S.music ? 'בלי מוזיקה' : 'עם מוזיקה');
  };
  S = startSession(w, o, kit, { from, onChange: (k) => { if (!S) return; draw(); if (mapV && k === 'tick') mapV.draw(S.gps.path, S.gps.here); if (S.slept) { S.woke(); toast('הטלפון עצר את האפליקציה לרגע. ממשיכים מאותו מקום.'); } }, onEnd: (r) => { keepAwake(false); S = null; finish(w, r); } });
  globalThis.__session = S; keepAwake(true); draw(); setTimeout(() => S && draw(), 50);
  on('#hold', () => { if (S.paused) S.resume(); else S.pause(); draw(); }); on('#again', () => S.again()); on('#mus', () => { S.toggleMusic(); draw(); }); on('#skip', () => S.skip());
  on('#end', () => sheet('לסיים כאן?', '<p>נשמור את מה שהלכנו.</p><button class="opt" id="yes"><span>כן, מסיימים</span></button><button class="opt" id="no"><span>ממשיכים ללכת</span></button>', (s, close) => { on('#yes', () => { close(); put('stage', 'מסיימים'); S.finish(true); }, s); on('#no', () => { close(); S.resume(); draw(); }, s); }));
  on('#much', () => tooMuch(w));
  on('#map', () => { const d = document.createElement('div'); d.className = 'map'; d.innerHTML = '<div style="position:absolute;inset:0"></div><button class="x">סגירה</button>'; $('.scr').append(d); mapV = routeMap(d.firstElementChild); mapV.draw(S.gps.path, S.gps.here); if (!S.gps.here) toast('עוד אין מיקום. זה לוקח רגע תחת כיפת השמיים.'); on('.x', () => { mapV.destroy(); mapV = null; d.remove(); }, d); });
}

// ── "זה יותר מדי": משפט אחד בכל פעם, ושתי דרכים החוצה
function tooMuch(w) {
  const work = w.family === 'walk', s = S; s.pause(); keepAwake(false);
  const steps = work ? [['pain', 'עוצרים עכשיו.']] : [['stop', 'עוצרים במקום בטוח.'], ['look', 'מסתכלים סביב. שלושה דברים שרואים.'], ['feet', 'כפות הרגליים על הקרקע.'], ['choice', 'אפשר להמשיך ללכת בלי קול, או לסיים כאן.']];
  const d = document.createElement('main'); d.className = 'scr plain'; d.style.zIndex = 10;
  d.innerHTML = `<p class="line" aria-live="assertive"></p><p class="help">${work ? 'כאב בחזה, סחרחורת או קושי לנשום: <a href="tel:101">101</a>, מגן דוד אדום.' : 'קשה מאוד? לא נשארים לבד. ער״ן, בכל שעה: <a href="tel:1201">1201</a>. בסכנה מיידית: <a href="tel:101">101</a>.'}</p><div class="two"><button id="on">${work ? 'טוב לי, ממשיכים' : 'ממשיכים בלי קול'}</button><button id="off">מסיימים</button></div>`;
  const live2 = $('.live'); live2.inert = true; app.append(d); let k = 0, t = 0, gone = false; const line = d.querySelector('.line');
  const go = () => { if (gone || k >= steps.length) return; line.textContent = steps[k][1]; s.sys(steps[k][0], () => { t = setTimeout(go, k === 1 ? 3000 : 12000); }); k++; };
  go(); const bye = () => { gone = true; clearTimeout(t); A.hush(); d.remove(); live2.inert = false; };
  on('#on', () => { bye(); if (!work) s.mute(); s.resume(); keepAwake(true); }, d); on('#off', () => { bye(); s.end(); }, d);
}

// ── סיום
function trace(route) {
  const la = route.map((p) => p[0]), lo = route.map((p) => p[1]), k = Math.cos((la[0] * Math.PI) / 180), x0 = Math.min(...lo), y0 = Math.max(...la), w = Math.max(1e-6, (Math.max(...lo) - x0) * k), h = Math.max(1e-6, y0 - Math.min(...la)), s = Math.min(300 / w, 150 / h), ox = (320 - w * s) / 2, oy = (170 - h * s) / 2;
  const P = route.map(([a, b]) => [(ox + (b - x0) * k * s).toFixed(1), (oy + (y0 - a) * s).toFixed(1)]);
  return `<svg class="trace" viewBox="0 0 320 170" role="img" aria-label="המסלול שהלכנו"><path pathLength="1" d="M${P.map((p) => p.join(' ')).join('L')}"/><circle cx="${P[0][0]}" cy="${P[0][1]}" r="6"/><circle cx="${P.at(-1)[0]}" cy="${P.at(-1)[1]}" r="6"/></svg>`;
}
const stats = (r) => `<div class="stats"><span><b><bdi>${Math.max(1, Math.round(r.sec / 60))}</bdi></b>דקות</span>${r.km ? `<span><b><bdi>${r.km.toFixed(2)}</bdi></b>ק״מ</span>` : ''}${r.km > 0.3 && r.sec > 120 ? `<span><b><bdi>${(r.km / (r.sec / 3600)).toFixed(1)}</bdi></b>קמ״ש</span>` : ''}</div>`;
function finish(w, r) {
  if (r.sec < 60) { toast('הליכה של פחות מדקה לא נשמרת.'); return home(); }
  addWalk(r); const work = w.family === 'walk', F = work ? ['קל', 'בדיוק', 'קשה'] : ['קל יותר', 'אותו דבר', 'כבד'];
  show(`<div class="top"><span>${esc(w.name)}</span></div><h1 class="name">${r.early ? 'מספיק להיום.' : 'הלכנו.'}</h1>${work ? `<div style="margin-top:16px">${stats(r)}</div>` : ''}${r.route ? trace(r.route) : '<div class="mid"></div>'}
    ${work ? '' : '<label for="note" class="ask">משפט אחד מההליכה</label><textarea id="note" rows="2" maxlength="280" placeholder="מה לוקחים הביתה?"></textarea><p class="fine">נשמר רק בטלפון.</p>'}
    <p class="ask" id="fq" style="margin-top:12px">${work ? 'איך היה המאמץ?' : 'ואיך עכשיו?'}</p><div class="feel" role="group" aria-labelledby="fq">${F.map((f) => `<button data-f="${f}" aria-pressed="false">${f}</button>`).join('')}</div><p id="care" style="min-height:1.5em;font-size:18px"></p>${work ? '' : stats(r)}
    <button class="go big" id="ok" style="padding-bottom:calc(var(--b) + 22px)">סיום</button>`, { pic: 'finish', accent: '#FF4B1F', cls: 'fin' });
  on('[data-f]', (b) => { r.feel = b.dataset.f; $$('[data-f]').forEach((x) => x.setAttribute('aria-pressed', x === b)); save(); $('#care').innerHTML = r.feel === 'כבד' ? 'אפשר לדבר עם מישהו. ער״ן, בכל שעה: <a href="tel:1201"><b>1201</b></a>' : r.feel === 'קשה' ? 'בפעם הבאה: הליכה קלה, או קצר יותר.' : ''; });
  const keep = () => { const t = $('#note')?.value.trim(); if (t !== undefined && t !== (r.note || '')) { r.note = t; save(); } }; $('#note')?.addEventListener('input', keep); on('#ok', () => { keep(); home(); });
}

// ── ההליכות שלי, והגדרות
const day = (t) => new Date(t).toLocaleDateString('he-IL', { weekday: 'long', day: 'numeric', month: 'long' });
function log() {
  const L = state().log, sum = L.reduce((t, r) => t + r.sec, 0);
  show(`<div class="list"><div class="bar-top"><h1>ההליכות שלי</h1><button id="x">חזרה</button></div><div class="page">${L.length ? `<p>${L.length === 1 ? 'הליכה אחת' : `<bdi>${L.length}</bdi> הליכות`}, <bdi>${Math.round(sum / 60)}</bdi> דקות בדרך.</p>${L.map((r) => `<button class="entry" data-a="${r.at}" style="--a:${byId(r.walk)?.accent || '#FF6B4A'}"><b>${esc(r.name)}</b>${day(r.at)}, <bdi>${Math.max(1, Math.round(r.sec / 60))}</bdi> דקות${r.km ? `, <bdi>${r.km.toFixed(2)}</bdi> ק״מ` : ''}${r.note ? `<q>${esc(r.note)}</q>` : ''}</button>`).join('')}` : '<p>עוד לא יצאנו. ההליכה הראשונה תופיע כאן, עם המשפט שלקחנו ממנה.</p>'}<button class="opt" id="set" style="margin-top:28px"><span>הגדרות ואודות</span></button></div></div>`);
  on('#x', home); on('#set', settings); on('[data-a]', (b) => { const r = L.find((x) => x.at === +b.dataset.a); sheet(r.name, `<p>${day(r.at)}${r.feel ? `. ${esc(r.feel)}` : ''}</p>${r.note ? `<p style="font-size:22px"><b>${esc(r.note)}</b></p>` : ''}${r.route ? `<div style="height:190px;display:flex">${trace(r.route)}</div>` : ''}<button class="opt" id="re"><span>ללכת שוב</span></button><button class="opt" id="del"><span>למחוק</span></button><button class="opt" id="cl"><span>סגירה</span></button>`, (s, close) => { on('#cl', close, s); on('#re', () => { close(); prep(byId(r.walk), null, log); }, s); let sure = false; on('#del', (d) => { if (!sure) { sure = true; d.firstElementChild.textContent = 'לחיצה נוספת מוחקת'; return; } close(); dropWalk(r.at); log(); }, s); }); });
}
function settings() {
  const s = state();
  show(`<div class="list"><div class="bar-top"><h1>הגדרות</h1><button id="x">חזרה</button></div><div class="page">
    <button class="opt" id="v"><span>קול</span><small>${VOICE[s.voice || 'f']}</small></button><button class="opt" id="l"><span>ליווי</span><small>${LEVEL[s.level]}</small></button><button class="opt" id="g" role="switch" aria-checked="${!!s.gps}"><span>מדידת מסלול וקצב</span><small>${s.gps ? 'פועלת' : 'כבויה'}</small></button>
    <p style="margin-top:12px">${isNative() ? 'המדידה ממשיכה גם כשהמסך נעול.' : 'בדפדפן של אייפון המדידה נעצרת כשהמסך נעול. הקול והמוזיקה ממשיכים.'}</p>
    <h2>פרטיות</h2><p>המסלולים, המשפטים וההגדרות נשמרים בטלפון הזה בלבד, ולא נשלחים לשום מקום. כשפותחים מפה, תמונות המפה נטענות מ-OpenStreetMap, והוא רואה איזה אזור מוצג.</p><button class="opt" id="wipe"><span>למחוק הכול מהטלפון</span></button>
    <h2>חשוב לדעת</h2><p>האפליקציה אינה טיפול ואינה ייעוץ רפואי. מחלה, כאב או היריון: מתייעצים קודם. אוזניות: משאירים אוזן אחת פנויה או מצב שקיפות, ומורידים אותן ליד כביש.</p><p>במצוקה: ער״ן, <a href="tel:1201"><b>1201</b></a>. חירום רפואי: <a href="tel:101"><b>101</b></a>.</p>
    <h2>אודות</h2><p>הקולות, המוזיקה והתמונות הופקו בבינה מלאכותית (ElevenLabs). המקומות בתמונות אינם יעדים להליכה.</p><p>פיתוח ועיצוב: דודו טל. © כל הזכויות שמורות. אין להעתיק או להפיץ.</p><p>גרסה <bdi>${VERSION}</bdi></p></div></div>`);
  on('#x', log); on('#v', () => choose('של מי הקול?', [{ v: 'f', l: 'אישה' }, { v: 'm', l: 'גבר' }], s.voice, (v) => { save({ voice: v }); settings(); })); on('#l', () => choose('כמה ליווי?', Object.entries(LEVEL).map(([v, l]) => ({ v, l })), s.level, (v) => { save({ level: v }); settings(); }));
  on('#g', () => { save({ gps: !s.gps }); settings(); }); let sure = false; on('#wipe', (b) => { if (!sure) { sure = true; b.firstElementChild.textContent = 'לחיצה נוספת מוחקת את הכול'; return; } wipe(); first(); });
}

document.addEventListener('visibilitychange', () => { if (!document.hidden && S && !S.paused) { A.musicAlive(); keepAwake(true); } });
if (!isNative() && 'serviceWorker' in navigator && /^https?:/.test(location.protocol) && !window.claude) navigator.serviceWorker.register('sw.js').catch(() => {});
if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && !isNative()) globalThis.__rate = +new URLSearchParams(location.search).get('speed') || 1;   // בדיקות בלבד
state().voice ? home() : first();
