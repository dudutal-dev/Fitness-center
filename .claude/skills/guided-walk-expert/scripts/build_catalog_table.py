#!/usr/bin/env python3
"""Regenerate references/session-catalog.md from assets/catalog.json."""
import json
from pathlib import Path
R = Path(__file__).resolve().parent.parent
C = json.loads((R / "assets/catalog.json").read_text("utf-8"))
J = lambda x: " · ".join(x) if isinstance(x, list) else str(x or "—")
def N(x):  # range [a, b] -> "a עד b"
    if not isinstance(x, list): return f"{x:g}" if isinstance(x, (int, float)) else str(x)
    return f"{x[0]:g}" if x[0] == x[1] else f"{x[0]:g} עד {x[1]:g}"
FAM = C["families"]
name = lambda k: FAM[k] if isinstance(FAM[k], str) else FAM[k].get("name", k)
o = ["# קטלוג ההליכות: קול, טונציה, כמות דיבור וקצב לכל פריט", "",
     "קובץ זה נוצר מ-`assets/catalog.json` על ידי `scripts/build_catalog_table.py`. לא לערוך ידנית.",
     f"{len(C['types'])} פריטים. למבנה המלא של הליכה אחת, שלב אחר שלב: `python3 scripts/plan_walk.py <id> --minutes 30`.",
     "המספרים הם הצעת תכנון; מה מוכח ומה לא: `evidence-safety.md`.", "", "## תוכן", ""]
for f in FAM:
    o.append(f"- **{name(f)}**: " + ", ".join(f"`{t['id']}` {t['name']}" for t in C["types"] if t["family"] == f))
for f in FAM:
    o += ["", f"## {name(f)}"]
    for t in (x for x in C["types"] if x["family"] == f):
        v, m = t["voice"], t["minutes"]
        if isinstance(m, dict): m = [m["min"], m["default"], m["max"]]
        o += ["", f"### {t['name']} · `{t['id']}`" + (" · כתום: סינון לפני" if t["rating"] == "amber" else ""),
              f"*{t['term']}.* {t['aim']}", "",
              f"- **קול:** ברירת מחדל {J(v['default_voice'])}; חלופה {J(v['alt_voice'])}. גיל נשמע {J(v['apparent_age'])}. {J(v['timbre'])}",
              f"- **טונציה:** {J(v['tone_arc'])}",
              f"- **הגשה:** {N(v['wpm_voicing'])} מילים/דקה בדיבור, {N(v['wpm_with_pauses'])} עם הפסקות; הפסקה {N(v['pause_in_block_s'])} ש׳, שקט בין קטעים {N(v['silence_between_blocks_s'])} ש׳; גובה {N(v['pitch_shift_semitones'])}, טווח {N(v['pitch_range_semitones'])} חצאי טון; עוצמה {N(v['level_db_vs_neutral'])} dB; תגיות {J(v['tts_tags'])}",
              f"- **כמה:** {t['talk30']}% מהזמן בהליכה של 30 דקות · אורך מומלץ {m[1]} דקות, לבחירה {', '.join(map(str, t['minutes'].get('choices', m)))}",
              f"- **עוגן:** {J(t['anchor'])}",
              f"- **להגביר:** {J(t['speed_up'])}", f"- **להאט:** {J(t['slow_down'])}",
              *([f"- **להימנע:** {J(t['avoid'])}"] if t["avoid"] else []),
              f"- **שלבים:** " + " ← ".join(f"{s['name']} {s['pct']}%" for s in t["stages"]) + f" · ראיות {t['evidence']}"]
(R / "references/session-catalog.md").write_text("\n".join(o) + "\n", "utf-8")
K = json.loads((R / "assets/core-scripts.json").read_text("utf-8")); X, OP = K["scripts"], K["opening"]
g = ["# מה נאמר, מילה במילה: תסריט הליבה לכל הליכה", "", "קובץ זה נוצר מ-`assets/core-scripts.json` על ידי `scripts/build_catalog_table.py`. לא לערוך ידנית.",
     "אלה המילים שנאמרות תמיד. `//` = הקול שותק. כמה זמן לשתוק בכל מקום: `python3 scripts/plan_walk.py <id> --minutes N --script`. איך מרחיבים לרמה מלאה, ולמה: `guidance.md`.",
     "תסריטים מקוריים; נבדקו ב-`lint_script.py`, ועוד לא הוקלטו ולא נוסו על הולכים."]
for f in FAM:
    g += ["", f"## {name(f)}", "", "**פתיחה קבועה** (לפני כל תסריט שלא מזכיר כביש בעצמו): " + " // ".join(OP[f]), "`{דקות}` = האורך שנבחר, במילים."]
    for t in (x for x in C["types"] if x["family"] == f):
        n = sum(len(b.split()) for s in X[t["id"]] for b in s if not b.startswith("["))
        g += ["", f"### {t['name']} · `{t['id']}` · {n} מילים"] + [f"- **{s['name']}** ({s['pct']}%): " + " // ".join(b) for s, b in zip(t["stages"], X[t["id"]])]
(R / "references/guidance-scripts.md").write_text("\n".join(g) + "\n", "utf-8")
print("ok", len(C["types"]), "items,", len(o), "lines")
