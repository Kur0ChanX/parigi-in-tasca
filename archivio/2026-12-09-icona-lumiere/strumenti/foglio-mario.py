"""Foglio per Mario: icona di adesso + 3 proposte, grandi e a misura di schermata del telefono."""
from PIL import Image, ImageDraw, ImageFont

D = '/tmp/claude-0/s/747360210079/scratchpad/'
R = '/home/user/parigi-in-tasca/dicembre/'
FB = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
FN = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
W = 900
prop = [('1', 'Lumière', D + 'prop/A-lumiere.png'),
        ('2', 'Topolino e Minnie', D + 'prop/B-topolino-minnie.png'),
        ('3', 'Castello', D + 'prop/C-castello-lumiere.png')]


def tonda(p, s, r=.22):
    im = Image.open(p).convert('RGB').resize((s, s), Image.LANCZOS)
    m = Image.new('L', (s, s), 0)
    ImageDraw.Draw(m).rounded_rectangle([0, 0, s - 1, s - 1], radius=int(s * r), fill=255)
    out = Image.new('RGBA', (s, s), (0, 0, 0, 0))
    out.paste(im, (0, 0), m)
    return out


tela = Image.new('RGBA', (W, 1060), (14, 20, 44, 255))
d = ImageDraw.Draw(tela)
d.rectangle([0, 0, W, 118], fill=(37, 72, 160))
d.text((24, 16), 'PROPOSTE · icona «Lumière»', font=ImageFont.truetype(FB, 44), fill='white')
d.text((24, 72), 'da immagini Disney vere · scegli 1, 2 o 3', font=ImageFont.truetype(FN, 30), fill='white')

# adesso
d.text((24, 146), 'Adesso:', font=ImageFont.truetype(FN, 30), fill=(200, 205, 220))
tela.alpha_composite(tonda(R + 'icona-512.png', 96), (160, 132))

# le tre proposte grandi
s, gap = 260, 25
y = 262
for i, (n, nome, p) in enumerate(prop):
    x = 10 + gap + i * (s + gap)
    tela.alpha_composite(tonda(p, s), (x, y))
    d.text((x, y + s + 12), n, font=ImageFont.truetype(FB, 44), fill=(255, 210, 90))
    d.text((x + 40, y + s + 22), nome, font=ImageFont.truetype(FN, 26), fill='white')

# come sul telefono: misura vera delle icone nella schermata Home
y2 = 660
d.rectangle([0, y2, W, 1060], fill=(46, 58, 92))
d.text((24, y2 + 18), 'Grandi come sul telefono:', font=ImageFont.truetype(FN, 30), fill='white')
for i, (n, nome, p) in enumerate(prop):
    x = 85 + i * 290
    tela.alpha_composite(tonda(p, 150), (x, y2 + 90))
    for testo, f, yy, col in ((n, ImageFont.truetype(FB, 40), 255, (255, 210, 90)),
                              ('Lumière', ImageFont.truetype(FN, 26), 310, 'white')):
        d.text((x + 75 - d.textlength(testo, font=f) / 2, y2 + yy), testo, font=f, fill=col)
tela.convert('RGB').save(D + 'icona-proposte.png')
print('margini grandi', 35, W - (35 + 3 * 260 + 2 * 25), '· piccole', 85, W - (85 + 2 * 290 + 150))
p = tela.convert('RGB')
p.thumbnail((600, 600))
p.save(D + 'icona-proposte-p.jpg', quality=82)
