import test from 'node:test'; import assert from 'node:assert/strict';
import { paceEngine } from '../www/js/pace.js';
// הולך מדומה: מהירות בקמ״ש לפי זמן, ורעש מיקום
function walk(speed, { len = 1800, warm = 300, noise = 0, usual = null, ok = () => true, per = false } = {}) {
  const p = paceEngine({ usual }), said = []; let d = 0, seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5) * 2;
  p.enter({ work: 'warm', len: warm, block: 0 }, 0);
  for (let t = 1; t < len; t++) { if (t === warm) p.enter({ work: 'fast', len: len - warm, block: 1, per }, t); d += speed(t) / 3.6; const k = p.tick(t, d + rnd() * noise, ok(t), true); if (k) said.push([t, k]); }
  return { said, p };
}
test('מי שמחזיק את הקצב שומע רק אישור אחד', () => { for (const n of [0, 5, 8]) { const { said } = walk((t) => (t < 300 ? 4.8 : 5.8), { noise: n }); assert.deepEqual(said.map((x) => x[1]), ['good'], `רעש ${n}`); } });
test('החימום מכייל את הקצב הרגיל', () => { const { p } = walk((t) => (t < 300 ? 4.4 : 5.4)); assert.ok(Math.abs(p.usual - 4.4) < 0.15, p.usual); });
test('מי שלא מגביר: שתי הצעות לכל היותר, ואז היעד יורד ולא מעירים שוב', () => { const { said } = walk(() => 4.8); const k = said.map((x) => x[1]); assert.deepEqual(k.filter((x) => x.startsWith('up')), ['up1', 'up2']); assert.equal(k.filter((x) => x === 'lower').length, 1); assert.ok(k.indexOf('lower') > k.indexOf('up2')); assert.ok(said[1][0] - said[0][0] >= 180); });
test('ירידה חדה היא לא "תגביר"', () => { const { said } = walk((t) => (t < 300 ? 4.8 : t < 700 ? 5.8 : 3)); const at = said.findIndex((x) => x[1] === 'drop'); assert.ok(at >= 0, JSON.stringify(said)); assert.ok(!said.slice(at).some((x) => x[1].startsWith('up'))); });
test('הולכים לאט לא מקבלים תיקוני קצב', () => { const { said } = walk(() => 2.2); assert.deepEqual(said, []); });
test('בלי GPS: משפט אחד, ואחר כך שקט', () => { const { said, p } = walk(() => 5, { ok: () => false }); assert.deepEqual(said.map((x) => x[1]), ['nogps']); assert.equal(p.word, 'לפי ההרגשה'); });
test('עמידה ברמזור לא גוררת "תגביר"', () => { const { said } = walk((t) => (t < 300 ? 4.8 : t > 800 && t < 860 ? 0 : 5.8)); assert.ok(!said.some((x) => x[1].startsWith('up') || x[1] === 'drop'), JSON.stringify(said)); });
test('לא יותר מחמש תגובות בהליכה', () => { const { said } = walk((t) => (t < 300 ? 4.8 : (t / 200) % 2 < 1 ? 4.3 : 8), { len: 3600 }); assert.ok(said.length <= 5, said.length); });
