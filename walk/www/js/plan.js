// מתכנן ההליכה: מקבל סוג, אורך, רמת ליווי וקול, ומחזיר ציר זמן מלא: שלבים, משפטים עם שניית התחלה, וקטעי מוזיקה.
// פונקציה טהורה בלי דפדפן, כדי שאפשר יהיה לבדוק את כל הצירופים (tests/plan.test.js).
// הכללים: .claude/skills/guided-walk-expert (guidance.md, music.md). משך כל משפט נמדד מההקלטה עצמה.

const NUM = { שתי: 2, שלוש: 3, ארבע: 4, חמש: 5, עשר: 10, עשרים: 20 };
// שקט שהקול הכריז עליו, בשניות ("שלוש דקות בשקט"). מה שהוכרז חייב להתקיים בפועל
export function announced(text) {
  if (text.includes('?') || text.includes('נצברו') || text.includes('כמה דקות')) return 0;
  if (!/בשקט|שקט|בלי שום משימה/.test(text)) return 0;
  const m = /(שתי|שלוש|ארבע|חמש|עשרים|עשר)?\s*(חצי דקה|דקות|דקה)(?![א-ת])/.exec(text);
  if (!m || (!m[1] && m[2] === 'דקות')) return 0;
  return m[2] === 'חצי דקה' ? 30 : (NUM[m[1]] || 1) * 60;
}
const hush = (t) => /בשקט|של שקט|עוד קצת שקט/.test(t);
const question = (t) => t.split('?')[0].split('.').pop().trim();

const CAP = { full: 110, light: 210, quiet: Infinity };       // ממוצע השקט בשלב שמעליו מוסיפים משפטי ליווי
const OPEN_GAP = 4, ASK_AGAIN = 4, MIN_GAP = 6, RECALL = 14, COUNT = /^(אחד|שניים|ושלושה)\./, STAND_MAX = 150;

export function buildPlan(walk, { minutes, level = 'full', voice = 'f' }, clips) {
  const total = minutes * 60;
  const item = (l) => { const id = l.by ? l.by[minutes] : l.id, c = clips[walk.role][id]; return { id, text: c.t, dur: c[voice], key: !!l.key }; };
  const stages = walk.stages.map((s, i) => ({ i, name: s.name, label: s.label || s.name, pace: s.pace, repeat: s.repeat || 0, core: s.lines.map(item), fill: (s.fill || []).map(item) }));
  const work = walk.family === 'walk';
  let len = walk.stages.map((s) => (total * s.pct) / 100);

  // מקטעים חוזרים: מספר שלם של סיבובים, והיתרה עוברת לשאר השלבים
  stages.forEach((s, i) => { if (s.repeat) { s.reps = Math.max(1, Math.round(len[i] / s.repeat)); len = fixOne(len, i, s.reps * s.repeat, total); } });
  if (!work) {
    if (stages[0].pace === 'stand' && len[0] > STAND_MAX) len = fixOne(len, 0, STAND_MAX, total);   // לא עומדים חמש דקות לפני היציאה
    for (const s of stages) s.items = pick(s, level, len[s.i], s.i === 0 || s.i === stages.length - 1);
    if (stages[0].pace === 'stand') len = fixOne(len, 0, Math.min(len[0], Math.max(45, stages[0].items.reduce((t, x) => t + x.dur + OPEN_GAP, 14))), total);   // אחרי ההסבר יוצאים, ולא מחכים בעמידה
    // שלב קצר מהשקט שהוכרז בו מקבל זמן מהשלבים האחרים
    for (let round = 0; round < 3; round++) for (const s of stages) {
      const need = s.items.reduce((t, x, k) => t + x.dur + (announced(x.text) || (k ? MIN_GAP : MIN_GAP + 3)), 6);
      if (len[s.i] < need) len = fixOne(len, s.i, need, total);
    }
  }
  let at = 0; stages.forEach((s, i) => { s.start = at; at += len[i]; s.end = i === stages.length - 1 ? total : at; });

  const events = work ? workEvents(walk, stages, total, level, (id) => ({ id, text: clips[walk.role][id].t, dur: clips[walk.role][id][voice] })) : stages.flatMap((s) => contentEvents(s, stages.length));
  events.sort((a, b) => a.t - b.t);
  for (let k = 1; k < events.length; k++) { const p = events[k - 1]; events[k].t = Math.max(events[k].t, p.t + p.dur + 1.5); }
  const over = events.length ? events.at(-1).t + events.at(-1).dur + 1 - total : 0;
  if (over > 0) events.at(-1).t = Math.max(events.length > 1 ? events.at(-2).t + events.at(-2).dur + 1 : 0, events.at(-1).t - over);
  const segments = segs(stages);
  return { id: walk.id, total, minutes, level, voice, work, km: work && walk.id === 'easy_walk' ? stages[1].core[0] : null, stages: stages.map(({ core, fill, items, ...s }) => s), events, segments, music: musicCues(walk, segments, total) };
}
// קובע לשלב אחד אורך מדויק ומחלק את ההפרש בין האחרים לפי גודלם
function fixOne(len, i, v, total) { const rest = total - len[i], left = total - v; return len.map((x, j) => (j === i ? v : (x * left) / rest)); }

// בחירת המשפטים לפי רמת הליווי. "כמעט בשקט": פתיחה, משפטי מפתח וסיום
function pick(s, level, len, edge) {
  let out = level === 'quiet' && !edge ? s.core.filter((x, k) => x.key || k === 0) : [...s.core];
  const pool = [...s.fill], gap = () => (len - out.reduce((t, x) => t + x.dur, 0)) / out.length;
  const extra = [];
  while (pool.length && (len - [...out, ...extra].reduce((t, x) => t + x.dur, 0)) / (out.length + extra.length) > CAP[level]) extra.push(pool.shift());
  if (!extra.length || !gap()) return out;
  // הוספה אחרי משפטי הליבה, לפני הכרזה על שקט, ולא בין שאלה לחזרה עליה
  const cut = out.findIndex((x) => hush(x.text)), head = cut < 0 ? out : out.slice(0, cut), tail = cut < 0 ? [] : out.slice(cut);
  const slots = [...extra];
  const res = []; head.forEach((x, k) => {
    res.push(x);
    const again = head[k + 1] && question(head[k + 1].text) === question(x.text) && x.text.includes('?');
    const due = Math.round(((k + 1) * extra.length) / Math.max(1, head.length));
    while (!again && extra.length - slots.length < due) res.push(slots.shift());
  });
  return [...res, ...slots, ...tail];
}

// הליכות תוכן: פתיחה צפופה, שקט ארוך יותר אחרי שאלה, שקט מוכרז לפי מה שנאמר, והמשפט האחרון בסוף
function contentEvents(s, n) {
  const it = s.items, last = s.i === n - 1, len = s.end - s.start, lead = s.i === 0 ? 1 : 3;
  const fix = {};
  it.forEach((x, k) => {
    const nx = it[k + 1], a = announced(x.text);
    if (nx && x.text.includes('?') && question(nx.text) === question(x.text)) fix[k] = ASK_AGAIN;
    else if (a) fix[k] = a;
    else if (nx && COUNT.test(nx.text) && !/^שלום/.test(x.text) || COUNT.test(x.text) && nx) fix[k] = RECALL;   // נזכרים בדבר אחד: צריך זמן בין "אחד" ל"שניים"
    else if (s.i === 0 && nx) fix[k] = OPEN_GAP;
    else if (last && !nx) fix[k] = 6;
  });
  const talk = it.reduce((t, x) => t + x.dur, 0), free = Math.max(0, len - lead - talk), sum = Object.values(fix).reduce((a, b) => a + b, 0);
  const open = it.map((x, k) => k).filter((k) => !(k in fix)), w = (k) => (it[k].text.includes('?') ? 2 : 1), W = open.reduce((t, k) => t + w(k), 0), rest = free - sum;
  const scale = rest < 0 ? free / sum : 1;
  let t = s.start + lead; const out = [];
  it.forEach((x, k) => { out.push({ t, ...x, stage: s.i }); t += x.dur + (k in fix ? fix[k] * scale : (Math.max(0, rest) * w(k)) / W); });
  if (last && it.length) out.at(-1).t = Math.max(out.at(-1).t, s.end - it.at(-1).dur - 6);
  return out;
}

// הליכות אימון: משפטים קבועים לפי הזמן
function workEvents(walk, stages, total, level, clip) {
  const [a, b, c] = stages, ev = [], quiet = level === 'quiet', light = level === 'light';
  const put = (t, x, s, extra = {}) => { if (x) ev.push({ t, ...x, stage: s.i, ...extra }); return x ? t + x.dur : t; };
  const before = (end, x, s, extra) => put(end - x.dur - 0.5, x, s, extra);
  if (walk.id === 'intervals_33') {
    const L = walk.lines, by = (k) => L[k] && clip(L[k]);
    let t = 1; for (const x of [a.core[0], by('rounds' + b.reps), a.core.at(-2)]) t = put(t, x, a) + 2;
    if (a.end - 62 > t) before(a.end - 55, a.core.at(-1), a);
    for (let r = 1; r <= b.reps; r++) {
      const s0 = b.start + (r - 1) * b.repeat, half = s0 + b.repeat / 2, lastR = r === b.reps;
      before(s0, by('go'), r === 1 ? a : b, { must: true });
      let q = s0 + 2; if (r > 1) q = put(q, by(lastR ? 'roundLast' : 'round' + r), b) + 2;
      if (!quiet) { put(s0 + 40, by(['fast1', 'fast2', 'fast3'][(r - 1) % 3]), b); if (!light) put(s0 + 85, by(['fast2', 'fast3', 'fast1'][(r - 1) % 3]), b); }
      before(half - 58, by('minute'), b, { must: true });
      put(half + 1, by(['slow1', 'slow2', 'slow3'][(r - 1) % 3]), b, { must: true });
      if (!quiet && r === 1) put(half + 80, by('breath'), b);
      if (!quiet && b.reps % 2 === 0 && r === b.reps / 2) put(half + 110, by('halfway'), b);
    }
    put(c.start + 2, c.core[0], c); put(c.start + 25, by('fastSum' + b.reps * 3), c);
    before(total - 3, c.core.at(-1), c);
    return ev;
  }
  if (walk.id === 'brisk_walk') {
    let t = put(1, a.core[0], a) + 2; put(t, a.core[1], a);
    if (!quiet) put(a.end * 0.4, a.core[2], a);
    put(a.end * 0.72, a.core[3], a);
    put(b.start + 2, b.core[0], b, { must: true });
    if (!quiet) put(b.start + 75, b.core[1], b);
    put((b.start + b.end) / 2, b.core[2], b);
    if (!quiet) put(b.start + (b.end - b.start) * 0.66, b.core[3], b);
    before(b.end - 119, b.core[4], b);
    if (b.end - b.start > 1100 && !quiet) before(b.end - 299, b.fill[3], b);
    spread(put, b, b.fill.slice(0, 3), level, ev);
    put(c.start + 2, c.core[0], c, { must: true }); if (!quiet) put(c.start + 45, c.core[1], c);
    before(total - 3, c.core[2], c);
    return ev;
  }
  // הליכה קלה. "קילומטר אחד" נאמר כשה-GPS מודד קילומטר, ולא לפי הזמן
  let t = 1; for (const x of a.core) t = put(t, x, a) + 2;
  put(total / 2, b.core[1], b);
  if (total >= 1800) before(total - 600, b.core[2], b);
  spread(put, { ...b, start: 0 }, b.fill, level, ev);
  put(c.start + 2, c.core[0], c); before(total - 3, c.core[1], c);
  return ev;
}
// משפטי ליווי במרווחים קבועים, רק במקום שיש בו לפחות דקה וחצי של שקט מכל צד; אותו משפט לא חוזר בתוך עשרים דקות
function spread(put, s, pool, level, ev) {
  if (level === 'quiet' || !pool.length) return;
  const every = level === 'full' ? 300 : 540, used = {}; let k = 0;
  for (let t = s.start + every; t < s.end - 150; t += every) {
    if (ev.some((e) => Math.abs(e.t - t) < 90)) continue;
    for (let j = 0; j < pool.length; j++) { const x = pool[(k + j) % pool.length]; if (used[x.id] === undefined || t - used[x.id] >= 1200) { put(t, x, s); used[x.id] = t; k += j + 1; break; } }
  }
}

// מקטעים למסך החי ולמוזיקה: כל שלב הוא מקטע, ושלב אינטרוולים מתחלק למהיר ואיטי
function segs(stages) {
  const out = [];
  for (const s of stages) {
    if (!s.reps) { out.push({ start: s.start, end: s.end, stage: s.i, label: s.label, pace: s.pace }); continue; }
    for (let r = 0; r < s.reps; r++) for (const fast of [true, false]) { const st = s.start + r * s.repeat + (fast ? 0 : s.repeat / 2); out.push({ start: st, end: st + s.repeat / 2, stage: s.i, label: fast ? 'מהר' : 'לאט', pace: fast ? 'fast' : 'natural', rep: r + 1, reps: s.reps }); }
  }
  return out;
}
const HOT = new Set(['brisk', 'fast']);
function musicCues(walk, segments, total) {
  const out = [];
  for (const g of segments) {
    const tag = HOT.has(g.pace) && walk.music.hot ? 'hot' : 'base', p = out.at(-1);
    if (p && p.tag === tag) p.end = g.end; else out.push({ start: g.start, end: g.end, tag });
  }
  if (out.length) out.at(-1).end = total;
  return out;
}
