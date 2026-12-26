#!/usr/bin/env python3
"""משווה תמלול חזרה של הקלטה לטקסט שהתכוונו אליו, ומראה רק מילים שנשמעו אחרת.

  check_transcript.py "הטקסט שהוקלט" "מה שהתמלול החזיר"
  check_transcript.py --pairs pairs.json     # [{"text": "...", "heard": "...", "file": "..."}]

ניקוד, תגיות בסוגריים, סימני פיסוק וכתיב שנשמע זהה (הקול / הכול, מהו / מה הוא) לא נספרים.
לא תופס קריאה אחרת של אותה כתיבה (שָׁקֵט / שֶׁקֶט): לזה צריך מזהה צלילים ואוזן. קוד יציאה 1 כשיש הבדל."""
import argparse, difflib, json, pathlib, re, sys
SAME = {('מההוא', 'מהו'), ('מההיא', 'מהי')}
NUM = {'2': 'שתי', '3': 'שלוש', '4': 'ארבע', '5': 'חמש', '10': 'עשר', '20': 'עשרים', '30': 'שלושים'}


def words(t):
    t = re.sub('[\u0591-\u05c7]', '', re.sub(r'\[[^\]]*\]', ' ', t))
    return [NUM.get(w, w) for w in re.findall(r"[א-ת]+|\d+", re.sub('["\'׳״]', '', t))]


def sound(w):
    w = re.sub('[יו]', '', w).translate(str.maketrans('עקטםןךץף', 'אכתמנכצפ'))
    return re.sub('ה$', 'א', w)


def compare(text, heard):
    a, b, out = words(text), words(heard), []
    for op, i, j, k, l in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        x, y = ''.join(a[i:j]), ''.join(b[k:l])
        if op != 'equal' and not (x == y or (x, y) in SAME or (y, x) in SAME or (x and sound(x) == sound(y))): out.append((' '.join(a[i:j]), ' '.join(b[k:l])))
    return out


if __name__ == '__main__':
    p = argparse.ArgumentParser(); p.add_argument('text', nargs='?'); p.add_argument('heard', nargs='?'); p.add_argument('--pairs'); a = p.parse_args()
    if not a.pairs and a.heard is None: p.error('צריך טקסט ותמלול, או --pairs')
    P = json.loads(pathlib.Path(a.pairs).read_text(encoding='utf-8')) if a.pairs else [{'text': a.text, 'heard': a.heard}]
    bad = 0
    for x in P:
        d = compare(x['text'], x['heard']); bad += bool(d)
        for w, h in d: print(f"{x.get('file', '')}  כתוב: {w or '(כלום)'}  ·  נשמע: {h or '(כלום)'}".strip())
    print(f'{len(P)} הקלטות, {bad} עם הבדל'); sys.exit(bool(bad))
