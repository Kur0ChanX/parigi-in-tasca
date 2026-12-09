"""Icona e anteprima del link della web app di dicembre da un'immagine Disney vera (v60, Controllo 42).
Mario 9/12: «l'icona la voglio creata tipo in stile Disney, però presa da immagini vere, non che la crei tu in vettoriale»;
23:5x sceglie la proposta 1: Lumière (La Bella e la Bestia) sul blu notte della guida con la luce delle candele.
Fonte: Disney Wiki, File:Lumiere-1900x1200transparent.png (copia in archivio/2026-12-09-icona-lumiere/lavoro/; fonti.md lì).
Uso: python3 -I tools/fai-icona-lumiere.py [cartella]   scrive icona-512/192/180, icona-maskable-512 (png) e anteprima.jpg
     (di base in dicembre/). Immagini nuove: alza ?v= in tools/fai-dicembre.py e in dicembre/manifest.webmanifest.
Sostituisce, per icone e anteprima, tools/fai-icone-dicembre.js (che resta per la luna della testata)."""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont

RADICE = Path(__file__).resolve().parent.parent
FONTE = RADICE / 'archivio/2026-12-09-icona-lumiere/lavoro/lumiere-disney-wiki.webp'
USCITA = Path(sys.argv[1]) if len(sys.argv) > 1 else RADICE / 'dicembre'
BLU, CHIARO, ORO = (10, 18, 48), (34, 52, 120), (255, 186, 70)
FB = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
FN = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'

lum = Image.open(FONTE).convert('RGBA')
lum = lum.crop(lum.getchannel('A').getbbox())


def macchia(misura, box, colore, forza, sfoca):
    """Una luce morbida: ellisse sfocata di quel colore, da incollare sul fondo."""
    al = Image.new('L', misura, 0)
    ImageDraw.Draw(al).ellipse(box, fill=forza)
    return Image.new('RGB', misura, colore), al.filter(ImageFilter.GaussianBlur(sfoca))


def fondo(l, a, cx, cy, r):
    """Blu notte (#0A1230) più chiaro attorno al soggetto, con la luce calda delle candele."""
    im = Image.new('RGB', (l, a), BLU)
    c, m = macchia((l, a), [cx - r * 1.25, cy - r * 1.3, cx + r * 1.25, cy + r * 1.3], CHIARO, 255, r * .38)
    im.paste(c, (0, 0), m)
    c, m = macchia((l, a), [cx - r, cy - r * .95, cx + r, cy + r * .75], ORO, 235, r * .45)
    im.paste(c, (0, 0), m)
    return im.convert('RGBA')


def metti(im, alt, cx, base):
    """Lumière alto «alt» px, centrato in cx, coi piedi a «base», con un'ombra morbida."""
    l = lum.resize((round(lum.width * alt / lum.height), alt), Image.LANCZOS)
    om = Image.new('RGBA', l.size, (0, 0, 0, 0))
    om.putalpha(l.getchannel('A').point(lambda v: int(v * .55)))
    om = om.filter(ImageFilter.GaussianBlur(max(2, alt // 70)))
    x, y = round(cx - l.width / 2), round(base - alt)
    im.alpha_composite(om, (x + alt // 110, y + alt // 75))
    im.alpha_composite(l, (x, y))


def icona(s, quota):
    """quota = altezza di Lumière sul lato; la maskable lo vuole dentro il cerchio dell'80% (Android taglia i bordi)."""
    im = fondo(s, s, s * .5, s * .40, s * .40)
    alt = round(s * quota)
    metti(im, alt, s * .5, s * .5 + alt * .52)
    return im.convert('RGB')


def main():
    USCITA.mkdir(parents=True, exist_ok=True)
    grande = icona(1024, .84)
    for lato in (512, 192, 180):
        grande.resize((lato, lato), Image.LANCZOS).save(USCITA / f'icona-{lato}.png', optimize=True)
    icona(1024, .62).resize((512, 512), Image.LANCZOS).save(USCITA / 'icona-maskable-512.png', optimize=True)
    # Anteprima del link 1200×630: scritte a sinistra, Lumière a destra
    a = fondo(1200, 630, 930, 300, 300)
    metti(a, 560, 930, 600)
    d = ImageDraw.Draw(a)
    d.text((64, 140), '13 – 17 dicembre 2026', font=ImageFont.truetype(FB, 34), fill=(246, 200, 95))
    d.text((56, 210), 'Lumière', font=ImageFont.truetype(FB, 118), fill=(241, 245, 255))
    d.text((64, 362), 'Parigi e Disneyland', font=ImageFont.truetype(FB, 42), fill=(246, 200, 95))
    d.text((64, 430), 'Mercatini, Disney e giorno per giorno', font=ImageFont.truetype(FN, 31), fill=(201, 212, 240))
    a.convert('RGB').save(USCITA / 'anteprima.jpg', quality=86, optimize=True)
    print('Scritte in', USCITA, ': icona-512/192/180, icona-maskable-512, anteprima.jpg')


if __name__ == '__main__':
    main()
