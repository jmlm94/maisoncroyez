#!/usr/bin/env python3
"""Reference pack for the magnesium bath soak (owner 2026-11-30: "a guide with carousel/grid of images as well as the
product info I can use on higgsfield as a reference to build some drama Ads with the product", pouch assumed 250 g).
Makes, from pictures already in the repo (nothing new is generated):
  sheets/  one 16:9 product sheet per scent and one for the range, no text added, to upload as the product reference
  refs/    the single pictures, JPEG, long side 1600
  web/     small WebP copies for the guide page
usage: python3 make-pack.py   (needs Pillow)"""
import os
from PIL import Image, ImageOps
D = os.path.dirname(os.path.abspath(__file__))
P = os.path.join(D, '..', '..', '..', 'pages', 'bath-soak', 'img')
A = os.path.join(D, '..', 'img')
BG = (249, 246, 238)  # Cream
def src(name): return os.path.join(A if name.startswith('@') else P, name.lstrip('@') + '.webp')
def load(name): return Image.open(src(name)).convert('RGB')
def fill(im, w, h, cx=.5, cy=.5): return ImageOps.fit(im, (w, h), Image.LANCZOS, centering=(cx, cy))

# name in the pack: (source, what it is for)
REFS = [
    ('01-unwind-front', 'soak-unwind', 'Unwind, front'),
    ('02-be-here-front', 'soak-be-here', 'Be here, front'),
    ('03-drift-off-front', 'soak-drift-off', 'Drift off, front'),
    ('04-range-front', 'soak-lineup', 'The three scents'),
    ('05-range-on-the-tub', '@r2-three', 'Size next to a hand'),
    ('06-unwind-pour', '@r2-pour', 'Pouring, held in one hand'),
    ('07-drift-off-pour', '@pour-lavender', 'Pouring under the tap'),
    ('08-unwind-evening', 'soak-dusk', 'On the tub at night'),
    ('09-be-here-on-the-tub', '@r3-prep', 'On the tub by day'),
    ('10-drift-off-foot-soak', 'foot-soak', 'Foot soak'),
    ('11-be-here-foot-soak', '@r5-foot-b', 'Pouring into a basin'),
    ('12-flakes', 'flakes', 'The flakes, close'),
    ('13-unwind-sandalwood', 'scent-unwind', 'Unwind with sandalwood'),
    ('14-be-here-eucalyptus', 'scent-be-here', 'Be here with eucalyptus'),
    ('15-drift-off-lavender', 'scent-drift-off', 'Drift off with lavender'),
    ('16-unwind-in-hand', '@r3-honest', 'Held up, for size'),
]
# sheet: the front picture large on the left, four supporting pictures on the right
SHEETS = {
    'unwind': ('soak-unwind', ['scent-unwind', 'soak-dusk', '@r2-pour', 'flakes']),
    'be-here': ('soak-be-here', ['scent-be-here', '@r3-prep', '@r5-foot-b', 'flakes']),
    'drift-off': ('soak-drift-off', ['scent-drift-off', '@pour-lavender', 'foot-soak', 'flakes']),
}
W, H, G = 2048, 1152, 12
for d in ('sheets', 'refs', 'web'): os.makedirs(os.path.join(D, d), exist_ok=True)
for key, (front, four) in SHEETS.items():
    s = Image.new('RGB', (W, H), BG)
    s.paste(fill(load(front), H, H), (0, 0))
    cw, ch = (W - H - 2 * G) // 2, (H - G) // 2
    for i, n in enumerate(four):
        s.paste(fill(load(n), cw, ch), (H + G + (i % 2) * (cw + G), (i // 2) * (ch + G)))
    s.save(os.path.join(D, 'sheets', 'sheet-%s.jpg' % key), quality=90)
    s.resize((1200, 675), Image.LANCZOS).save(os.path.join(D, 'web', 'sheet-%s.webp' % key), 'WEBP', quality=72, method=6)
rw = 808; lw = W - rw - G  # the three fronts uncropped on the left (on their own wall colour), the hand-for-size picture on the right
line = load('soak-lineup'); s = Image.new('RGB', (W, H), line.getpixel((8, 8)))
lh = lw * line.size[1] // line.size[0]; s.paste(line.resize((lw, lh), Image.LANCZOS), (0, (H - lh) // 2))
s.paste(Image.new('RGB', (G, H), BG), (lw, 0)); s.paste(fill(load('@r2-three'), rw, H), (lw + G, 0))
s.save(os.path.join(D, 'sheets', 'sheet-range.jpg'), quality=90)
s.resize((1200, 675), Image.LANCZOS).save(os.path.join(D, 'web', 'sheet-range.webp'), 'WEBP', quality=72, method=6)
for name, source, _ in REFS:
    im = load(source); r = im.copy(); r.thumbnail((1600, 1600), Image.LANCZOS); r.save(os.path.join(D, 'refs', name + '.jpg'), quality=88)
    t = fill(im, 560, 560); t.save(os.path.join(D, 'web', name + '.webp'), 'WEBP', quality=68, method=6)
tot = lambda d: sum(os.path.getsize(os.path.join(D, d, f)) for f in os.listdir(os.path.join(D, d)))
print('sheets', len(os.listdir(os.path.join(D, 'sheets'))), tot('sheets') // 1024, 'KB | refs', len(os.listdir(os.path.join(D, 'refs'))), tot('refs') // 1024, 'KB | web', tot('web') // 1024, 'KB')
