"""Mette una scritta in alto (fondo pieno) su un'immagine; salva anche una copia piccola per me.
Uso: python3 -I scritta.py <entrata.png> <uscita.png> <colore: verde|giallo|blu> "<riga 1>" ["<riga 2>"]"""
import sys
from PIL import Image, ImageDraw, ImageFont

src, out, col, *righe = sys.argv[1:]
FONDI = {'verde': (22, 128, 61), 'giallo': (214, 168, 0), 'blu': (37, 72, 160)}
im = Image.open(src).convert('RGB')
W = im.width
fs = max(28, W // 22)
try:
    f1 = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', fs)
    f2 = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', int(fs * .72))
except OSError:
    f1 = f2 = ImageFont.load_default()
h = int(fs * 1.6 + (fs * 1.15 if len(righe) > 1 else 0) + fs * .5)
tela = Image.new('RGB', (W, im.height + h), FONDI[col])
d = ImageDraw.Draw(tela)
testo = (0, 0, 0) if col == 'giallo' else (255, 255, 255)
d.text((fs // 2, int(fs * .35)), righe[0], font=f1, fill=testo)
if len(righe) > 1:
    d.text((fs // 2, int(fs * 1.75)), righe[1], font=f2, fill=testo)
tela.paste(im, (0, h))
tela.save(out, optimize=True)
p = tela.copy(); p.thumbnail((600, 600)); p.save(out.replace('.png', '-piccola.png'))
print('VERO', tela.size)
