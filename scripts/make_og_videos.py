# og-videos.png 1200x630 e iconos de la app (blanco + coral). Uso: python3 scripts/make_og_videos.py assets
import sys
from PIL import Image, ImageDraw, ImageFont
OUT = sys.argv[1] if len(sys.argv) > 1 else 'assets'
F = '/usr/share/fonts/opentype/inter/'
ACC = (255, 56, 92); ACC2 = (215, 4, 102); INK = (34, 34, 34); MUT = (106, 106, 106)
W, H = 1200, 630
def grad(w, h):
    g = Image.new('RGB', (w, h))
    px = g.load()
    for x in range(w):
        for y in range(h):
            t = (x / w * .6 + y / h * .4)
            px[x, y] = tuple(int(ACC[i] + (ACC2[i] - ACC[i]) * t) for i in range(3))
    return g
def pin(d, x, y, s, fill, play):
    r = s * .5
    d.ellipse((x - r, y - r * 1.1, x + r, y + r * .9), fill=fill)
    d.polygon([(x - r * .72, y + r * .35), (x + r * .72, y + r * .35), (x, y + r * 1.5)], fill=fill)
    tr = r * .42
    d.polygon([(x - tr * .55, y - r * .1 - tr * .7), (x - tr * .55, y - r * .1 + tr * .7), (x + tr * .75, y - r * .1)], fill=play)
img = Image.new('RGB', (W, H), 'white')
d = ImageDraw.Draw(img)
lg = grad(64, 64); m = Image.new('L', (64, 64), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, 63, 63), 18, fill=255)
img.paste(lg, (70, 60), m)
pin(d, 102, 90, 40, 'white', ACC)
d.text((150, 64), 'linkveo', font=ImageFont.truetype(F + 'Inter-ExtraBold.otf', 46), fill=ACC)
big = ImageFont.truetype(F + 'Inter-ExtraBold.otf', 60)
d.text((70, 200), 'Graba hoteles, restaurantes,', font=big, fill=INK)
d.text((70, 272), 'museos y planes.', font=big, fill=INK)
d.text((70, 350), 'Gana con cada reserva.', font=big, fill=ACC)
d.text((72, 452), 'Misiones en el mapa · vídeos reales y verificados', font=ImageFont.truetype(F + 'Inter-SemiBold.otf', 30), fill=MUT)
bt = grad(400, 66); bm = Image.new('L', (400, 66), 0); ImageDraw.Draw(bm).rounded_rectangle((0, 0, 399, 65), 16, fill=255)
img.paste(bt, (70, 512), bm)
d.text((98, 527), 'Ver misiones cerca  →', font=ImageFont.truetype(F + 'Inter-Bold.otf', 29), fill='white')
# móvil con el mapa
d.rounded_rectangle((930, 120, 1140, 600), 36, fill=(26, 26, 26))
d.rounded_rectangle((942, 132, 1128, 588), 28, fill=(242, 239, 233))
for x in range(942, 1128, 46): d.line([(x, 132), (x, 588)], fill='white', width=6)
for y in range(140, 588, 46): d.line([(942, y), (1128, y)], fill='white', width=6)
for (x, y, v) in [(985, 200, 0), (1080, 240, 1), (1040, 320, 0), (975, 372, 0), (1095, 410, 1)]:
    d.ellipse((x - 14, y - 14, x + 14, y + 14), fill=INK if v else 'white', outline=INK if v else ACC, width=4)
d.rounded_rectangle((952, 470, 1118, 576), 14, fill='white')
d.text((964, 480), 'Hotel Mirador', font=ImageFont.truetype(F + 'Inter-Bold.otf', 18), fill=INK)
d.text((964, 504), 'a 120 m · misión', font=ImageFont.truetype(F + 'Inter-Medium.otf', 14), fill=MUT)
gb = grad(142, 32); gm = Image.new('L', (142, 32), 0); ImageDraw.Draw(gm).rounded_rectangle((0, 0, 141, 31), 9, fill=255)
img.paste(gb, (964, 532), gm)
d.text((1000, 537), 'Grabar', font=ImageFont.truetype(F + 'Inter-Bold.otf', 18), fill='white')
img.save(OUT + '/og-videos.png', optimize=True)
def icon(size, name, full=False):
    S = size * 4
    g = grad(S, S)
    mask = Image.new('L', (S, S), 0); md = ImageDraw.Draw(mask)
    if full: md.rectangle((0, 0, S, S), fill=255)
    else: md.rounded_rectangle((0, 0, S - 1, S - 1), int(S * .28), fill=255)
    im = Image.new('RGBA', (S, S), (0, 0, 0, 0)); im.paste(g, (0, 0), mask)
    dd = ImageDraw.Draw(im)
    c = S / 2; sc = S * (.5 if full else .58)
    pin(dd, c, c - S * .02, sc, 'white', ACC)
    im.resize((size, size), Image.LANCZOS).save(OUT + '/' + name, optimize=True)
icon(180, 'apple-touch-icon.png', True); icon(192, 'icon-192.png'); icon(512, 'icon-512.png', True)
print('ok')
