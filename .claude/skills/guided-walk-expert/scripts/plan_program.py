#!/usr/bin/env python3
"""בונה מסלול לקראת יעד: לוח, אורך, מוזיקה, שאלת פתיחה ומה רושמים.

  plan_program.py --list
  plan_program.py vision_year --start 2027-01-03 --per-week 2 --minutes 30 --goal "לעבור לעבודה עצמאית"
  plan_program.py vision_year --progress progress.json     # {"done": 3, "last": "2027-01-12", "step": "missed", "missed_in_row": 2, "today": "2027-01-20"}
"""
import argparse, datetime as dt, json, pathlib, sys
A = pathlib.Path(__file__).resolve().parent.parent / 'assets'
load = lambda n: json.loads((A / n).read_text(encoding='utf-8'))
DAY = ['שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת', 'ראשון']


def build(p, types, rules, start, per_week=None, minutes=None, done=0, days=None, extra=None):
    pw = per_week or p.get('per_week') or rules['per_week_default']; gaps = {1: [7], 2: [3, 4], 3: [2, 2, 3]}[pw]
    def fit(d):   # ליום הקרוב מהימים שנבחרו
        while days and DAY[d.weekday()] not in days: d += dt.timedelta(days=1)
        return d
    walks = [(i, w) for i, w in enumerate(w for w in p['walks'] for _ in range(w.get('repeat', 1))) if i >= done]; day, out = fit(start), []
    if extra: walks.insert(0, (None, extra))
    for k, (i, w) in enumerate(walks):
        t = types[w['type']]; m = t['minutes']; want = w.get('minutes') or minutes or p.get('minutes') or m['default']
        out.append(dict(n='+' if i is None else i + 1, date=day.isoformat(), day=DAY[day.weekday()], type=t['id'], walk=t['name'], title=w['title'], focus=w['focus'],
                        minutes=min(max(want, m['min']), m['max']), music_set=(done + k) % 3 + 1, ask_first=w.get('check'), say_after_opening=w.get('bridge'), write_after=w.get('note')))
        day = fit(day + dt.timedelta(days=1 if days else gaps[k % len(gaps)]))
    f, z = p.get('follow_up'), p.get('final'); last = dt.date.fromisoformat(out[-1]['date']) if out else start
    follow = [dict(date=fit(last + dt.timedelta(days=f['every_days'] * (k + 1))).isoformat(), **{x: f[x] for x in ('type', 'title', 'minutes', 'check')}) for k in range(f['times'])] if f else []
    if z and not done: follow = [x for x in follow if x['date'] < (start + dt.timedelta(days=z['after_days'] - 10)).isoformat()] + [dict(date=fit(start + dt.timedelta(days=z['after_days'])).isoformat(), **{x: z[x] for x in ('type', 'title', 'minutes', 'check')})]
    return out, follow


def detour(pr, rules):
    """הליכה שנכנסת לפני הבאה בתור: חזרה אחרי הפסקה, או המכשול כשאותו צעד לא קרה פעמיים."""
    if pr.get('today') and pr.get('last') and (dt.date.fromisoformat(pr['today']) - dt.date.fromisoformat(pr['last'])).days > rules['missed_days_restart']:
        return dict(type='review', title='חוזרים', focus='המשפט האחרון, ומה נכון עכשיו', minutes=15, check='מה מהמשפט הזה עדיין נכון?', note='רשות', bridge='היה רווח, וזה בסדר. ממשיכים מאיפה שהיינו.')
    if pr.get('step') == 'missed' and pr.get('missed_in_row', 1) >= rules['same_step_missed']:
        return dict(type='wish', title='מה מפריע', focus='המכשול שחזר פעמיים, וצעד קטן בחצי', check='מה הפריע?', note='אם... אז...', bridge='הצעד עוד לא קרה. היום מסתכלים על מה שעומד בדרך.')


def adapt(pr, rules):
    """מה המערכת משנה לפי מה שקרה. בלי ציון ובלי נזיפה."""
    tips, gap = [], (dt.date.fromisoformat(pr['today']) - dt.date.fromisoformat(pr['last'])).days if pr.get('today') and pr.get('last') else 0
    if gap > rules['missed_days_restart']: tips.append(f'עברו {gap} ימים: קודם הליכת חזרה קצרה (10–15 דקות) עם המשפט האחרון, ואז ממשיכים מאותו מקום. לא מתחילים מחדש.')
    if pr.get('step') == 'missed' and pr.get('missed_in_row', 1) >= rules['same_step_missed']: tips.append('אותו צעד לא קרה פעמיים: ההליכה הבאה היא "משאלה אחת" על המכשול, והצעד קטן בחצי.')
    elif pr.get('step') == 'missed': tips.append('הצעד לא קרה: שואלים מה הפריע, ומשאירים או מקטינים. לא מוסיפים צעד חדש.')
    if pr.get('step') == 'done': tips.append('הצעד קרה: שואלים מה עזר, ואז הצעד הבא.')
    if pr.get('goal_changed'): tips.append('היעד השתנה: זה חלק מהדרך. כותבים משפט חדש ושומרים את הישן ליד.')
    return tips


if __name__ == '__main__':
    a = argparse.ArgumentParser(); a.add_argument('id', nargs='?'); a.add_argument('--list', action='store_true'); a.add_argument('--start'); a.add_argument('--per-week', type=int, choices=[1, 2, 3]); a.add_argument('--minutes', type=int)
    a.add_argument('--goal'); a.add_argument('--days', help='ימים קבועים, למשל ראשון,רביעי'); a.add_argument('--progress'); a.add_argument('--json', action='store_true'); a = a.parse_args()
    D = load('programs.json'); types = {t['id']: t for t in load('catalog.json')['types']}
    if a.list or not a.id:
        for p in D['programs']: print(f"{p['id']:<14} {p['name']} · {sum(w.get('repeat', 1) for w in p['walks'])} הליכות")
        sys.exit()
    p = next((x for x in D['programs'] if x['id'] == a.id), None) or sys.exit('מסלול לא מוכר: --list')
    pr = json.loads(pathlib.Path(a.progress).read_text(encoding='utf-8')) if a.progress else {}
    start = dt.date.fromisoformat(a.start or pr.get('today') or dt.date.today().isoformat())
    w, f = build(p, types, D['rules'], start, a.per_week, a.minutes, pr.get('done', 0), a.days.split(',') if a.days else None, detour(pr, D['rules']) if p['goal_prompt'] else None); tips = adapt(pr, D['rules'])
    if a.json: print(json.dumps(dict(id=p['id'], name=p['name'], goal=a.goal, walks=w, follow_up=f, adapt=tips), ensure_ascii=False, indent=1)); sys.exit()
    print(f"# {p['name']}\n" + (f'היעד: {a.goal}\n' if a.goal else f"לשאול: {p['goal_prompt']}\n" if p['goal_prompt'] else '') + f"רק הליכה אחת? {p['single_ok']}\n")
    for t in tips: print('← ' + t)
    if not w: print('כל ההליכות במסלול בוצעו. מציגים את המשפט הראשון ליד האחרון, ושואלים: בדיקה חודשית, יעד חדש, או די.')
    if w: print('| # | יום | הליכה | על מה | דקות | סט מוזיקה | לפני: שואלים | אחרי: רושמים |\n|---|---|---|---|---|---|---|---|')
    for r in w: print(f"| {r['n']} | {r['day']} {r['date'][8:]}.{r['date'][5:7]} | {r['title']} (`{r['type']}`) | {r['focus']} | {r['minutes']} | {r['music_set']} | {r['ask_first'] or '—'} | {r['write_after'] or 'רשות'} |")
    b = [f"{r['n']}. {r['say_after_opening']}" for r in w if r['say_after_opening']]
    if b: print('\nמשפט גשר, נאמר מיד אחרי הפתיחה ומחבר את התסריט הכללי ליעד:\n' + '\n'.join(b))
    if f: print(f"\nאחר כך: {f[0]['title']}, {sum(x['title'] == f[0]['title'] for x in f)} פעמים, כל {p['follow_up']['every_days']} יום, {f[0]['minutes']} דקות. \"{f[0]['check']}\"" + (f"\nובסוף: {f[-1]['title']}, {f[-1]['date']}, {f[-1]['minutes']} דקות. \"{f[-1]['check']}\"" if f[-1]['title'] != f[0]['title'] else ''))
