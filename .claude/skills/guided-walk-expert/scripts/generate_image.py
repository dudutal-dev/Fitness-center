#!/usr/bin/env python3
"""יוצר תמונת מסך להליכה דרך ElevenLabs. שימוש: generate_image.py <שם מ-image-prompts.json> [--wide] [--out תיקייה] [--list]
מפתח: משתנה הסביבה ELEVENLABS_API_KEY. בסביבה שמזריקה את המפתח בעצמה (Claude בענן) אין צורך במשתנה. לא לכתוב מפתח בקובץ."""
import argparse, json, os, pathlib, sys, time, urllib.error, urllib.request

API = 'https://api.elevenlabs.io/v1/flows/image'
SPEC = pathlib.Path(__file__).parent.parent / 'assets/ui/image-prompts.json'


def call(url, body=None):
    req = urllib.request.Request(url, data=json.dumps(body).encode() if body else None,
                                 headers={'Content-Type': 'application/json', 'xi-api-key': os.environ.get('ELEVENLABS_API_KEY', 'injected-by-proxy')})
    try:
        return json.loads(urllib.request.urlopen(req, timeout=60).read())
    except urllib.error.HTTPError as e:
        sys.exit(f'ElevenLabs {e.code}: {e.read()[:300].decode(errors="replace")}')


def main():
    spec = json.loads(SPEC.read_text(encoding='utf-8'))
    a = argparse.ArgumentParser(); a.add_argument('name', nargs='?', choices=list(spec['images'])); a.add_argument('--wide', action='store_true')
    a.add_argument('--out', default='.'); a.add_argument('--list', action='store_true'); a = a.parse_args()
    if a.list or not a.name:
        return print('\n'.join(f'{k:<12} {v["he"]}' for k, v in spec['images'].items()))
    prompt = spec['images'][a.name]['prompt'] + (spec['wide'] if a.wide else '') + ' ' + spec['style']
    job = call(API, dict(model_id=spec['model_id'], resolution='2K', aspect_ratio='16:9' if a.wide else '9:16', prompt=prompt))['id']
    for _ in range(30):
        time.sleep(3); r = call(f'{API}/{job}')
        if r['status'] == 'completed':
            f = pathlib.Path(a.out) / f'{a.name}{"-wide" if a.wide else ""}.png'
            f.write_bytes(urllib.request.urlopen(r['content_url'], timeout=60).read()); return print(f)
        if r['status'] == 'failed': sys.exit(f'נכשל: {str(r)[:300]}')
    sys.exit(f'לא הסתיים בזמן: {job}')


if __name__ == '__main__':
    main()
