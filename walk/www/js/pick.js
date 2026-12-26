// ההמלצה: לפי איך מגיעים, כמה זמן יש, השעה, ומה כבר הלכנו לאחרונה. טהור, נבדק ב-tests/pick.test.js
import { WALKS } from './data.js';
export const MOODS = [{ id: 'full', name: 'ראש מלא' }, { id: 'tired', name: 'עייפות' }, { id: 'calm', name: 'רוגע' }, { id: 'ask', name: 'יש לי שאלה' }, { id: 'move', name: 'בא לי לזוז' }];
const ORDER = { full: ['evening', 'steps', 'senses', 'forest'], tired: ['evening', 'easy_walk', 'gratitude', 'senses', 'forest'], calm: ['awe', 'metta', 'gratitude', 'forest'], ask: ['wish', 'decision'], move: ['brisk_walk', 'intervals_33', 'easy_walk'] };
const HOURS = { evening: (h) => h >= 17 || h < 3, forest: (h) => h >= 7 && h < 16 };
export function recommend(mood, time, log = [], hour = new Date().getHours()) {
  const near = (w) => w.choices.reduce((a, b) => (Math.abs(b - time) < Math.abs(a - time) ? b : a));
  const all = ORDER[mood].map((id) => WALKS.find((w) => w.id === id)).filter((w) => w && (!HOURS[w.id] || HOURS[w.id](hour))).map((walk, i) => {
    const minutes = near(walk), last = log.findIndex((x) => x.walk === walk.id);
    return { walk, minutes, cost: Math.abs(minutes - time) * (minutes > time ? 1.6 : 1) + i * 1.5 + (last === 0 ? 9 : last > 0 && last < 3 ? 4 : 0) };   // ארוך מדי גרוע מקצר מדי; מה שהלכנו עכשיו מחכה
  });
  return all.sort((a, b) => a.cost - b.cost)[0];
}
