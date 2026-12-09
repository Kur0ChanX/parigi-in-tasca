"""Icone della barra in basso da immagini Disney vere (Disney Wiki): ritaglio del personaggio, quadrato trasparente.
Uso: python3 -I icone.py <cartella immagini> <cartella uscita> [foglio.png]"""
import sys
from PIL import Image, ImageDraw

SRC, OUT = sys.argv[1], sys.argv[2]
# chiave: (file, ritaglio in frazioni del riquadro del personaggio: x0, y0, x1, y1)
CROP = {
    'adesso': ('3.img', (0.05, 0.0, 0.95, 0.58)),     # Tockins (La Bella e la Bestia): l'orologio
    'domenica': ('30.img', (0.18, 0.0, 1.0, 0.68)),   # Marie (Gli Aristogatti): Parigi
    'mangiare': ('41.img', (0.18, 0.12, 0.98, 0.58)),  # Rémy chef (Ratatouille)
    'disney': ('9.img', (0.08, 0.0, 0.92, 0.52)),     # Topolino
    'ritorno': ('40.img', (0.0, 0.0, 1.0, 1.0)),      # Dumbo: si vola a casa
    'info': ('42.img', (0.52, 0.0, 0.97, 0.44)),       # Genio (Aladdin): vi aiuta
}
LATO = 108
icone = {}
for k, (f, (a, b, c, d)) in CROP.items():
    im = Image.open(f'{SRC}/{f}').convert('RGBA')
    x0, y0, x1, y1 = im.getchannel('A').point(lambda v: 255 if v > 20 else 0).getbbox()
    w, h = x1 - x0, y1 - y0
    im = im.crop((int(x0 + a * w), int(y0 + b * h), int(x0 + c * w), int(y0 + d * h)))
    bb = im.getchannel('A').point(lambda v: 255 if v > 20 else 0).getbbox()
    im = im.crop(bb)
    im.thumbnail((LATO * 4 // 3, LATO), Image.LANCZOS) if im.width > im.height * 1.2 else im.thumbnail((LATO, LATO), Image.LANCZOS)
    im.thumbnail((LATO * 4 // 3, LATO), Image.LANCZOS) if im.width > im.height * 1.2 else None
    q = im
    q.save(f'{OUT}/nav-{k}.webp', 'WEBP', quality=88, method=6)
    icone[k] = q
if len(sys.argv) > 3:
    s = Image.new('RGB', (6 * 110, 130), (15, 24, 61)); dr = ImageDraw.Draw(s)
    for i, (k, q) in enumerate(icone.items()):
        s.paste(q, (i * 110 + 7, 7), q); dr.text((i * 110 + 10, 110), k, fill='white')
    s.save(sys.argv[3])
