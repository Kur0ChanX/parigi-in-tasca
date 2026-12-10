"""Icone della barra in basso: personaggi Disney INTERI (Mario 10/12: «non tagliargli il cucchiaino, il genio intero»).
Solo il bordo trasparente si toglie; il personaggio resta tutto. Uso: python3 -I icone.py <cartella immagini> <cartella uscita> [foglio.png]"""
import sys
from PIL import Image, ImageDraw

SRC, OUT = sys.argv[1], sys.argv[2]
FILE = {  # chiave del tasto: immagine di partenza (trasparente)
    'adesso': 'malefica.png',       # Malefica col corvo: immagine di Mario 10/12, scontornata (prima Tockins, Disney Wiki «Cogsworth transparent.png»)
    'domenica': 'jack-faccia.img',  # Jack col cappello da Babbo Natale (Nightmare Before Christmas), Disney Wiki «Disney Emoji Blitz - Pin Emoji - Santa Jack.png» (Mario 10/12: B)
    'mangiare': 'remy.png',         # Rémy col cucchiaio: immagine di Mario, scontornata con scontorna.py
    'disney': 'topolino.img',       # Topolino, Disney Wiki «Mickey Mouse image transparent.png»
    'ritorno': 'dumbo.png',         # Dumbo in volo con Timoteo: immagine di Mario, scontornata
    'info': 'genio.png',            # Genio col cilindro: immagine di Mario, già trasparente
}
ALTO, LARGO = 132, 168  # pixel veri: 3 volte la casella del tasto (44 x 56)
icone = {}
for k, f in FILE.items():
    im = Image.open(f'{SRC}/{f}').convert('RGBA')
    im = im.crop(im.getchannel('A').point(lambda v: 255 if v > 20 else 0).getbbox())  # solo il bordo vuoto
    im.thumbnail((LARGO, ALTO), Image.LANCZOS)
    im.save(f'{OUT}/nav-{k}.webp', 'WEBP', quality=88, method=6)
    icone[k] = im
if len(sys.argv) > 3:
    s = Image.new('RGB', (6 * 180, 170), (15, 24, 61)); dr = ImageDraw.Draw(s)
    for i, (k, q) in enumerate(icone.items()):
        s.paste(q, (i * 180 + 6, 6), q); dr.text((i * 180 + 10, 150), k, fill='white')
    s.save(sys.argv[3])
