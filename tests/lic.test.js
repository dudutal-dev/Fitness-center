// קישורי הפעלה (worker/lic.js) מקצה לקצה דרך ה-Worker, עם KV בזיכרון
import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker from '../worker/index.js';
import { APPS } from '../worker/lic.js';

function makeEnv() {
  const kv = new Map();
  return { kv, SUBS: {
    get: async (k, type) => { const v = kv.get(k); return v == null ? null : type === 'json' ? JSON.parse(v) : v; },
    put: async (k, v) => { kv.set(k, v); }, delete: async (k) => { kv.delete(k); },
    list: async ({ prefix }) => ({ keys: [...kv.keys()].filter((k) => k.startsWith(prefix)).map((name) => ({ name })), list_complete: true }),
  } };
}
const ORIGIN = 'https://dudutal-dev.github.io';
const post = async (env, path, body, ip = '1.1.1.1') => (await worker.fetch(new Request(`https://w.dev/lic/${path}`, { method: 'POST', headers: { Origin: ORIGIN, 'cf-connecting-ip': ip }, body: JSON.stringify(body) }), env)).json();
const DAY = 864e5;

test('licences: admin password, issuing a link, one phone per link, expiry, revoke, reset', async () => {
  const env = makeEnv();
  assert.deepEqual(APPS, ['lohem', 'studio', 'calisthenics', 'behind', 'breathe', 'mova2', 'walk']);
  // ברירת מחדל: האפליקציה פתוחה לכולם
  const cfg = async (app) => (await worker.fetch(new Request(`https://w.dev/lic/cfg?app=${app}`, { headers: { Origin: ORIGIN } }), env));
  const r0 = await cfg('studio'); assert.equal(r0.headers.get('Access-Control-Allow-Origin'), ORIGIN); assert.deepEqual(await r0.json(), { enforce: false });
  assert.equal((await cfg('athens')).status, 400);

  // סיסמת ניהול: נקבעת פעם אחת, ובלעדיה אין גישה
  const admin = (op, o = {}, pw = 'correct horse') => post(env, 'admin', { pw, op, ...o });
  assert.deepEqual(await admin('state'), { claimed: false });
  assert.equal((await admin('claim', {}, 'short')).why, 'short');
  assert.equal((await admin('claim')).ok, true);
  assert.equal((await admin('claim', {}, 'another password')).why, 'claimed');
  assert.equal((await admin('list', {}, 'wrong password')).why, 'auth');
  assert.equal((await admin('create', { app: 'athens', name: 'x' })).ok, false);

  // הנפקה
  const made = await admin('create', { app: 'studio', name: 'יוסי', days: 30 });
  assert.ok(made.ok && /^P\.[a-z0-9]{8}\.[A-Za-z0-9_-]{22}$/.test(made.token));
  let list = await admin('list');
  assert.equal(list.passes.length, 1); assert.equal(list.passes[0].name, 'יוסי'); assert.equal(list.passes[0].token, made.token);
  assert.ok(Math.abs(list.passes[0].exp - list.now - 30 * DAY) < 5000); assert.deepEqual(list.cfg, { lohem: false, studio: false, calisthenics: false, behind: false, breathe: false, mova2: true, walk: true });

  // הפעלה: טלפון אחד בלבד, רק באפליקציה שלה הונפק, וחתימה מזויפת נדחית
  const A = 'phoneaaaa1', B = 'phonebbbb2';
  assert.equal((await post(env, 'activate', { token: made.token, dev: A, app: 'lohem' })).why, 'bad');
  assert.equal((await post(env, 'activate', { token: made.token.slice(0, -1) + (made.token.endsWith('A') ? 'B' : 'A'), dev: A, app: 'studio' })).why, 'bad');
  const act = await post(env, 'activate', { token: made.token, dev: A, app: 'studio' });
  assert.equal(act.ok, true); assert.equal(act.name, 'יוסי'); assert.equal(act.id, made.id);
  assert.equal((await post(env, 'activate', { token: made.token, dev: A, app: 'studio' })).ok, true, 'same phone again is fine');
  assert.equal((await post(env, 'activate', { token: made.token, dev: B, app: 'studio' })).why, 'used');
  list = await admin('list');
  assert.equal(list.passes[0].devs.length, 1); assert.equal(list.passes[0].rejects, 1); assert.ok(list.passes[0].lastReject);

  // בדיקה תקופתית
  assert.equal((await post(env, 'check', { id: made.id, dev: A })).ok, true);
  assert.equal((await post(env, 'check', { id: made.id, dev: B })).why, 'gone');

  // איפוס טלפון: הישן נחסם, חדש יכול להפעיל
  assert.equal((await admin('reset', { id: made.id })).ok, true);
  assert.equal((await post(env, 'check', { id: made.id, dev: A })).why, 'gone');
  assert.equal((await post(env, 'activate', { token: made.token, dev: B, app: 'studio' })).ok, true);

  // ביטול והחזרה
  await admin('revoke', { id: made.id, on: true });
  assert.equal((await post(env, 'check', { id: made.id, dev: B })).why, 'revoked');
  assert.equal((await post(env, 'activate', { token: made.token, dev: B, app: 'studio' })).why, 'revoked');
  await admin('revoke', { id: made.id, on: false });
  assert.equal((await post(env, 'check', { id: made.id, dev: B })).ok, true);

  // תוקף: פג → נחסם; הארכה → חוזר
  const p = JSON.parse(env.kv.get('lic:p:' + made.id)); p.exp = Date.now() - 1000; env.kv.set('lic:p:' + made.id, JSON.stringify(p));
  assert.equal((await post(env, 'check', { id: made.id, dev: B })).why, 'expired');
  await admin('extend', { id: made.id, days: 7 });
  const again = await post(env, 'check', { id: made.id, dev: B });
  assert.equal(again.ok, true); assert.ok(again.exp > Date.now() + 6 * DAY && again.exp < Date.now() + 8 * DAY);

  // מתג האכיפה
  assert.equal((await admin('cfg', { app: 'studio', enforce: true })).enforce, true);
  assert.deepEqual(await (await cfg('studio')).json(), { enforce: true });
  assert.deepEqual(await (await cfg('lohem')).json(), { enforce: false });

  // מחיקה
  await admin('delete', { id: made.id });
  assert.equal((await post(env, 'check', { id: made.id, dev: B })).why, 'bad');
  assert.equal((await admin('list')).passes.length, 0);
});

test('licences: handing a link from iPhone Safari to the home-screen app', async () => {
  const env = makeEnv();
  await post(env, 'admin', { pw: 'correct horse', op: 'claim' });
  const { token } = await post(env, 'admin', { pw: 'correct horse', op: 'create', app: 'calisthenics', name: 'דנה' });
  const fp = '390x844|he-IL|Asia/Jerusalem|iPhone';
  assert.equal((await post(env, 'hand-put', { app: 'calisthenics', fp, k: 'not-a-token' })).error, 'bad token');
  assert.equal((await post(env, 'hand-put', { app: 'calisthenics', fp, k: token })).ok, true);
  assert.equal((await post(env, 'hand-get', { app: 'calisthenics', fp: fp + '|x' })).k, undefined, 'another device does not get it');
  assert.equal((await post(env, 'hand-put', { app: 'calisthenics', fp, k: token }, '8.8.8.8')).ok, true);
  assert.equal((await post(env, 'hand-get', { app: 'studio', fp })).k, undefined, 'another app does not get it');
  assert.equal((await post(env, 'hand-get', { app: 'calisthenics', fp }, '9.9.9.9')).k, token, 'same phone on another network (cellular / private relay) gets it');
  assert.equal((await post(env, 'hand-get', { app: 'calisthenics', fp })).k, undefined, 'collected once');
});

test('licences: usage log — opens per day and hour, at most once in 25 minutes', async () => {
  const { lic } = await import('../worker/lic.js');
  const env = makeEnv(), json = (o) => o;
  const call = (path, body, now) => lic(new Request(`https://w.dev/lic/${path}`, { method: 'POST', body: JSON.stringify(body) }), env, new URL(`https://w.dev/lic/${path}`), json, now);
  const t0 = Date.UTC(2026, 10, 20, 17, 30);   // 19:30 בישראל
  await call('admin', { pw: 'correct horse', op: 'claim' }, t0);
  const made = await call('admin', { pw: 'correct horse', op: 'create', app: 'studio', name: 'דנה', days: 365 }, t0);
  const dev = 'abcdefgh12345';
  assert.equal((await call('activate', { token: made.token, dev, app: 'studio' }, t0)).ok, true);
  await call('check', { id: made.id, dev }, t0 + 10 * 60e3);            // אותה פתיחה: לא נספרת שוב
  await call('check', { id: made.id, dev }, t0 + 40 * 60e3);            // פתיחה חדשה באותו יום (20:10)
  await call('check', { id: made.id, dev }, t0 + 12 * 3600e3);           // למחרת, 07:30
  const p = (await call('admin', { pw: 'correct horse', op: 'list' }, t0 + 2 * DAY)).passes[0];
  assert.deepEqual(p.use, { '2026-11-20': 2, '2026-11-21': 1 }); assert.equal(p.opens, 3);
  assert.equal(p.hrs[19], 1); assert.equal(p.hrs[20], 1); assert.equal(p.hrs[7], 1); assert.equal(p.hrs.reduce((a, x) => a + x, 0), 3);
  assert.equal(p.devs[0].seen, t0 + 12 * 3600e3);
  // נשמרים 90 ימים לכל היותר
  for (let i = 2; i < 100; i++) await call('check', { id: made.id, dev }, t0 + i * DAY);
  const q = (await call('admin', { pw: 'correct horse', op: 'list' }, t0 + 100 * DAY)).passes[0];
  assert.equal(Object.keys(q.use).length, 90); assert.ok(!q.use['2026-11-20']);
});

test('licences: per-link switches (perms) reach the app, and only "off" switches are stored', async () => {
  const env = makeEnv();
  const admin = (op, o = {}) => post(env, 'admin', { pw: 'correct horse', op, ...o });
  await admin('claim');
  const made = await admin('create', { app: 'behind', name: 'דנה', days: 30 });
  assert.ok(made.ok);
  const dev = 'abcd1234efgh';
  const a1 = await post(env, 'activate', { token: made.token, dev, app: 'behind' });
  assert.equal(a1.ok, true); assert.deepEqual(a1.perms, {});
  // כיבוי שני מתגים; מפתח לא תקין וערך שאינו false לא נשמרים
  assert.equal((await admin('perms', { id: made.id, perms: { feed: false, 'cat-space': false, sims: true, 'BAD KEY': false } })).ok, true);
  const c1 = await post(env, 'check', { id: made.id, dev });
  assert.deepEqual(c1.perms, { feed: false, 'cat-space': false });
  assert.deepEqual((await admin('list')).passes[0].perms, { feed: false, 'cat-space': false });
  // פתיחה מחדש של הכול
  await admin('perms', { id: made.id, perms: {} });
  assert.deepEqual((await post(env, 'check', { id: made.id, dev })).perms, {});
  assert.equal((await admin('perms', { id: 'nosuchid', perms: {} })).why, 'none');
  // קישור של אפליקציה אחת לא מופעל באחרת
  assert.equal((await post(env, 'activate', { token: made.token, dev, app: 'studio' })).ok, false);
});

test('licences: feature usage — names and counters only, per link and per app, behind the admin password', async () => {
  const { lic } = await import('../worker/lic.js');
  const env = makeEnv(), json = (o) => o;
  const call = (path, body, now) => lic(new Request(`https://w.dev/lic/${path}`, { method: 'POST', body: JSON.stringify(body) }), env, new URL(`https://w.dev/lic/${path}`), json, now);
  const t0 = Date.UTC(2026, 10, 21, 10, 0), pw = 'correct horse';
  await call('admin', { pw, op: 'claim' }, t0);
  const made = await call('admin', { pw, op: 'create', app: 'studio', name: 'דנה', days: 365 }, t0), dev = 'abcdefgh12345';
  await call('activate', { token: made.token, dev, app: 'studio' }, t0);
  // משתמש עם קישור: נרשם אצלו וגם בסיכום של האפליקציה
  assert.equal((await call('use', { app: 'studio', id: made.id, dev, ev: { 'start:yoga': 1, 'screen:nutrition': 3, 'feat:share': 1 } }, t0)).ok, true);
  assert.equal((await call('use', { app: 'studio', id: made.id, dev, ev: { 'start:yoga': 2, 'done:yoga': 1 } }, t0 + DAY)).ok, true);
  // בלי קישור (אפליקציה פתוחה לכולם): רק בסיכום הכללי
  await call('use', { app: 'studio', ev: { 'start:walk': 1 } }, t0 + DAY);
  // טלפון אחר עם מזהה הקישור לא נרשם אצל המשתמש
  await call('use', { app: 'studio', id: made.id, dev: 'zzzzzzzz99999', ev: { 'start:gym': 5 } }, t0 + DAY);
  // תוכן, מפתחות לא חוקיים וערכים מופרזים נזרקים
  await call('use', { app: 'studio', id: made.id, dev, ev: { 'Weight 82kg': 1, 'x': 1, 'feat:map': 99999, 'feat:zero': 0, 'note': 'ate pizza' } }, t0 + DAY);
  assert.equal((await call('use', { app: 'nope', ev: { 'start:yoga': 1 } }, t0)).ok, false);
  assert.equal((await call('use', { app: 'studio', ev: {} }, t0)).ok, false);
  const p = (await call('admin', { pw, op: 'list' }, t0 + 2 * DAY)).passes[0];
  assert.deepEqual(p.ev, { 'start:yoga': 3, 'screen:nutrition': 3, 'feat:share': 1, 'done:yoga': 1, 'feat:map': 500 });
  assert.equal(p.evAt, t0 + DAY);
  assert.equal((await call('admin', { pw: 'wrong pass', op: 'stats', app: 'studio' }, t0)).ok, false);
  const st = (await call('admin', { pw, op: 'stats', app: 'studio' }, t0 + 2 * DAY)).stats;
  assert.deepEqual(st.ev, { 'start:yoga': 3, 'screen:nutrition': 3, 'feat:share': 1, 'done:yoga': 1, 'start:walk': 1, 'start:gym': 5, 'feat:map': 500 });
  assert.deepEqual(Object.keys(st.days), ['2026-11-21', '2026-11-22']); assert.equal(st.days['2026-11-21']['start:yoga'], 1); assert.equal(st.days['2026-11-22']['start:walk'], 1);
  // אפליקציות אחרות לא מושפעות, ואפשר לאפס
  assert.deepEqual((await call('admin', { pw, op: 'stats', app: 'lohem' }, t0)).stats.ev, {});
  await call('admin', { pw, op: 'stats-reset', app: 'studio' }, t0); assert.deepEqual((await call('admin', { pw, op: 'stats', app: 'studio' }, t0)).stats.ev, {});
});

test('calendar feed: the schedule is stored and served as a subscribable calendar that follows changes', async () => {
  const env = makeEnv();
  const call = async (path, body) => (await worker.fetch(new Request(`https://w.dev${path}`, { method: 'POST', headers: { Origin: ORIGIN }, body: JSON.stringify(body) }), env)).json();
  const get = (id) => worker.fetch(new Request(`https://w.dev/cal/${id}.ics`), env);
  const { id } = await call('/cal/set', { settings: { workout: { on: true, days: [0, 2, 4], time: '18:00', times: { 2: '07:15' } } }, title: '💪 אימון ב־MOVA — דנה', desc: 'יעל מחכה, באפליקציה', calName: 'MOVA', mins: 45 });
  assert.match(id, /^[a-f0-9-]{36}$/);
  let r = await get(id); assert.equal(r.status, 200); assert.match(r.headers.get('content-type'), /text\/calendar/);
  let ics = await r.text();
  assert.equal((ics.match(/BEGIN:VEVENT/g) || []).length, 2);
  assert.match(ics, /RRULE:FREQ=WEEKLY;BYDAY=SU,TH/); assert.match(ics, /RRULE:FREQ=WEEKLY;BYDAY=TU/); assert.match(ics, /T071500/); assert.match(ics, /T180000/);
  assert.match(ics, /DURATION:PT45M/); assert.match(ics, /TRIGGER:-PT15M/); assert.match(ics, /SUMMARY:💪 אימון ב־MOVA — דנה/); assert.match(ics, /DESCRIPTION:יעל מחכה\\, באפליקציה/);
  // שינוי בלוח מגיע לאותה כתובת
  assert.equal((await call('/cal/set', { id, settings: { workout: { on: true, days: [5], time: '06:30' } }, title: 'x' })).id, id);
  ics = await (await get(id)).text(); assert.equal((ics.match(/BEGIN:VEVENT/g) || []).length, 1); assert.match(ics, /BYDAY=FR/); assert.match(ics, /T063000/);
  // תזכורות כבויות — יומן ריק אבל תקין; כתובת לא קיימת — 404; שום דבר מעבר לימים, שעות וכותרת לא נשמר
  await call('/cal/set', { id, settings: { workout: { on: false, days: [5], time: '06:30' } }, weight: 82, name: 'דנה כהן' });
  ics = await (await get(id)).text(); assert.match(ics, /BEGIN:VCALENDAR/); assert.equal((ics.match(/BEGIN:VEVENT/g) || []).length, 0);
  assert.deepEqual(Object.keys(JSON.parse(env.kv.get('cal:' + id))).sort(), ['calName', 'desc', 'mins', 'settings', 'title']);
  assert.equal((await get('00000000-0000-0000-0000-000000000000')).status, 404); assert.equal((await get('nope')).status, 404);
});

// ───── מכסת הכתיבות של האחסון (25.11.2026) ─────
test('licences: storage write quota — few writes, and a failed write does not lock anyone out', async () => {
  const env = makeEnv(); let writes = 0, fail = false; const put0 = env.SUBS.put;
  env.SUBS.put = async (k, v, o) => { if (fail) throw new Error('KV put() limit exceeded for the day.'); writes++; return put0(k, v, o); };
  const pw = 'correct horse', admin = (op, o = {}) => post(env, 'admin', { pw, op, ...o });
  await admin('claim'); const made = await admin('create', { app: 'studio', name: 'x', days: 30 });
  const dev = 'phonecccc3', act = await post(env, 'activate', { app: 'studio', token: made.token, dev });
  assert.equal(act.ok, true, JSON.stringify(act));
  // אישור כניסה (זיהוי פנים): נכתב פעם אחת, ולא בכל פעולת ניהול
  const sess = 'S'.repeat(40); await env.SUBS.put('lic:sess:' + sess, String(Date.now()), {}); writes = 0;
  for (let i = 0; i < 5; i++) assert.equal((await post(env, 'admin', { sess, op: 'list' })).ok, true);
  assert.equal(writes, 0, 'חמש פעולות ניהול בלי כתיבה');
  env.kv.set('lic:sess:' + sess, String(Date.now() - 11 * 60e3)); await post(env, 'admin', { sess, op: 'list' }); assert.equal(writes, 1, 'אחרי עשר דקות האישור מתחדש');
  env.kv.set('lic:sess:' + sess, '1'); assert.equal((await post(env, 'admin', { sess, op: 'list' })).ok, true, 'אישור בפורמט הישן עדיין תקף');
  // המכסה נגמרה: בדיקת רישיון ממשיכה לעבוד, פעולת ניהול שכותבת מחזירה תשובה מסודרת, והאפליקציות לא ננעלות
  fail = true;
  const p = JSON.parse(env.kv.get('lic:p:' + made.id)); p.devs[0].seen = Date.now() - 3600e3; env.kv.set('lic:p:' + made.id, JSON.stringify(p));
  assert.equal((await post(env, 'check', { id: made.id, dev })).ok, true, 'הרישיון בתוקף גם כשרישום הפתיחה נכשל');
  const r = await worker.fetch(new Request('https://w.dev/lic/admin', { method: 'POST', headers: { Origin: ORIGIN }, body: JSON.stringify({ pw, op: 'create', app: 'studio', name: 'y', days: 30 }) }), env);
  assert.equal(r.status, 503); assert.equal(r.headers.get('Access-Control-Allow-Origin'), ORIGIN); assert.deepEqual(await r.json(), { ok: false, why: 'busy' });
  assert.equal((await post(env, 'admin', { pw, op: 'list' })).ok, true, 'קריאה ממשיכה לעבוד');
  const u = await worker.fetch(new Request('https://w.dev/lic/use', { method: 'POST', headers: { Origin: ORIGIN }, body: JSON.stringify({ app: 'studio', ev: { 'screen:home': 1 } }) }), env);
  assert.equal(u.status, 503, 'דיווח שימוש שלא נשמר — הטלפון ישלח שוב');
  await assert.rejects(post(env, 'activate', { app: 'studio', token: made.token, dev: 'phonedddd4' }), 'הפעלה חדשה נכשלת כשגיאת שרת, והאפליקציה מפרשת אותה כ"אין תשובה"');
});

test('MOVA 2 has its own licences: locked by default, and links do not cross between MOVA and MOVA 2', async () => {
  const env = makeEnv(), admin = (op, o = {}) => post(env, 'admin', { pw: 'correct horse', op, ...o });
  const cfg = async (app) => (await worker.fetch(new Request(`https://w.dev/lic/cfg?app=${app}`, { headers: { Origin: ORIGIN } }), env)).json();
  assert.deepEqual(await cfg('mova2'), { enforce: true }); assert.deepEqual(await cfg('studio'), { enforce: false });
  await admin('claim');
  const m1 = await admin('create', { app: 'studio', name: 'א', days: 30 }), m2 = await admin('create', { app: 'mova2', name: 'ב', days: 30 });
  assert.equal((await post(env, 'activate', { token: m1.token, dev: 'phoneaaaa1', app: 'mova2' })).why, 'bad');
  assert.equal((await post(env, 'activate', { token: m2.token, dev: 'phoneaaaa1', app: 'studio' })).why, 'bad');
  assert.equal((await post(env, 'activate', { token: m2.token, dev: 'phoneaaaa1', app: 'mova2' })).ok, true);
  assert.equal((await post(env, 'activate', { token: m1.token, dev: 'phoneaaaa1', app: 'studio' })).ok, true);
  // האכיפה של כל אפליקציה נפרדת, ובחירה במסך הניהול גוברת על ברירת המחדל
  await admin('cfg', { app: 'mova2', enforce: false }); assert.deepEqual(await cfg('mova2'), { enforce: false });
  await admin('cfg', { app: 'studio', enforce: true }); assert.deepEqual(await cfg('mova2'), { enforce: false }); assert.deepEqual(await cfg('studio'), { enforce: true });
  await admin('revoke', { id: m1.id, on: true });
  assert.equal((await post(env, 'check', { id: m2.id, dev: 'phoneaaaa1' })).ok, true);
});

test('קול הדרך: נעולה מהיום הראשון, מכתובת משלה, וקישור שלה לא עובד באפליקציה אחרת', async () => {
  const env = makeEnv(), O = 'https://kol-haderech.dudu-tal.workers.dev', cfg = async (app) => worker.fetch(new Request(`https://w.dev/lic/cfg?app=${app}`, { headers: { Origin: O } }), env);
  const r = await cfg('walk'); assert.equal(r.headers.get('Access-Control-Allow-Origin'), O); assert.deepEqual(await r.json(), { enforce: true });
  assert.deepEqual(await (await cfg('studio')).json(), { enforce: false });
  await post(env, 'admin', { op: 'claim', pw: 'correct horse' }); const m = await post(env, 'admin', { op: 'create', pw: 'correct horse', app: 'walk', name: 'בודק', days: 30 });
  assert.equal((await post(env, 'activate', { token: m.token, dev: 'abcdefgh1', app: 'studio' })).why, 'bad'); assert.equal((await post(env, 'activate', { token: m.token, dev: 'abcdefgh1', app: 'walk' })).ok, true);
  assert.equal((await post(env, 'activate', { token: m.token, dev: 'abcdefgh2', app: 'walk' })).why, 'used');
});
