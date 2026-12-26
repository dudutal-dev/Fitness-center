import test from 'node:test'; import assert from 'node:assert/strict';
import { MOODS, recommend } from '../www/js/pick.js';
test('לכל מצב, זמן ושעה יש המלצה קרובה לזמן שיש', () => { for (const m of MOODS) for (const t of [10, 15, 20, 30, 45, 60]) for (let h = 0; h < 24; h++) { const r = recommend(m.id, t, [], h); assert.ok(r && r.walk.choices.includes(r.minutes)); assert.ok(r.minutes - t <= 8, `${m.id} ${t} ${r.walk.id} ${r.minutes}`); } });
test('יער רק ביום, סוף היום רק בערב', () => { for (const m of MOODS) for (const t of [10, 15, 30, 45, 60]) { assert.notEqual(recommend(m.id, t, [], 21).walk.id, 'forest'); assert.notEqual(recommend(m.id, t, [], 9).walk.id, 'evening'); } });
test('מה שהלכנו עכשיו לא מוצע שוב מיד, כשיש חלופה', () => { const a = recommend('calm', 20, [], 12), b = recommend('calm', 20, [{ walk: a.walk.id }], 12); assert.notEqual(a.walk.id, b.walk.id); });
