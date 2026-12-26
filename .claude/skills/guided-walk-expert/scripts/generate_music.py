#!/usr/bin/env python3
"""מוזיקה מקורית להליכה, לפי השלבים והקצב שלה, דרך ElevenLabs Music.

  generate_music.py future_self --set 2 --minutes 30 --plan      # רק התוכנית, בלי עלות
  generate_music.py intervals_33 --set 1 --demo --out demo       # 15 שניות לכל קטע, מחובר לקובץ אחד
  generate_music.py brisk_walk --cadence 118 --out music         # הפקה: קטע לכל קצב, לנגינה בלולאה

כל קצב הוא קובץ נפרד: בבדיקה שלנו המודל שמר על טמפו אחד לאורך רצועה גם כשביקשנו 106 ואז 130.
אחרי ההפקה נמדד ה-BPM (אם librosa מותקן), וקטע שסוטה ביותר מ-3% מופק שוב פעם אחת.
מפתח: ELEVENLABS_API_KEY, או סביבה שמזריקה אותו. לא לכתוב מפתח בקובץ."""
import argparse, concurrent.futures as cf, json, os, pathlib, subprocess, sys, time, urllib.error, urllib.request
sys.path.insert(0, str(pathlib.Path(__file__).parent)); from plan_walk import CAT, plan

SETS = json.loads((CAT.parent / 'music-sets.json').read_text(encoding='utf-8'))
FEEL = {'stand': 'still, no rhythm', 'very_slow': 'barely moving', 'slow': 'gentle, softening', 'natural': 'easy walking feel', 'brisk': 'forward motion, lifted', 'power': 'peak, strong and wide',
        'fast': 'high energy, every beat clear', 'easy_run': 'light, flowing', 'tempo': 'driving, focused'}


def segments(cat, t, minutes, cadence=None):
    prof = t['music']; table = SETS['bpm'].get(prof); out = []
    def add(start, end, pace, name):
        bpm = None if table is None else table[pace] if pace in table else table['*']
        if cadence and pace in ('brisk', 'power', 'fast', 'easy_run', 'tempo') and prof[:4] in ('walk', 'inte', 'run_') and prof != 'run_ambient': bpm = cadence
        if out and out[-1]['bpm'] == bpm and bpm_feel(out[-1]['pace']) == bpm_feel(pace): out[-1]['end'] = end; out[-1]['stages'].append(name)
        else: out.append(dict(start=round(start), end=round(end), pace=pace, bpm=bpm, stages=[name]))
    bpm_feel = lambda p: p in ('brisk', 'power', 'fast', 'tempo')
    for r in plan(cat, t['id'], minutes)['stages']:
        src = next(s for s in t['stages'] if r['name'].endswith(s['name']))
        if src.get('repeat_s') or r['pace'] in ('intervals', 'run_walk'):
            half = src.get('repeat_s', 120) / 2; x, fast = r['start'], True
            while x < r['end'] - 1: add(x, min(x + half, r['end']), 'fast' if fast else 'natural', 'מהיר' if fast else 'איטי'); x += half; fast = not fast
        else: add(r['start'], r['end'], r['pace'], r['name'])
    return out


def body(t, s, seg, i, n, sec):
    beat = [f"{seg['bpm']} BPM", 'steady tempo'] if seg['bpm'] else ['no beat', 'free time']
    role = 'opening, sparse, introduces the theme' if i == 0 else 'the opening theme returns, resolving, calm ending' if i == n - 1 else 'continues the same theme'
    lyrics = t['family'] in ('walk', 'run')
    pos = ['instrumental', s['palette'], f"key of {s['key']}", *beat, FEEL.get(seg['pace'], ''), role, 'leaves space for a spoken voice' if not lyrics else 'clean modern production']
    neg = ['vocals with lyrics', 'spoken word', 'sudden loud hits'] + ([] if seg['bpm'] else ['drums', 'percussion', 'beat'])
    left, chunks = sec, []
    while left > 0: d = min(left, 60) if left - min(left, 60) >= 3 or left <= 60 else left; chunks.append(dict(text='[Instrumental]', duration_ms=int(d * 1000), positive_styles=pos, negative_styles=neg, context_adherence='high')); left -= d
    return dict(model_id=SETS['model_id'], composition_plan=dict(chunks=chunks))


def compose(b, path):
    req = urllib.request.Request('https://api.elevenlabs.io/v1/music?output_format=mp3_44100_128', data=json.dumps(b).encode(),
                                 headers={'Content-Type': 'application/json', 'xi-api-key': os.environ.get('ELEVENLABS_API_KEY', 'injected-by-proxy')})
    for a in range(5):
        try: path.write_bytes(urllib.request.urlopen(req, timeout=300).read()); return
        except urllib.error.HTTPError as e:
            if e.code != 429 or a == 4: raise SystemExit(f'ElevenLabs {e.code}: {e.read()[:300].decode(errors="replace")}')
            time.sleep(6 + 4 * a)   # בתוכנית רגילה מותרות שתי הפקות במקביל


def measure(path, want):
    try: import librosa
    except ImportError: return None
    y, sr = librosa.load(path, sr=22050); got = float(librosa.feature.tempo(y=y, sr=sr, start_bpm=want)[0])
    return round(min((got * k for k in (.5, 2 / 3, 1, 1.5, 2)), key=lambda x: abs(x - want)), 1)


def main():
    a = argparse.ArgumentParser(); a.add_argument('type'); a.add_argument('--set', type=int, default=1, choices=[1, 2, 3]); a.add_argument('--minutes', type=int); a.add_argument('--cadence', type=int)
    a.add_argument('--plan', action='store_true'); a.add_argument('--demo', action='store_true'); a.add_argument('--demo-sec', type=int, default=15); a.add_argument('--loop-sec', type=int, default=150); a.add_argument('--out', default='.')
    a = a.parse_args(); cat = json.loads(CAT.read_text(encoding='utf-8'))
    t = next((x for x in cat['types'] if x['id'] == a.type), None) or sys.exit('סוג לא מוכר'); s = SETS['sets'][t['music']][a.set - 1]
    segs = segments(cat, t, a.minutes, a.cadence); uniq = {}   # אותו קצב ואותו תפקיד = אותו קובץ
    for i, g in enumerate(segs):
        k = (g['bpm'], g['pace'], 0 if i == 0 else 2 if i == len(segs) - 1 else 1); g['key'] = k; g['sec'] = max(uniq.get(k, (0, 0))[1], min(g['end'] - g['start'], a.demo_sec if a.demo else a.loop_sec)); uniq[k] = (i, g['sec'])
    first = {}
    for i, g in enumerate(segs): first.setdefault(g['key'], i); g['file'] = f"{t['id']}-s{a.set}-{first[g['key']] + 1:02d}-{g['pace']}-{g['bpm'] or 'free'}.mp3"
    jobs = [(i, segs[i]) for i in first.values()]
    print(f"{t['name']} · סט {a.set}: {s['name']} · {len(jobs)} קטעים, {sum(uniq[g['key']][1] for _, g in jobs)} שניות להפקה")
    for g in segs: print(f"  {g['start'] // 60}:{g['start'] % 60:02d}–{g['end'] // 60}:{g['end'] % 60:02d}  {g['bpm'] or 'בלי פעימה'}  {' + '.join(g['stages'])}  ← {g['file']}")
    if a.plan: return
    out = pathlib.Path(a.out); out.mkdir(parents=True, exist_ok=True); bpm = {}
    def one(j):
        i, g = j; p = out / g['file']
        for k in range(2):
            compose(body(t, s, g, i, len(segs), uniq[g['key']][1]), p); got = measure(p, g['bpm']) if g['bpm'] else None
            if got is None or abs(got / g['bpm'] - 1) <= .03: break
        return g['file'], got
    with cf.ThreadPoolExecutor(2) as ex: bpm = dict(ex.map(one, jobs))
    for g in segs: g['bpm_measured'] = bpm[g['file']]; g.pop('key'); g.pop('sec')
    (out / f"{t['id']}-s{a.set}-cues.json").write_text(json.dumps(dict(type=t['id'], set=s['name'], date=time.strftime('%Y-%m-%d'), segments=segs), ensure_ascii=False, indent=1), encoding='utf-8')
    for f, b in bpm.items(): print(f'  נמדד {b if b else "—"}  {f}')
    if a.demo:
        fs = [out / g['file'] for g in segs][:7]; ins = sum((['-i', str(f)] for f in fs), []); fl, last = '', '0:a'
        for i in range(1, len(fs)): fl += f'[{last}][{i}:a]acrossfade=d=2.5:c1=tri:c2=tri[x{i}];'; last = f'x{i}'
        dst = out / f"{t['id']}-s{a.set}-demo.mp3"
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', *ins, '-filter_complex', fl + f'[{last}]loudnorm=I=-18:TP=-3[o]', '-map', '[o]', '-ar', '44100', '-b:a', '128k', str(dst)], check=True); print(dst)


if __name__ == '__main__':
    main()
