#!/usr/bin/env python3
"""מכין תסריט להקלטה: מתקן מה שחד־משמעי, ומסמן מילים שאפשר לקרוא בשתי דרכים.

  prepare_speech.py script.txt               # טקסט להקלטה + רשימת החלטות
  prepare_speech.py script.txt --lang en     # הטרונימים באנגלית
  prepare_speech.py script.txt --voice f     # שורות ליבה בניקוד שנבדק בקול שנבחר (f / m)
  prepare_speech.py script.txt --strict      # גם מילים שלרוב נקראות נכון

הסוגריים המרובעים והכותרות נשארים כמו שהם. קוד יציאה 1 כשנשארו החלטות פתוחות. לא מחליף האזנה."""
import argparse, json, pathlib, re, sys
ASSETS = pathlib.Path(__file__).resolve().parent.parent / 'assets'
LEX = json.loads((ASSETS / 'pronunciation-lexicon.json').read_text(encoding='utf-8'))
F = ['אֶפֶס', 'אַחַת', 'שְׁתַּיִם', 'שָׁלוֹשׁ', 'אַרְבַּע', 'חָמֵשׁ', 'שֵׁשׁ', 'שֶׁבַע', 'שְׁמוֹנֶה', 'תֵּשַׁע', 'עֶשֶׂר']
M = ['אֶפֶס', 'אֶחָד', 'שְׁנַיִם', 'שְׁלוֹשָׁה', 'אַרְבָּעָה', 'חֲמִישָּׁה', 'שִׁישָּׁה', 'שִׁבְעָה', 'שְׁמוֹנָה', 'תִּשְׁעָה', 'עֲשָׂרָה']
TENS = {20: 'עֶשְׂרִים', 30: 'שְׁלוֹשִׁים', 40: 'אַרְבָּעִים', 50: 'חֲמִישִּׁים', 60: 'שִׁישִּׁים', 70: 'שִׁבְעִים', 80: 'שְׁמוֹנִים', 90: 'תִּשְׁעִים'}
TEEN = {'f': 'אַחַת עֶשְׂרֵה|שְׁתֵּים עֶשְׂרֵה|שְׁלוֹשׁ עֶשְׂרֵה|אַרְבַּע עֶשְׂרֵה|חֲמֵשׁ עֶשְׂרֵה|שֵׁשׁ עֶשְׂרֵה|שְׁבַע עֶשְׂרֵה|שְׁמוֹנֶה עֶשְׂרֵה|תְּשַׁע עֶשְׂרֵה'.split('|'),
        'm': 'אַחַד עָשָׂר|שְׁנֵים עָשָׂר|שְׁלוֹשָׁה עָשָׂר|אַרְבָּעָה עָשָׂר|חֲמִישָּׁה עָשָׂר|שִׁישָּׁה עָשָׂר|שִׁבְעָה עָשָׂר|שְׁמוֹנָה עָשָׂר|תִּשְׁעָה עָשָׂר'.split('|')}


def number(n, g, noun=False):
    t = F if g == 'f' else M
    if noun and n == 2: return 'שְׁתֵּי' if g == 'f' else 'שְׁנֵי'
    if n <= 10: return t[n]
    if n < 20: return TEEN[g][n - 11]
    if n < 100: return TENS[n // 10 * 10] + (' וְ' + t[n % 10] if n % 10 else '')
    return 'מֵאָה' + (' וְ' + number(n - 100, g) if n > 100 else '') if n < 200 else None


def he(line, strict):
    asks = [(m[0], f"להחליף ב: {r['use']} ({r['why']})") for r in LEX['avoid'] for m in re.finditer(rf"(?<![א-ת\u0591-\u05c7])ו?{r['find']}(?![א-ת\u0591-\u05c7])", line)]
    for r in LEX['always']: line = re.sub(rf"(?<![א-ת]){r['find']}(?![א-ת])", r['say'], line)
    def dec(m): return f"{number(int(m[1]), 'f')} נקודה {' '.join(number(int(d), 'f') for d in m[2])}"
    line = re.sub(r'(?<![\d.])(\d{1,2})\.(\d{1,2})(?![\d.])', dec, line)
    for g, nouns in LEX['gender'].items():
        line = re.sub(rf"(?<![\d.:–-])(\d{{1,3}})\s+({'|'.join(sorted(nouns, key=len, reverse=True))})(?![א-ת])", lambda m, g=g: f"{number(int(m[1]), g, True) or m[1]} {m[2]}", line)
    for m in re.finditer(r'\d[\d:.,–-]*', line): asks.append((m[0], 'מספר: לכתוב במילים, במין של המילה שאחריו'))
    for r in LEX['ask'] + (LEX['watch'] if strict else []):
        for m in re.finditer(rf"(?<![\u0590-\u05ff]){'' if r['word'] in ('לך', 'בך', 'אותך', 'שלך') else '[והבלמכש]?'}{r['word']}(?![\u0590-\u05ff])", line):
            if r['word'] == 'שקט' and (m[0] == 'בשקט' or re.search(r'(?:שאלה, ואז|של|דקות|דקת|קצת|כמעט)\s*$', line[:m.start()])): continue
            o = r['options']; asks.append((m[0], ' / '.join(f'{k}: {v}' for k, v in o.items()) if isinstance(o, dict) else ' / '.join(o)))
    return line, asks


def en(line):
    return line, [(m[0], ' / '.join(o)) for w, *o in LEX['en_heteronyms'] for m in re.finditer(rf'\b{w}s?\b', line, re.I)] + [(m[0], 'number: write it out in words') for m in re.finditer(r'\d[\d:.,–-]*', line)]


if __name__ == '__main__':
    a = argparse.ArgumentParser(); a.add_argument('file'); a.add_argument('--lang', choices=['he', 'en'], default='he'); a.add_argument('--strict', action='store_true'); a.add_argument('--voice', choices=['f', 'm']); a = a.parse_args()
    todo, said = [], json.loads((ASSETS / 'spoken-lines.json').read_text(encoding='utf-8'))['lines'] if a.voice and a.lang == 'he' else {}
    for n, ln in enumerate(pathlib.Path(a.file).read_text(encoding='utf-8').splitlines(), 1):
        if ln.startswith(('#', '[שקט', '[פעמון')) or not ln.strip(): print(ln); continue
        if a.voice in said.get(ln.strip(), {}): print(said[ln.strip()][a.voice]); continue
        parts = [(x, []) if x.startswith('[') else he(x, a.strict) if a.lang == 'he' else en(x) for x in re.split(r'(\[[^\]]*\])', ln)]
        print(''.join(x for x, _ in parts)); todo += [(n, *x) for _, q in parts for x in q]
    if todo: print('\n--- להחליט לפני הקלטה ---', file=sys.stderr); [print(f'שורה {n}: "{w}" → {o}', file=sys.stderr) for n, w, o in todo]
    sys.exit(bool(todo))
