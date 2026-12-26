#!/usr/bin/env python3
"""בונה את התוכן של האפליקציה מתוך הסקיל guided-walk-expert ומתוך תיקיות ההפקה: www/js/data.js, www/media/v, m, img.

  python build_media.py --prod <תיקיית ההפקה> [--only data,voice,music,img]
ההקלטות נבחרות לפי full/final.json ו-ext/final.json (מה שעבר תמלול ובדיקת צלילים, או אושר באוזן)."""
import argparse, concurrent.futures as cf, hashlib, json, pathlib, re, subprocess, sys
R = pathlib.Path(__file__).resolve().parent.parent; SK = R.parent / '.claude/skills/guided-walk-expert'
sys.dont_write_bytecode = True; sys.path.insert(0, str(SK / 'scripts')); import plan_walk as P
a = argparse.ArgumentParser(); a.add_argument('--prod', required=True); a.add_argument('--only', default='data,voice,music,img'); a = a.parse_args()
ONLY = a.only.split(','); PR = pathlib.Path(a.prod); PRON, APP, W = PR / 'pron', PR / 'app', R / 'www'
CAT = {t['id']: t for t in json.loads(P.CAT.read_text(encoding='utf-8'))['types']}; X = json.load(open(APP / 'extra.json')); SETS = json.loads((SK / 'assets/music-sets.json').read_text(encoding='utf-8'))
ROLE = {'meditation': 'guide', 'journey': 'guide', 'coaching': 'partner', 'walk': 'coach'}

# שורת הסבר, צבע האות, שמות קצרים לשלבים במסך החי, ומשפטי מפתח לרמה "כמעט בשקט" (ברירת המחדל: הראשון בשלב)
W12 = {
 'steps': ('להרגיש כל צעד, ולתת לראש לנוח.', '#FF6B4A', ['עומדים', 'יוצאים', 'הצעדים', 'שקט', 'מתרחבים'], {1: [0, 1]}, 'steps'),
 'senses': ('לשמוע, לראות, להרגיש. אחד בכל פעם.', '#FF5C8A', ['מגיעים', 'שומעים', 'רואים', 'מרגישים', 'הכול יחד'], {}, 'senses'),
 'metta': ('איחול טוב, לעצמנו ולמי שעובר ממול.', '#FFA08C', ['מגיעים', 'אליי', 'למי שאהוב', 'למי שעובר', 'חזרה אליי'], {}, 'metta'),
 'gratitude': ('שלושה דברים טובים, ביום אחד.', '#FFC23D', ['מגיעים', 'הגוף', 'אדם אחד', 'רגע מהיום', 'הצעד קל'], {}, 'gratitude'),
 'evening': ('להשאיר את היום מאחור.', '#FFB04A', ['היום נגמר', 'לאט יותר', 'שקט', 'לילה טוב'], {}, 'evening'),
 'wish': ('מרצון אחד, לצעד אחד.', '#FF8F4A', ['מגיעים', 'משאלה', 'כשזה קורה', 'מה מפריע', 'אם, אז', 'משפט אחד'], {4: [0, 1, 2, 4]}, 'wish'),
 'decision': ('שתי דרכים, החלטה אחת.', '#FF9A3D', ['מגיעים', 'הדרך הראשונה', 'הדרך השנייה', 'דרך שלישית', 'מה חשוב', 'עוצרים'], {1: [0, 1], 2: [0, 1], 3: [0, 1], 4: [0, 1]}, 'coaching'),
 'awe': ('הרחוב המוכר, בפעם הראשונה.', '#FFB04A', ['הסף', 'דברים קטנים', 'מבט רחב', 'קטן וגדול', 'חוזרים'], {}, 'journey'),
 'forest': ('לאט, בין עצים, בלי יעד.', '#C6F24E', ['נכנסים', 'חושים', 'מה זז כאן', 'לאן שמושך', 'מקום אחד', 'חוזרים'], {4: [0, 1]}, 'forest'),
 'easy_walk': ('בקצב שנעים לדבר בו.', '#48D6EE', ['יוצאים', 'הולכים', 'לאט יותר'], {}, 'easy_walk'),
 'brisk_walk': ('לדבר אפשר, לשיר כבר לא.', '#FFE92E', ['חימום', 'מהר', 'לאט יותר'], {}, 'walk'),
 'intervals_33': ('שלוש דקות מהר, שלוש לאט.', '#FF7A45', ['חימום', 'סיבובים', 'לאט יותר'], {}, 'intervals')}
NOTE = {'forest': 'רק ביום, בשביל מוכר, עם מים.', 'intervals_33': 'מאמץ גבוה. אחרי אירוע לב, או עם כאב בחזה במאמץ, שואלים רופא קודם.', 'brisk_walk': 'אחרי אירוע לב, או עם כאב בחזה במאמץ, שואלים רופא קודם.',
        'wish': 'זה לא טיפול. אם עולה משהו כבד, עוצרים.', 'decision': 'זה לא טיפול. החלטה דחופה או מסוכנת לא מקבלים לבד בהליכה.'}
FINAL = {}
for f, d in (('full', 'full'), ('ext', 'ext')):
    for x in json.load(open(PRON / d / 'final.json')):
        if not x['file']: continue
        k = (ROLE.get(x['fam']), x['text'], x['g']); s = x['score'] if d == 'ext' else 0
        if k not in FINAL or s < FINAL[k][1]: FINAL[k] = (re.sub(r'\.json$', '.mp3', x['file']), s)
CLIPS, JOBS = {r: {} for r in ('guide', 'partner', 'coach')}, []
def clip(role, text):
    i = hashlib.sha1(text.encode()).hexdigest()[:8]
    if i not in CLIPS[role]:
        CLIPS[role][i] = {'t': text}
        for g in 'fm':
            if (role, text, g) not in FINAL: sys.exit(f'חסרה הקלטה: {role} {g} {text}')
            JOBS.append((PRON / FINAL[role, text, g][0], W / f'media/v/{role}/{g}/{i}.mp3', role, i, g))
    return i

RAW = json.loads((SK / 'assets/core-scripts.json').read_text(encoding='utf-8')); walks = []
for wid, (line, acc, labels, keys, img) in W12.items():
    t = CAT[wid]; role = ROLE[t['family']]; ch = t['minutes']['choices']; by = {m: P.core_blocks(wid, m) for m in ch}; stages = []
    for i, s in enumerate(t['stages']):
        lines = []
        for k in range(len(by[ch[0]][i])):
            v = {m: by[m][i][k] for m in ch}
            l = {'id': clip(role, v[ch[0]])} if len(set(v.values())) == 1 else {'by': {str(m): clip(role, x) for m, x in v.items()}}
            if k in keys.get(i, []): l['key'] = 1
            lines.append(l)
        st = dict(name=s['name'], label=labels[i], pct=s['pct'], pace=s['pace'], lines=lines)
        if s.get('repeat_s'): st['repeat'] = s['repeat_s']
        f = [{'id': clip(role, x)} for x in X['fill'].get(wid, {}).get(str(i), [])]
        if f: st['fill'] = f
        stages.append(st)
    prof = t['music']; hot = prof in ('reflect', 'walk_brisk', 'intervals_walk')
    w = dict(id=wid, name=t['name'], family=t['family'], role=role, line=line, accent=acc, img=img, choices=ch, minutes=t['minutes']['default'], evidence=t['evidence'], music=dict(profile=prof, hot=hot, optional=t['family'] == 'meditation'), stages=stages)
    if wid in NOTE: w['note'] = NOTE[wid]
    if wid == 'intervals_33':
        c = by[40]; N = dict(go=c[1][0], fast1=c[1][1], minute=c[1][2], slow1=c[1][3], breath=c[1][4], fastSum15=c[2][1], rounds5=c[0][1])
        e = X['intervals']; N.update(rounds2=e[0], rounds6=e[1], fastSum6=e[2], fastSum18=e[3], round2=e[4], round3=e[5], round4=e[6], round5=e[7], roundLast=e[8], fast2=e[9], fast3=e[10], slow2=e[11], slow3=e[12], halfway=e[13])
        w['lines'] = {k: clip(role, v) for k, v in N.items()}
    walks.append(w)
SYS = dict(zip(['pause', 'resume', 'stop', 'look', 'feet', 'choice', 'end', 'thanks'], X['sys'])); PACE = dict(zip(['up1', 'up2', 'down1', 'down2', 'good', 'drop', 'lower', 'nogps', 'easy', 'pain'], X['pace']))
sysc = {r: {k: clip(r, v) for k, v in SYS.items()} for r in CLIPS}; sysc['coach'].update({k: clip('coach', v) for k, v in PACE.items()})
SAMPLE = {'steps': 'כף רגל... קרקע. המשקל עובר, והצעד הבא מגיע לבד.', 'decision': 'הדרך הראשונה. הולכים כאילו כבר בחרנו בה.'}

def run(cmd, **k):   # ffmpeg נתקע לפעמים בלי סיבה: מגבלת זמן וניסיון חוזר
    for n in range(4):
        try: return subprocess.run(list(map(str, cmd)), stdin=k.get('input') is None and subprocess.DEVNULL or None, check=True, timeout=25 * (n + 1), capture_output=True, **k).stdout
        except subprocess.TimeoutExpired: print('תקוע, שוב', cmd[-1], flush=True)
    raise SystemExit(f'נתקע ארבע פעמים: {cmd}')
def dur(p): return round(float(run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p])), 2)
import numpy as np
from scipy.signal import lfilter
SR = 48000
def loud(x):   # עוצמה לפי ITU-R BS.1770: סינון K ושער יחסי, רק על החלקים שמדברים בהם
    y = lfilter([1.53512485958697, -2.69169618940638, 1.19839281085285], [1, -1.69065929318241, 0.73248077421585], x); y = lfilter([1, -2, 1], [1, -1.99004745483398, 0.99007225036621], y)
    n, h = int(.4 * SR), int(.1 * SR); y = np.pad(y, (0, max(0, n - len(y)))); e = np.array([np.mean(y[i:i + n] ** 2) for i in range(0, len(y) - n + 1, h)]) + 1e-12
    L = lambda v: -0.691 + 10 * np.log10(v); g = e[L(e) > -70]; g = g if len(g) else e; k = g[L(g) > L(g.mean()) - 10]; return L(k.mean())
def voice(j):
    s, d, r, i, g = j; d.parent.mkdir(parents=True, exist_ok=True)
    if not d.exists() or d.stat().st_mtime < s.stat().st_mtime:
        # עוצמה אחידה לכל המשפטים (‎-17 LUFS), בלי שקט מיותר בקצוות, עם כניסה ויציאה רכות
        x = np.frombuffer(run(['ffmpeg', '-loglevel', 'error', '-i', s, '-ac', 1, '-ar', SR, '-f', 'f32le', '-']), np.float32).astype(float)
        f = int(.01 * SR); e = np.array([np.sqrt(np.mean(x[k:k + f] ** 2)) for k in range(0, len(x) - f, f)]); on = np.where(e > max(10 ** (-50 / 20), e.max() * .006))[0]
        x = x[max(0, on[0] * f - int(.05 * SR)):(on[-1] + 1) * f + int(.25 * SR)]; x = x * 10 ** ((-17 - loud(x)) / 20)
        T = .8; o = np.abs(x) > .6; x[o] = np.sign(x[o]) * (.6 + (T - .6) * np.tanh((np.abs(x[o]) - .6) / (T - .6)))
        q = int(.015 * SR); x[:q] *= np.linspace(0, 1, q); x[-q * 4:] *= np.linspace(1, 0, q * 4); t = d.with_suffix('.tmp')
        run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', SR, '-ac', 1, '-i', '-', '-ar', 44100, '-b:a', '64k', '-f', 'mp3', t], input=x.astype(np.float32).tobytes()); t.rename(d)
    return r, i, g, dur(d)
if 'voice' in ONLY or 'data' in ONLY:
    for r, i, g, x in cf.ThreadPoolExecutor(4).map(voice, JOBS): CLIPS[r][i][g] = x
    keep = {j[1] for j in JOBS}; [f.unlink() for f in (W / 'media/v').rglob('*.mp3') if f not in keep]

LVL = {'drone': -28, 'nature': -28, 'warm': -27, 'reflect': -27, 'walk_mid': -24, 'walk_brisk': -23, 'intervals_walk': -23}
def music(f):
    p, s, b, v = f.stem.rsplit('-', 3); d = W / f'media/m/{f.stem}.mp3'; d.parent.mkdir(parents=True, exist_ok=True)
    if not d.exists() or d.stat().st_mtime < f.stat().st_mtime:
        L = dur(f); soft = p in ('drone', 'nature', 'warm', 'reflect'); fi, fo = (4, 6) if soft else (1.2, 2.5)
        # עוצמה נמוכה וקבועה בתוך הקובץ: באייפון אי אפשר להנמיך נגן מתוך דף, והקול חייב להישמע מעל המוזיקה גם שם
        x = np.frombuffer(run(['ffmpeg', '-loglevel', 'error', '-i', f, '-af', 'highpass=f=70', '-ac', 2, '-ar', SR, '-f', 'f32le', '-']), np.float32).reshape(-1, 2).astype(float)
        k = 10 ** ((LVL[p] - 10 * np.log10(sum(10 ** (loud(c) / 10) for c in x.T))) / 20); x = x * k; pk = np.abs(x).max(); x = x * min(1, .6 / pk)
        q = int(fi * SR); x[:q] *= np.linspace(0, 1, q)[:, None]; q = int(fo * SR); x[-q:] *= np.linspace(1, 0, q)[:, None]; t = d.with_suffix('.tmp')
        run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', SR, '-ac', 2, '-i', '-', '-ar', 44100, '-b:a', '80k', '-f', 'mp3', t], input=x.astype(np.float32).tobytes()); t.rename(d)
    return p, int(s), int(b), v, f.stem, dur(d)
M = {}
fs = sorted((APP / 'mus').glob('*.mp3'))
for p, s, b, v, n, x in cf.ThreadPoolExecutor(4).map(music, fs):
    e = M.setdefault(p, [dict(name=z['name'], base=[], hot=[]) for z in SETS['sets'][p]])[s - 1]; e['hot' if b in (110, 120, 130) else 'base'].append(dict(f=n, d=x))

if 'img' in ONLY:
    from PIL import Image
    src = {k: APP / f'img/{k}.png' for k in ('senses', 'metta', 'gratitude', 'evening', 'wish', 'forest', 'easy_walk', 'intervals')}
    src.update({k: PR / f'report/out/img/{v}.webp' for k, v in {'steps': 'meditation', 'coaching': 'coaching', 'journey': 'journey', 'walk': 'walk', 'finish': 'map'}.items()})
    (W / 'media/img').mkdir(exist_ok=True)
    for k, f in src.items(): i = Image.open(f).convert('RGB'); i.resize((1000, round(1000 * i.height / i.width)), Image.LANCZOS).save(W / f'media/img/{k}.webp', quality=78, method=6)
    ic = Image.open(APP / 'img/icon.png').convert('RGB'); ic.resize((1024, 1024), Image.LANCZOS).save(R / 'resources-icon.png')
    for z in (180, 192, 512): ic.resize((z, z), Image.LANCZOS).save(W / f'media/img/icon-{z}.png')

(W / 'js/data.js').write_text('// נוצר על ידי tools/build_media.py. לא לערוך ביד\nexport const WALKS = ' + json.dumps(walks, ensure_ascii=False) + ';\nexport const CLIPS = ' + json.dumps(CLIPS, ensure_ascii=False) + ';\nexport const SYS = ' + json.dumps(sysc) + ';\nexport const MUSIC = ' + json.dumps(M, ensure_ascii=False) + ';\n', encoding='utf-8')
print('הליכות', len(walks), 'משפטים', {r: len(c) for r, c in CLIPS.items()}, 'הקלטות', len(JOBS), 'מוזיקה', len(fs))
