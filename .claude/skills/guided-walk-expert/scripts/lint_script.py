#!/usr/bin/env python3
"""בודק תסריט קולי בעברית להליכה או לריצה: בטיחות, טענות, ניסוח ותקציב מילים.

  python lint_script.py script.txt --type awe --minutes 20
  python lint_script.py script.txt --still        # תרגול בישיבה או בשכיבה: עיניים עצומות מותרות

קובץ טקסט: קטעי דיבור מופרדים בשורה ריקה או בשורת הוראה כמו [שקט 60]. שורות שמתחילות ב-# הן כותרות ולא נבדקות.
מה שבסוגריים מרובעים לא נספר; טקסט שאחרי [אם ...] הוא קטע מותנה, ונבדק כמו כל דיבור.
קוד יציאה 1 אם נמצאה שגיאה. הבדיקה היא רשת ביטחון ולא תחליף לקריאה: היא מזהה ניסוחים מוכרים בלבד.
"""
import argparse, json, pathlib, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from plan_walk import CAT, plan

W = r'[֐-׿]'
NEG = re.compile(r"(?:^|\s)(?:לא|בלי|אין צורך|במקום)\s+(?:\S+\s+){0,2}$")
NEG_AL = re.compile(r"(?:^|\s)אל\s+$")   # "אל" שוללת רק לפני פועל ב-ת (אל תעצמו); ב"אל הרגע" היא מילת יחס
ERR, WARN = 'שגיאה', 'אזהרה'
# (חומרה, תבנית, הסבר, מה במקום, חל גם בישיבה?, שלילה לפניה מבטלת?)
RULES = [
 (ERR, r"(?:ל|נ|מ|ת|י)?עצ[ו]?(?:ם|מו|מים|מות|מי)\s+(?:את\s+)?(?:ה)?עי?ניי?ם|עיניי?ם\s+עצומות|(?:ל)?עיניי?ם\s+להיסגר|עוצמים\s+(?:את\s+)?(?:ה)?עיניים", 'עצימת עיניים בתנועה', 'מבט רך, עיניים פקוחות', False, True),
 (ERR, r"(?:ל|ו)?(?:עצור|עצרו|עוצרים|עוצרות|להחזיק|מחזיקים|החזיקו|עצירת)\s+(?:את\s+)?(?:ה)?נשימה|(?:מחזיקים|החזיקו|להחזיק|תחזיקו)\s+(?:אוויר|את האוויר|(?:ל|עד\s+)?(?:שלוש|ארבע|חמש|שש|שבע|שמונה)(?!\w))", 'עצירת נשימה בתנועה', 'הנשימה מוצאת לבד את הקצב', False, True),
 (ERR, r"נשימות\s+מהירות|נושמים\s+מהר|נשימה\s+הולוטרופית|נשימה\s+מעגלית", 'נשימת יתר', 'נשימה חופשית', True, True),
 (ERR, r"אין\s+(?:לכם\s+|לי\s+|עוד\s+|יותר\s+|כבר\s+)?(?:גוף|גבול|גבולות)(?!\w)|(?:הגוף|אתם|הכול)\s+(?:נמס|נמסים|נעלם|נעלמים|מתמוסס)|נעלמים\s+לתוך", 'ניסוח של המסת הגוף או הגבולות (דיסוציאציה)', 'הגוף חלק ממשהו גדול, והרגליים על הקרקע', False, False),
 (ERR, r"עמוק\s+יותר\s+ויותר|שוקעים\s+עמוק|רק\s+(?:ה)?קול\s+שלי|(?:אספור|סופרים)\s+(?:לאחור\s+)?מעשר", 'אינדוקציה היפנוטית', 'עוד עשרה צעדים בשקט', False, True),
 (ERR, r"(?:הקולות|הרעשים|הצלילים|העולם)\s+(?:מסביב\s+)?(?:נעלם|נעלמים|נעלמות|מתרחקים)", 'העלמת צלילי הסביבה (מסתיר סכנה)', 'כל הצלילים מוזמנים, גם המכוניות', False, True),
 (ERR, r"(?:הזיכרון|הרגע|הפצע)\s+הכי\s+(?:כואב|קשה|עמוק)|הטראומה", 'הזמנה לחומר טראומטי', 'דבר קטן ועכשווי, שאפשר לשאת', True, True),
 (ERR, r"(?:מ|ל|י|ת)רפא(?:ת|ים|ה|ו)?(?!\w)|(?:ה)?ריפוי\s+זורם|מטפל(?:ת|ים|ות)?\s+ב(?:חרדה|דיכאון|טראומה)|(?:מוריד(?:ה|ים|ות)?|להוריד)\s+(?:את\s+)?לחץ\s+(?:ה)?דם|לשחרר\s+טראומה", 'טענה טיפולית', 'יכול להרגיע; "יש שמרגישים"', True, True),
 (ERR, r"גל(?:י)?\s+תטא|תדר(?:ים)?\s+(?:גבוה|של ריפוי|מרפא)|432|528|פתיחת\s+צ'?אקר|חסימה\s+אנרגטית", 'טענה פסאודו־מדעית', 'צליל, מפה סמלית', True, True),
 (ERR, r"להתבונן\s+בכאב|לרוץ\s+דרך\s+הכאב|הכאב\s+יעבור|להמשיך\s+למרות\s+הכאב", 'התעלמות מכאב במאמץ', 'כאב הוא סימן לעצור', False, True),
 (WARN, r"(?<!\w)(?:חייבים|חייב|חייבת|צריכים|צריך|צריכה|מוכרחים|תירגעו|הירגעו|תרגישו)(?!\w)", 'ציווי או לחץ', 'אפשר, אם מתאים', True, True),
 (WARN, r"אל\s+תחשבו", 'איסור על מחשבה', 'מחשבה באה? שמים לב, וחוזרים לצעד', True, False),
 (WARN, r"הכול\s+קורה\s+מסיבה|רק\s+אור\s+ואהבה|לשחרר\s+את\s+האגו|תודה\s+על\s+הכאב", 'עקיפה רוחנית', 'גם כעס מוזמן להליכה', True, True),
 (WARN, r"יופי,?\s+תשובה|תשובה\s+(?:מצוינת|נהדרת)|אני\s+שומע(?:ת)?\s+(?:אותך|ש)|אני\s+יודע(?:ת)?\s+ש(?:קשה|אתה|את)", 'תגובה כאילו שמענו', 'מה שעלה, זה מספיק', True, True),
 (WARN, r"(?<!\w)(?:ויז'?ן\s+קווסט|מסע\s+שמאני|קורה\s+טיבטית|טוואף|ווקאבאוט|מאמן\s+מוסמך|לפי\s+ICF)", 'שם של מסורת או הסמכה כתווית', 'שם תיאורי ("הליכת סף")', True, True),
 (WARN, r"(?:הולכים|הליכה)\s+(?:אחורה|לאחור)|מביטים\s+(?:אל\s+)?השמש", 'סכנת נפילה או עיניים', 'קודם עוצרים, ואז מביטים', False, True),
 (WARN, r"(?<!\w)(?:הרגישי|נשום|נשמי|דמיין|דמייני|שים|שימי|חשוב\s+על|חשבי|חזור|חזרי|תרגיש|תרגישי|הקשיבי|קחי|אתה|לך\s+עכשיו)(?!\w)", 'פנייה בלשון זכר או נקבה', 'רבים סתמי: "נושמים", "אפשר לדמיין"', True, False),
]
words = lambda s: re.findall(rf"{W}+(?:[\"'׳״]{W}+)*", s)


def lint(text, still=False, fam=None):
    text = re.sub('[\u0591-\u05bd\u05bf-\u05c7]', '', text)   # ניקוד לא מסתיר מילה מהבדיקה
    out, blocks, cur = [], [], []
    for n, ln in enumerate(text.splitlines() + [''], 1):
        bare = '' if ln.startswith(('#', '|', '>')) else re.sub(r'\[[^\]]*\]', ' ', ln)
        if (not bare.strip() or ln.startswith('[')) and cur: blocks.append(cur); cur = []   # שקט, הוראה או כותרת סוגרים קטע
        if bare.strip(): cur.append((n, bare))
    for b in blocks:
        for n, ln in b:
            for sev, pat, why, instead, at_rest, neg_ok in RULES:
                if still and not at_rest: continue
                for m in re.finditer(pat, ln):
                    if neg_ok and (NEG.search(ln[:m.start()]) or (m[0].strip().startswith('ת') and NEG_AL.search(ln[:m.start()]))): continue
                    out.append((sev, n, f'{why}: "{m[0].strip()}"', instead))
        body = ' '.join(l for _, l in b); n0 = b[0][0]
        cap = 40 if fam not in ('walk', 'run') else 15
        if len(words(body)) > cap: out.append((WARN, n0, f'קטע ארוך: {len(words(body))} מילים (עד {cap})', 'לפצל, או רעיון אחד ואז שקט'))
        qs = re.findall(r'[^.?!…]*\?', body)
        if len(qs) > 2: out.append((WARN, n0, f'{len(qs)} שאלות בקטע אחד', 'שאלה אחת, חזרה עליה, ואז שקט'))
        for q in qs:
            k = re.findall(r'(?<!\w)ו?(?:מה|למה|איך|מי|מתי|איפה|האם|כמה)(?!\w)', q)
            if len(k) > 2: out.append((WARN, n0, f'{len(k)} שאלות במשפט אחד: {" / ".join(k)}', 'שאלה אחת, חזרה עליה, ואז שקט'))
            if len(words(q)) > 14: out.append((WARN, n0, f'שאלה ארוכה: {len(words(q))} מילים', 'עד כ-10 מילים, והמילה החשובה בסוף'))
        for snt in re.split(r'[.?!…]+', body):
            if len(words(snt)) > 20: out.append((WARN, n0, f'משפט של {len(words(snt))} מילים', 'משפט קצר לאוזן: עד 12 מילים בערך'))
    seen = set(); out = [x for x in out if not (x in seen or seen.add(x))]
    return out, sum(len(words(l)) for b in blocks for _, l in b), len(blocks)



def timeline(text, net):
    """זמן מצטבר לפי מהירות הדיבור עם ההפסקות ו-[שקט N]. קטע מותנה ([אם ...]) לא נספר; פעמון או צליל = 5 ש'."""
    t, talk, rows = 0.0, 0.0, []
    for ln in text.splitlines():
        h = re.match(r'#\s*(\d+):(\d\d)\s+(.*)', ln)
        if h: rows.append((int(h[1]) * 60 + int(h[2]), round(t), h[3])); continue
        if not ln.strip() or ln.startswith(('#', '|', '>')) or ln.startswith('[אם'): continue
        t += sum(int(x) for x in re.findall(r'\[שקט\s+(\d+)', ln)) + (5 if re.match(r'\[(?:פעמון|צליל)', ln) else 0)
        d = len(words(re.sub(r'\[[^\]]*\]', ' ', ln))) / net * 60; t += d; talk += d
    return round(t), round(talk), rows


if __name__ == '__main__':
    a = argparse.ArgumentParser(); a.add_argument('file'); a.add_argument('--type'); a.add_argument('--minutes', type=int); a.add_argument('--level', default='full', choices=['full', 'light', 'quiet']); a.add_argument('--still', action='store_true')
    a = a.parse_args(); text = pathlib.Path(a.file).read_text(encoding='utf-8'); fam = None; budget = None
    if a.type:
        cat = json.loads(CAT.read_text(encoding='utf-8')); p = plan(cat, a.type, a.minutes, a.level); budget = p['words']; fam = next(t['family'] for t in cat['types'] if t['id'] == a.type)
    found, n, k = lint(text, a.still, fam)
    if budget:
        r = n / budget
        if r > 1.25 or r < (.35 if fam in ("walk", "run") else .5): found.append((WARN, 0, f'{n} מילים מול תקציב של כ-{budget}', 'לקצר; השקט הוא חלק מהתרגול' if r > 1 else 'להוסיף, או לבחור רמת דיבור נמוכה'))
    if a.type:
        v = next(t['voice'] for t in cat['types'] if t['id'] == a.type); t, talk, rows = timeline(text, sum(v['wpm_with_pauses']) / 2); want = p['minutes'] * 60; ms = lambda s: f'{s // 60}:{s % 60:02}'
        if '[שקט' in text:
            print(f'זמן מחושב: {ms(t)} מתוך {ms(want)}, דיבור {talk / max(t, 1):.0%}' + ''.join(f'\n  {name}: מתוכנן {ms(plan_t)}, בפועל {ms(real)}' for plan_t, real, name in rows if abs(plan_t - real) > 30))
            if abs(t - want) > want * .1: found.append((WARN, 0, f'אורך מחושב {ms(t)} במקום {ms(want)}', 'לתקן את [שקט N]; השתיקה סוגרת את הפער, לא עוד מילים'))
    if not a.still and not re.search(r'כביש|פקוחות|מבט|מעבר חציה', text): found.append((WARN, 0, 'אין משפט בטיחות (כביש, עיניים פקוחות)', '"בכל כביש: עוצרים, מסתכלים, חוצים, וממשיכים"'))
    for sev, ln, msg, ins in sorted(found, key=lambda x: (x[0] != ERR, x[1])): print(f'{sev} · שורה {ln or "—"} · {msg} ← {ins}')
    e = sum(x[0] == ERR for x in found); print(f'\n{n} מילים, {k} קטעים' + (f', תקציב כ-{budget}' if budget else '') + f' · {e} שגיאות, {len(found) - e} אזהרות'); sys.exit(1 if e else 0)
