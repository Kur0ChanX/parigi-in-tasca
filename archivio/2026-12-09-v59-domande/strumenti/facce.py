"""Facce di Jack dall'immagine di Mario (9/12 23:00, «ritagliare le facce di Jack… tutti diversi»; 23:25 «ti autorizzo»):
24 facce (salta la prima, la scritta «JACK»), sfondo nero tolto (trasparente), occhi e bocca restano neri, cuori e lingua rossi.
Uscita: foglio 6×4 di caselle 64×64 in WebP con trasparenza + anteprima per il controllo.
Uso: python3 -I facce.py <immagine> <uscita.webp> <anteprima.png>"""
import sys
from collections import deque
import numpy as np
from PIL import Image, ImageFilter

src, out, prev = sys.argv[1:4]
im = Image.open(src).convert('RGB')
a = np.asarray(im).astype(int)
H, W = a.shape[:2]
bianco = a.min(axis=2) > 150
rosso = (a[:, :, 0] > 140) & (a[:, :, 1] < 90) & (a[:, :, 2] < 90)
# teste: le 25 caselle trovate (righe e colonne della griglia)
xs = [69, 310, 555, 797, 1038]
ys = [90, 325, 551, 780, 1017]
CELLA, MARG = 64, 22
facce = []
for r, y0 in enumerate(ys):
    for c, x0 in enumerate(xs):
        if r == 0 and c == 0:
            continue  # la scritta «JACK», non è una faccia
        if r == 4 and c == 1:
            x0 = 303
        bx0, by0 = max(0, x0 - MARG), max(0, y0 - MARG)
        bx1, by1 = min(W, x0 + 192 + MARG), min(H, y0 + 192 + MARG)
        pezzo = (bianco | rosso)[by0:by1, bx0:bx1]
        # solo i pezzi grandi attaccati alla testa (niente lettere della filigrana intorno)
        h, w = pezzo.shape
        lab = np.zeros((h, w), int)
        grandi = np.zeros((h, w), bool)
        n = 0
        for yy in range(h):
            for xx in range(w):
                if pezzo[yy, xx] and not lab[yy, xx]:
                    n += 1; q = deque([(yy, xx)]); lab[yy, xx] = n; px = []
                    while q:
                        cy, cx = q.popleft(); px.append((cy, cx))
                        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                            ny, nx = cy + dy, cx + dx
                            if 0 <= ny < h and 0 <= nx < w and pezzo[ny, nx] and not lab[ny, nx]:
                                lab[ny, nx] = n; q.append((ny, nx))
                    if len(px) > 600:
                        for cy, cx in px:
                            grandi[cy, cx] = True
        # riempie i buchi (occhi, naso, bocca restano dentro la sagoma)
        fuori = np.zeros((h, w), bool)
        q = deque([(yy, xx) for yy in range(h) for xx in (0, w - 1)] + [(yy, xx) for xx in range(w) for yy in (0, h - 1)])
        for yy, xx in q:
            if not grandi[yy, xx]:
                fuori[yy, xx] = True
        q = deque([(yy, xx) for yy, xx in q if fuori[yy, xx]])
        while q:
            cy, cx = q.popleft()
            for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                ny, nx = cy + dy, cx + dx
                if 0 <= ny < h and 0 <= nx < w and not grandi[ny, nx] and not fuori[ny, nx]:
                    fuori[ny, nx] = True; q.append((ny, nx))
        sagoma = Image.fromarray(((~fuori) * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.2))
        rgba = im.crop((bx0, by0, bx1, by1)).convert('RGBA')
        rgba.putalpha(sagoma)
        bb = rgba.getbbox()
        rgba = rgba.crop(bb)
        lato = max(rgba.size)
        quad = Image.new('RGBA', (lato, lato), (0, 0, 0, 0))
        quad.paste(rgba, ((lato - rgba.width) // 2, (lato - rgba.height) // 2))
        facce.append(quad.resize((CELLA - 4, CELLA - 4), Image.LANCZOS))
foglio = Image.new('RGBA', (CELLA * 6, CELLA * 4), (0, 0, 0, 0))
for i, f in enumerate(facce):
    foglio.paste(f, ((i % 6) * CELLA + 2, (i // 6) * CELLA + 2))
foglio.save(out, 'WEBP', quality=88, method=6)
# anteprima: il foglio su blu notte (come la pagina), ingrandito 2 volte
sf = Image.new('RGBA', foglio.size, (22, 34, 79, 255))
sf.alpha_composite(foglio)
sf.resize((foglio.width * 2, foglio.height * 2), Image.LANCZOS).convert('RGB').save(prev)
print(len(facce), 'facce', foglio.size)
