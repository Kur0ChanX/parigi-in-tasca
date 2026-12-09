"""Foglio di lavoro: più immagini affiancate su scacchiera (mostra la trasparenza), fascia gialla in alto.
Uso: python3 -I foglio.py <uscita.png> "<scritta>" <img1> [<img2> ...]"""
import sys
from PIL import Image, ImageDraw, ImageFont

out, scritta, *imgs = sys.argv[1:]
C = 260
W = C * len(imgs) + 10 * (len(imgs) + 1)
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 20)
tela = Image.new('RGB', (W, C + 70), (214, 168, 0))
d = ImageDraw.Draw(tela)
d.text((10, 8), scritta, font=F, fill=(0, 0, 0))
for i, p in enumerate(imgs):
    im = Image.open(p).convert('RGBA')
    im.thumbnail((C, C))
    sc = Image.new('RGBA', (C, C), (255, 255, 255, 255))
    ds = ImageDraw.Draw(sc)
    for y in range(0, C, 20):
        for x in range(0, C, 20):
            if (x // 20 + y // 20) % 2:
                ds.rectangle([x, y, x + 19, y + 19], fill=(205, 205, 205, 255))
    sc.alpha_composite(im, ((C - im.width) // 2, (C - im.height) // 2))
    x = 10 + i * (C + 10)
    tela.paste(sc.convert('RGB'), (x, 50))
    d.text((x, C + 52), str(i + 1), font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 14), fill=(0, 0, 0))
tela.save(out)
