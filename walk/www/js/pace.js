// מנוע הקצב: מתי אומרים להגביר, מתי לשחרר, ומתי שותקים. הספים: guided-walk-expert/references/pace-engine.md
// מקבל מרחק מצטבר מה-GPS פעם בשנייה, ומחזיר לכל היותר שם של משפט אחד. טהור, בלי דפדפן (tests/pace.test.js).
export const MODES = {
  brisk: { win: 90, slow: 0.12, fast: 0.18, clear: 0.06, skip: 90, hold: 30, gap: 180, up: 2, down: 1 },
  briskSlow: { win: 120, slow: 0.15, fast: 0.2, clear: 0.08, skip: 120, hold: 30, gap: 180, up: 1, down: 1 },   // יעד 3–4.5 קמ״ש
  iwtFast: { win: 45, slow: 0.12, fast: null, clear: 0.06, skip: 45, hold: 15, gap: 0, up: 1, down: 0 },
  iwtSlow: { win: 45, slow: null, fast: 0.15, clear: 0.08, skip: 45, hold: 20, gap: 0, up: 0, down: 1 },
};
export function paceEngine({ usual = null } = {}) {
  let hist = [], seg = null, segAt = 0, off = 0, side = null, lastSay = -1e9, ups = 0, downs = 0, total = 0, praised = false, lowered = false, noGps = 0, toldGps = false, dropFor = 0, noUp = false, standing = false;
  let warm = [], own = usual;
  const avg = (t, win) => { const a = hist.find((x) => x.t >= t - win); const b = hist.at(-1); return a && b && b.t - a.t >= win * 0.8 ? ((b.d - a.d) / (b.t - a.t)) * 3.6 : null; };
  return {
    // seg: { key, pace, work, len } — מתחלף בכל מקטע
    enter(s, t) { seg = s; segAt = t; off = 0; side = null; hist = []; dropFor = 0; if (s.block !== this.block) { this.block = s.block; ups = downs = 0; } else if (s.per) { ups = downs = 0; } },
    reset(t) { hist = []; segAt = Math.max(segAt, t - 60); off = 0; side = null; },   // אחרי עצירה או חזרה מרקע
    get usual() { return own; },
    get target() { return own && seg && (seg.work === 'fast' ? Math.min(own * 1.22, 7.2) * this.k : own); },
    k: 1, word: null, block: null,
    // t: שניות מתחילת ההליכה; d: מרחק במטרים; ok: יש מדידה טובה; free: מותר לדבר עכשיו
    tick(t, d, ok, free) {
      if (!seg) return null;
      if (!ok) { noGps++; this.word = 'לפי ההרגשה'; if (noGps > 75 && !toldGps && free && seg.work === 'fast') { toldGps = true; return 'nogps'; } if (noGps > 10) { hist = []; off = 0; } return null; }
      noGps = 0; hist.push({ t, d }); while (hist.length > 2 && t - hist[0].t > 130) hist.shift();
      if (seg.work === 'warm') {   // החימום הוא גם הכיול: הקצב הרגיל נמדד אחרי הדקה הראשונה
        this.word = null; if (t - segAt > 60) { warm.push({ t, d }); const a = warm[0]; if (t - a.t >= 90) { const v = ((d - a.d) / (t - a.t)) * 3.6; if (v > 2 && v < 7.2) own = usual ? usual * 0.5 + v * 0.5 : v; } }
        return null;
      }
      if (seg.work !== 'fast' && seg.work !== 'easy') { this.word = null; return null; }
      if (!own) { this.word = 'לפי ההרגשה'; return null; }
      const v15 = avg(t, 15);   // עמידה (רמזור, שרוך): לא נספרת בממוצע, והמדידה מתחילה מחדש כשחוזרים ללכת
      if (v15 != null && v15 < 1) standing = true; else if (standing && v15 > 2.2) { standing = false; this.reset(t); }
      if (standing) { this.word = null; off = 0; dropFor = 0; return null; }
      const tgt = this.target;
      if (tgt < 3) { this.word = 'לפי ההרגשה'; return null; }   // הולכים לאט: בלי תיקוני קצב, המדידה לא מספיק טובה
      const M = seg.per ? (seg.work === 'fast' ? MODES.iwtFast : MODES.iwtSlow) : tgt >= 4.5 ? MODES.brisk : MODES.briskSlow;
      const v = avg(t, M.win); if (v == null || t - segAt < M.skip) { this.word = null; return null; }
      if (v < 1.8) { off = 0; return null; }
      const r = v / tgt - 1; let want = null;
      if (M.slow != null && r < -(side === 'up' ? M.clear : M.slow)) want = 'up'; else if (M.fast != null && r > (side === 'down' ? M.clear : M.fast)) want = 'down';
      off = want && want === side ? off + 1 : want ? 1 : 0; side = want;
      this.word = want === 'up' ? 'אפשר יותר' : want === 'down' ? 'אפשר לשחרר' : 'בטווח';
      if (seg.work === 'fast' && v < own * 0.75) dropFor++; else dropFor = 0;   // ירידה חדה: עייפות או כאב, לא מבקשים להגביר
      if (!free || t - lastSay < Math.max(M.gap, 40) || t > segAt + seg.len - 20 || total >= 5) return null;
      const say = (k) => { lastSay = t; total++; off = 0; return k; };
      if (dropFor >= 45 && !noUp) { noUp = true; this.k = Math.max(0.6, v / (own * 1.22)); return say('drop'); }
      if (want === 'up' && off >= M.hold && !noUp) {
        if (ups < M.up) { ups++; return say(ups === 1 ? 'up1' : 'up2'); }
        if (!seg.per && !lowered) { lowered = true; noUp = true; this.k = v / (own * 1.22); return say('lower'); }   // אחרי שתי פניות משנים את היעד, לא את האדם
      }
      if (want === 'down' && off >= M.hold && downs < M.down && (seg.per || t - segAt < seg.len / 2)) { downs++; return say(seg.per ? 'easy' : 'down1'); }
      if (!want && !praised && !seg.per && t - segAt > M.skip + 90) { praised = true; return say('good'); }
      return null;
    },
  };
}
