"""האייקון ומסך הפתיחה לכל הגדלים באייפון ובאנדרואיד, מתוך resources-icon.png. הרצה: python3 tools/icons.py (צריך Pillow)."""
from pathlib import Path
from PIL import Image, ImageDraw
import json
R = Path(__file__).resolve().parent.parent; I = Image.open(R / 'resources-icon.png').convert('RGB'); L = Image.LANCZOS; BG = '#05090B'
A = R / 'android/app/src/main/res'
for d, k in dict(mdpi=1, hdpi=1.5, xhdpi=2, xxhdpi=3, xxxhdpi=4).items():
    n = int(48 * k); I.resize((n, n), L).save(A / f'mipmap-{d}/ic_launcher.png')
    m = Image.new('L', (n * 4, n * 4), 0); ImageDraw.Draw(m).ellipse((0, 0, n * 4, n * 4), fill=255); r = I.resize((n, n), L).convert('RGBA'); r.putalpha(m.resize((n, n), L)); r.save(A / f'mipmap-{d}/ic_launcher_round.png')
    # אייקון מסתגל: המערכת חותכת עד 72 מתוך 108, ולכן התמונה ממלאת 84 והשוליים ממשיכים את הצבע שלה
    f = int(108 * k); s = int(84 * k); w = Image.new('RGB', (f, f), BG); w.paste(I.resize((f, f), L)); o = (f - s) // 2; w.paste(I.resize((s, s), L), (o, o)); w.save(A / f'mipmap-{d}/ic_launcher_foreground.png')
for p in A.glob('drawable*/splash.png'): z = Image.open(p).size; Image.new('RGB', z, BG).save(p)
X = R / 'ios/App/App/Assets.xcassets'
for p in X.glob('AppIcon.appiconset/*.png'): I.resize(Image.open(p).size, L).save(p)
for p in X.glob('Splash.imageset/*.png'): Image.new('RGB', Image.open(p).size, BG).save(p)
print('אייקונים מוכנים')
