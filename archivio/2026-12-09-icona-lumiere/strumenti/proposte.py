"""Tre proposte d'icona «Lumière» da immagini vere (512×512). Salva in scratchpad/prop/."""
import os
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance

D = '/tmp/claude-0/s/747360210079/scratchpad/'
os.makedirs(D + 'prop', exist_ok=True)
S = 512
BLU = (10, 18, 48)


def fondo_notte(s=S):
    """Blu notte della guida (#0A1230) più chiaro al centro."""
    im = Image.new('RGB', (s, s), BLU)
    al = Image.new('L', (s, s), 0)
    ImageDraw.Draw(al).ellipse([s * .05, s * .02, s * .95, s * .92], fill=255)
    al = al.filter(ImageFilter.GaussianBlur(s * .14))
    im.paste(Image.new('RGB', (s, s), (34, 52, 120)), (0, 0), al)
    return im


def alone(im, cx, cy, r, col=(255, 196, 90), forza=200):
    """Luce calda dietro il soggetto (le candele di Lumière)."""
    al = Image.new('L', im.size, 0)
    ImageDraw.Draw(al).ellipse([cx - r, cy - r, cx + r, cy + r], fill=forza)
    al = al.filter(ImageFilter.GaussianBlur(r * .45))
    im.paste(Image.new('RGB', im.size, col), (0, 0), al)


lum = Image.open(D + 'icona-dl/lum-a.png').convert('RGBA')
lum = lum.crop(lum.getchannel('A').getbbox())


def metti_lumiere(im, alt, cx, base):
    l = lum.copy()
    l = l.resize((int(l.width * alt / l.height), alt), Image.LANCZOS)
    # ombra morbida per staccarlo dal fondo
    om = Image.new('RGBA', l.size, (0, 0, 0, 0))
    om.putalpha(l.getchannel('A').point(lambda a: int(a * .55)))
    om = om.filter(ImageFilter.GaussianBlur(6))
    x, y = int(cx - l.width / 2), int(base - alt)
    im.alpha_composite(om, (x + 4, y + 6))
    im.alpha_composite(l, (x, y))


# A · Lumière sul blu notte con la luce delle candele
a = fondo_notte()
alone(a, S * .5, S * .36, S * .40, col=(255, 186, 70), forza=235)
a = a.convert('RGBA')
metti_lumiere(a, int(S * .84), S * .5, S * .93)
a.convert('RGB').save(D + 'prop/A-lumiere.png')

# B · Topolino e Minnie a Natale (foto vera Disney Parks Blog), ritaglio quadrato sui due
mm = Image.open(D + 'icona-dl/mm.jpg').convert('RGB')
lato = 800
x0, y0 = 400, 30
b = mm.crop((x0, y0, x0 + lato, y0 + lato)).resize((S, S), Image.LANCZOS)
b = ImageEnhance.Color(b).enhance(1.08)
b.save(D + 'prop/B-topolino-minnie.png')

# C · castello di Disneyland Paris (foto vera) verso sera + Lumière davanti
c = Image.open(D + 'icona-dl/castello.jpg').convert('RGB')
lato = 2400
cx0 = 600
c = c.crop((cx0, 0, cx0 + lato, lato)).resize((S, S), Image.LANCZOS)
c = ImageEnhance.Brightness(c).enhance(.62)
sera = Image.new('RGB', (S, S), (22, 34, 96))
c = Image.blend(c, sera, .38)
alone(c, S * .72, S * .62, S * .26, forza=170)
c = c.convert('RGBA')
metti_lumiere(c, int(S * .56), S * .74, S * .98)
c.convert('RGB').save(D + 'prop/C-castello-lumiere.png')
print('ok')
