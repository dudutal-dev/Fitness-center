#!/usr/bin/env python3
"""בונה תוכנית מלאה להליכה או לריצה מודרכת מתוך assets/catalog.json.

  python plan_walk.py --list
  python plan_walk.py awe --minutes 30 --level full
  python plan_walk.py brisk_walk --minutes 35 --usual 4.8 --fast 6.0   # קמ"ש, מהליכת הכיול
  python plan_walk.py wish --json
  python plan_walk.py future_self --minutes 30 --script      # המילים עצמן, עם השקט המחושב אחרי כל קטע
"""
import argparse, json, pathlib, re, sys

CAT = pathlib.Path(__file__).resolve().parent.parent / 'assets' / 'catalog.json'
mmss = lambda s: f'{int(s) // 60}:{int(s) % 60:02d}'
rng = lambda a, u='': (f'{a[0]:g}' if a[0] == a[1] else f'{a[0]:g} עד {a[1]:g}') + u


def pace_kmh(key, usual, fast):
    """טווח מהירות אישי. זריז = הרגיל + שני שלישים מההפרש אל המהיר; נמרץ = המהיר."""
    if usual is None: return None
    fast = fast or usual * 1.3
    mid = usual + (fast - usual) * 2 / 3
    return {'stand': (0, 0), 'very_slow': (usual * .25, usual * .5), 'slow': (usual * .85, usual * .95), 'natural': (usual * .95, usual * 1.08),
            'brisk': (mid * .95, min(mid * 1.05, 7.0)), 'power': (fast * .97, min(max(fast, fast * 1.05), 7.2)), 'intervals': (usual * .9, min(fast * 1.03, 7.2))}.get(key)


def plan(cat, tid, minutes=None, level='full', usual=None, fast=None):
    t = next((x for x in cat['types'] if x['id'] == tid), None)
    if t is None: raise SystemExit(f'סוג לא מוכר: {tid}. הרשימה: --list')
    m = minutes or t['minutes']['default']; warn = []
    if not t['minutes']['min'] <= m <= t['minutes']['max']:
        warn.append(f"האורך מחוץ לטווח המומלץ ({t['minutes']['min']}–{t['minutes']['max']} דקות)")
    share = min(40, t['talk30'] * (30 / m) ** cat['talk_length_exponent']) * cat['talk_levels'][level] / 100
    total, v = m * 60, t['voice']; net = sum(v['wpm_with_pauses']) / 2
    talk_total, at, rows = total * share, 0, []
    dur_of = {i: total * s['pct'] / 100 for i, s in enumerate(t['stages'])}; reps = {}
    for i, s in enumerate(t['stages']):   # מקטעים חוזרים: מספר שלם של חזרות, והיתרה עוברת לשאר השלבים
        if s.get('repeat_s'):
            reps[i] = max(1, round(dur_of[i] / s['repeat_s'])); rest = total - reps[i] * s['repeat_s']; other = total - dur_of[i]
            dur_of = {j: (reps[i] * s['repeat_s'] if j == i else d * rest / other) for j, d in dur_of.items()}
    for i, s in enumerate(t['stages']):
        dur = dur_of[i]; talk = min(talk_total * s['talk'] / 100, dur * .75); words = talk * net / 60
        size = 20 if t['family'] not in ('walk', 'run') else 9   # מילים בקטע דיבור אחד
        blocks = max(1, round(words / size))
        rows.append(dict(name=(f'{reps[i]} × ' if i in reps else '') + s['name'], start=round(at), end=round(at + dur), pace=s['pace'], pace_he=cat['paces'][s['pace']]['he'],
                         kmh=pace_kmh(s['pace'], usual, fast), talk_s=round(talk), words=round(words), blocks=blocks,
                         mean_silence_s=round((dur - talk) / blocks), say=s['say']))
        at += dur
    cap = v['silence_between_blocks_s'][1] if isinstance(v['silence_between_blocks_s'], list) else None
    if cap and any(r['mean_silence_s'] > cap * 1.25 for r in rows): warn.append(f'יש שלב עם שקט ארוך מ-{cap:g} ש׳: להכריז עליו לפני, ולחלק אותו בפעמון או במשפט אחד')
    if t['rating'] == 'amber': warn.append('סוג "כתום": חובה מסך סינון לפני, וחלופה קלה (references/evidence-safety.md)')
    if fast and fast > 7.2: warn.append('מעל 7.2 קמ"ש רוב האנשים עוברים לריצה; מציעים ריצה קלה ולא דוחפים הליכה')
    return dict(id=tid, name=t['name'], term=t['term'], family=cat['families'][t['family']], minutes=m, choices=t['minutes'], level=level, talk_share=round(sum(r['talk_s'] for r in rows) / total, 3),
                words=sum(r['words'] for r in rows), voice=v, tone=t['tone'], pace_mode=cat['pace_modes'][t['pace_mode']], speed_up=t['speed_up'], slow_down=t['slow_down'],
                music=cat['music'][t['music']], avoid=t['avoid'], evidence=cat['evidence_labels'][t['evidence']], stages=rows, warnings=warn)


def show(p):
    v, o = p['voice'], []
    o += [f"# {p['name']} · {p['minutes']} דקות", f"{p['family']} · {p['term']}", '', f"**אורך:** מומלץ {p['choices']['default']}; לבחירה {', '.join(map(str, p['choices']['choices']))} דקות",
          f"**דיבור:** {p['talk_share']:.0%} מהזמן, כ-{p['words']} מילים בעברית (רמה: {p['level']})",
          f"**קול:** {v['default_voice']} (חלופה: {v['alt_voice']}), נשמע/ת בגיל {v['apparent_age']}. {v['timbre']}.", f"**טונציה:** {p['tone']}. לאורך הדרך: {v['tone_arc']}.",
          f"**קצב דיבור:** {rng(v['wpm_voicing'])} מילים בדקה בזמן דיבור ({rng(v['wpm_with_pauses'])} עם הפסקות); הפסקה בין משפטים {rng(v['pause_in_block_s'])} ש׳; גובה {rng(v['pitch_shift_semitones'])} חצאי טון מהרגיל של הקול; טווח {rng(v['pitch_range_semitones'])}.",
          f"**הפקה:** {v['tts_tags']} · stability {v['stability']} · similarity {v['similarity']}",
          f"**מוזיקה:** {p['music']['he']}" + (f" ({p['music']['bpm'][0]}–{p['music']['bpm'][1]} BPM)" if p['music']['bpm'] else '') + f". {p['music']['spec']}.",
          f"**הכוונת קצב:** {p['pace_mode']['he']}." + (f" להגביר: {p['speed_up']}." if p['speed_up'].strip('—') else '') + (f" להאט: {p['slow_down']}." if p['slow_down'].strip('—') else ''),
          f"**לא:** {p['avoid']}" if p['avoid'] else '', '', '| זמן | שלב | קצב הליכה | דיבור | מילים / קטעים | שקט ממוצע | מה הקול עושה |', '|---|---|---|---|---|---|---|']
    for r in p['stages']:
        k = f" ({r['kmh'][0]:.1f}–{r['kmh'][1]:.1f} קמ״ש)" if r['kmh'] and r['kmh'][1] else ''
        o.append(f"| {mmss(r['start'])}–{mmss(r['end'])} | {r['name']} | {r['pace_he']}{k} | {r['talk_s']} ש׳ | {r['words']} / {r['blocks']} | {r['mean_silence_s']} ש׳ | {r['say']} |")
    o += ['', f"**בסיס:** {p['evidence']}."] + [f'⚠ {w}' for w in p['warnings']]
    return '\n'.join(o)


WORK = {t['id'] for t in json.loads(CAT.read_text(encoding='utf-8'))['types'] if t['family'] in ('walk', 'run')}
NUM = {'שתי': 2, 'שלוש': 3, 'ארבע': 4, 'חמש': 5, 'עשר': 10, 'עשרים': 20}


def announced(b):
    """שקט שהקול הכריז עליו, בשניות: "שלוש דקות בשקט", "עוד דקה". אחרת None."""
    if '?' in b or 'נצברו' in b: return None
    m = re.search(r'(שתי|שלוש|ארבע|חמש|עשרים|עשר)?\s*(חצי דקה|דקות|דקה|שניות)(?![א-ת])', b)
    if not m or 'כמה דקות' in b: return None
    n = NUM.get(m[1], 1)
    return 30 if m[2] == 'חצי דקה' else None if m[1] is None and m[2] in ('דקות', 'שניות') else n * (1 if m[2] == 'שניות' else 60)


def core_blocks(tid, minutes):
    """קטעי הליבה של ההליכה, עם פתיחת הבטיחות של המשפחה ועם האורך שנבחר במילים."""
    d = json.loads((CAT.parent / 'core-scripts.json').read_text(encoding='utf-8')); S = [list(x) for x in d['scripts'][tid]]
    if not any('כביש' in b for b in S[0]): S[0] = d['opening'][next(t['family'] for t in json.loads(CAT.read_text(encoding='utf-8'))['types'] if t['id'] == tid)] + S[0]
    from prepare_speech import number
    word = re.sub('[\u0591-\u05bd\u05bf-\u05c7]', '', number(minutes, 'f') or str(minutes))
    return [[b.replace('{דקות}', word) for b in x] for x in S]


def script(p):
    """תסריט הליבה מתוזמן: כל קטע ואחריו [שקט N]. שאלה מקבלת שקט ארוך יותר; שקט מוכרז מקבל בדיוק מה שהוכרז; חזרה על שאלה באה אחרי 4 שניות."""
    work = p['id'] in WORK; core = core_blocks(p['id'], p['minutes']); net, said, o = sum(p['voice']['wpm_with_pauses']) / 2, 0, [f"# {p['name']} · {p['minutes']} דקות · תסריט הליבה", f"# טונציה: {p['voice']['tone_arc']}"]
    for i, (r, blocks) in enumerate(zip(p['stages'], core)):
        o += ['', f"# {mmss(r['start'])} {r['name']} (קצב: {r['pace_he']})"]
        sec = [0 if b.startswith('[') else len(b.split()) * 60 / net for b in blocks]; said += sum(sec); fix = {}
        for k, b in enumerate(blocks):
            q = b.split('?')[0].split('.')[-1].strip(); a = announced(b) if 0 < i < len(core) - 1 else None
            if k + 1 < len(blocks) and '?' in b and blocks[k + 1].split('?')[0].split('.')[-1].strip() == q: fix[k] = 4
            elif a: fix[k] = 3 if i + 1 < len(core) and core[i + 1][0].startswith('[') and k == len(blocks) - 1 else a
            elif i == 0 and k != len(blocks) - (2 if work else 1): fix[k] = 8      # פתיחה: משפטים קרובים זה לזה, והזמן שנשאר בסוף השלב
        free = r['end'] - r['start'] - sum(sec); rest = free - sum(fix.values())
        w = {k: 2 if '?' in b and not work else 1 for k, b in enumerate(blocks) if k not in fix}
        if fix and rest < 5 * len(w):
            o.append(f"# ⚠ השלב קצר מהשקט שהוכרז. להאריך את ההליכה או לשנות את המשפט"); c = max(0, free - 5 * len(w)) / sum(fix.values()); fix = {k: v * c for k, v in fix.items()}; rest = 5 * len(w)
        if not w: fix[len(blocks) - 1] = fix.get(len(blocks) - 1, 0) + max(0, rest)
        for k, b in enumerate(blocks): o += [b, f"[שקט {max(3, round(fix[k] if k in fix else rest * w[k] / sum(w.values())))}]"]
    return '\n'.join(o + ['', f"# דיבור בפועל: {said / p['minutes'] / 60:.0%} מהזמן. ברמה מלאה: {p['talk_share']:.0%}, כ-{p['words']} מילים; איך מרחיבים: references/guidance.md"])


if __name__ == '__main__':
    a = argparse.ArgumentParser(); a.add_argument('type', nargs='?'); a.add_argument('--minutes', type=int); a.add_argument('--level', choices=['full', 'light', 'quiet'], default='full')
    a.add_argument('--usual', type=float); a.add_argument('--fast', type=float); a.add_argument('--json', action='store_true'); a.add_argument('--list', action='store_true'); a.add_argument('--script', action='store_true')
    a = a.parse_args(); cat = json.loads(CAT.read_text(encoding='utf-8'))
    if a.list or not a.type:
        for f, n in cat['families'].items():
            print(f'\n{n}'); [print(f"  {t['id']:<16} {t['name']}") for t in cat['types'] if t['family'] == f]
        sys.exit()
    p = plan(cat, a.type, a.minutes, a.level, a.usual, a.fast)
    print(json.dumps(p, ensure_ascii=False, indent=1) if a.json else script(p) if a.script else show(p))
