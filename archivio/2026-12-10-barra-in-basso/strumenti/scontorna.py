"""Toglie lo sfondo bianco (solo quello collegato ai bordi, così il bianco dentro il personaggio resta).
Uso: python3 -I scontorna.py <entrata> <uscita.png> [soglia]"""
import sys
from collections import deque
from PIL import Image, ImageFilter
im = Image.open(sys.argv[1]).convert('RGB'); w, h = im.size; px = im.load()
T = int(sys.argv[3]) if len(sys.argv) > 3 else 236
fuori = bytearray(w * h); q = deque()
for x in range(w): q.extend([(x, 0), (x, h - 1)])
for y in range(h): q.extend([(0, y), (w - 1, y)])
while q:
    x, y = q.popleft(); i = y * w + x
    if fuori[i] or min(px[x, y]) < T: continue
    fuori[i] = 1
    for a, b in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
        if 0 <= a < w and 0 <= b < h and not fuori[b * w + a]: q.append((a, b))
m = Image.frombytes('L', (w, h), bytes(0 if v else 255 for v in fuori)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
out = im.convert('RGBA'); out.putalpha(m); out.crop(m.point(lambda v: 255 if v > 20 else 0).getbbox()).save(sys.argv[2])
