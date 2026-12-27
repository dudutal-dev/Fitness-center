// רשומה פגומה אחת (הרשמה של אדם זר, או תקלה) לא עוצרת את התזכורות של האחרים. 27.12.2026
import { test } from 'node:test'; import assert from 'node:assert/strict';
import worker from '../worker/index.js'; import { b64u } from '../worker/webpush.js'; import { localNow, validTz, dueReminders } from '../worker/schedule.js';
const kp = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign']), ua = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
const keys = { p256dh: b64u.enc(new Uint8Array(await crypto.subtle.exportKey('raw', ua.publicKey))), auth: b64u.enc(crypto.getRandomValues(new Uint8Array(16))) };
const ID = (n) => `${String(n).padStart(8, '0')}-0000-4000-8000-000000000000`, sub = (name, k = keys) => ({ endpoint: `https://push.example.net/${name}`, keys: k });
async function server() {
  const kv = new Map(), env = { VAPID_PUBLIC: b64u.enc(await crypto.subtle.exportKey('raw', kp.publicKey)), VAPID_PRIVATE_JWK: JSON.stringify(await crypto.subtle.exportKey('jwk', kp.privateKey)), VAPID_SUBJECT: 'https://x.dev/',
    SUBS: { get: async (k) => kv.get(k) ?? null, put: async (k, v) => { if (/^sub:0*7-/.test(k) && env.full) throw new Error('KV put() limit exceeded'); kv.set(k, v); }, delete: async (k) => kv.delete(k), list: async ({ prefix }) => ({ keys: [...kv.keys()].filter((k) => k.startsWith(prefix)).sort().map((name) => ({ name })), list_complete: true }) } };
  const call = async (path, body) => { const r = await worker.fetch(new Request(`https://w.dev${path}`, { method: 'POST', headers: { Origin: 'https://dudutal-dev.github.io' }, body: JSON.stringify(body) }), env); return { status: r.status, ...(await r.json()) }; };
  const cron = async (at) => { const got = []; const real = globalThis.fetch; globalThis.fetch = async (u, o) => { assert.ok(o.signal instanceof AbortSignal && o.redirect === 'manual'); got.push(u.split('/').pop()); if (u.endsWith('hang')) throw new DOMException('timeout', 'TimeoutError'); return new Response(null, { status: 201 }); }; let p; try { await worker.scheduled({ scheduledTime: +new Date(at) }, env, { waitUntil: (x) => { p = x; } }); await p; } finally { globalThis.fetch = real; } return got; };
  return { kv, env, call, cron };
}
const settings = { workout: { on: true, days: [0, 1, 2, 3, 4, 5, 6], time: '18:00' } }, AT = '2027-01-04T16:02:00Z';
test('רשומות פגומות מכל סוג לא עוצרות את שלוש האפליקציות', async () => {
  const { kv, env, call, cron } = await server();
  for (const [i, app] of ['lohem', 'studio', 'calisthenics'].entries()) assert.equal((await call('/subscribe', { id: ID(50 + i), app, subscription: sub(app), tz: 'Asia/Jerusalem', settings })).status, 200);
  assert.deepEqual(await cron(AT), ['lohem', 'studio', 'calisthenics']);
  const base = { subscription: sub('evil'), settings, sent: {} };   // נשמרו לפני התיקון, ולכן נכתבות ישירות לאחסון
  kv.set(`sub:${ID(1)}`, JSON.stringify({ ...base, tz: 'No/Where' })); kv.set(`sub:${ID(2)}`, '{לא json'); kv.set(`sub:${ID(3)}`, JSON.stringify({ ...base, tz: 'UTC', lastWorkout: 'garbage', settings: { workout: { on: true, days: 5 } } })); kv.set(`sub:${ID(4)}`, JSON.stringify({ ...base, tz: 'Asia/Jerusalem', subscription: sub('bad', { p256dh: 'AA', auth: 'AA' }) }));
  kv.set(`sub:${ID(5)}`, JSON.stringify({ ...base, tz: 'Asia/Jerusalem', subscription: sub('hang') })); kv.set(`sub:${ID(6)}`, JSON.stringify({ ...base, tz: 'Asia/Jerusalem', subscription: null })); kv.set(`sub:${ID(7)}`, JSON.stringify({ ...base, tz: 'Asia/Jerusalem', subscription: sub('full') })); env.full = true;
  kv.set(`sub:${ID(8)}`, JSON.stringify({ ...base, tz: 'Asia/Jerusalem', subscription: sub('huge'), settings: { water: { on: true, from: ':'.repeat(2e6) } } }));
  const got = await cron('2027-01-05T16:02:00Z'); assert.deepEqual(got.filter((x) => ['lohem', 'studio', 'calisthenics'].includes(x)), ['lohem', 'studio', 'calisthenics']); assert.ok(!got.includes('huge'));
  assert.equal((await call('/subscribe', { id: ID(10), subscription: sub('x'), settings: { a: 'x'.repeat(2e4) } })).status, 413); assert.ok(!kv.has(`sub:${ID(10)}`));
});
test('הרשמה ועדכון עם ערכים פגומים: נשמר ערך תקין', async () => {
  const { kv, call } = await server(), rec = () => JSON.parse(kv.get(`sub:${ID(9)}`));
  assert.equal((await call('/subscribe', { id: ID(9), subscription: sub('a'), tz: 'No/Where', lastWorkout: 'x', settings })).status, 200); assert.equal(rec().tz, 'Asia/Jerusalem'); assert.equal(rec().lastWorkout, null);
  await call('/update', { id: ID(9), tz: 'Europe/London', lastWorkout: AT }); assert.equal(rec().tz, 'Europe/London'); assert.equal(rec().lastWorkout, AT);
  await call('/update', { id: ID(9), lastWorkout: { a: 1 } }); assert.equal(rec().lastWorkout, AT); assert.equal(rec().tz, 'Europe/London'); await call('/ping', { id: ID(9), lastWorkout: 'x' }); assert.ok(Number.isFinite(Date.parse(rec().lastWorkout)));
});
test('שעון מקומי ותאריך פגום', () => { assert.ok(validTz('America/New_York')); assert.ok(!validTz('x/y')); assert.ok(!validTz({})); assert.deepEqual(localNow('x/y', new Date(AT)), localNow('Asia/Jerusalem', new Date(AT))); assert.equal(dueReminders({ tz: 'Asia/Jerusalem', settings, lastWorkout: 'x' }, new Date(AT)).length, 1); });
