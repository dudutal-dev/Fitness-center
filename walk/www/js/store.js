// הכול נשמר בטלפון בלבד: הגדרות, יומן ההליכות, והליכה שנקטעה באמצע.
const KEY = 'kolhaderech_v1', LIVE = 'kolhaderech_live';
const BASE = { voice: null, level: 'full', sets: {}, minutes: {}, gps: true, usual: null, log: [], time: 20 };
let mem = null;
const read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
export function state() { if (!mem) { const s = read(KEY); mem = { ...BASE, ...(s && typeof s === 'object' && !Array.isArray(s) ? s : {}) }; if (!Array.isArray(mem.log)) mem.log = []; } return mem; }
export function save(p = {}) { Object.assign(state(), p); return write(KEY, mem); }
export function addWalk(w) { const s = state(); s.log.unshift(w); if (!save()) { s.log.slice(30).forEach((x) => delete x.route); save(); } return w; }   // האחסון מלא: מוותרים על מסלולים ישנים, לא על המשפטים
export function dropWalk(at) { save({ log: state().log.filter((w) => w.at !== at) }); }
export const live = { get: () => { const l = read(LIVE); return l && Date.now() - l.at < 90 * 60000 ? l : null; }, set: (l) => write(LIVE, { ...l, at: Date.now() }), clear: () => { try { localStorage.removeItem(LIVE); } catch { /* */ } } };
export function wipe() { mem = { ...BASE, sets: {}, minutes: {}, log: [] }; try { localStorage.removeItem(KEY); localStorage.removeItem(LIVE); } catch { /* */ } }
