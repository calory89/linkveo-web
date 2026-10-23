# og-videos.png 1200x630 e iconos de la app (negro + lima). Uso: python3 scripts/make_og_videos.py assets
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
OUT = sys.argv[1] if len(sys.argv) > 1 else 'assets'
F = '/usr/share/fonts/opentype/inter/'
LIME = (212, 255, 58); INK = (11, 11, 12)
W, H = 1200, 630
img = Image.new('RGBA', (W, H), INK + (255,))
glow = Image.new('RGBA', (W, H), (0, 0, 0, 0)); gd = ImageDraw.Draw(glow)
gd.ellipse((820, -220, 1420, 380), fill=LIME + (90,))
img = Image.alpha_composite(img, glow.filter(ImageFilter.GaussianBlur(110)))
d = ImageDraw.Draw(img)
def pin(d, x, y, s, fill, play):
    r = s * .5
    d.ellipse((x - r, y - r * 1.1, x + r, y + r * .9), fill=fill)
    d.polygon([(x - r * .72, y + r * .35), (x + r * .72, y + r * .35), (x, y + r * 1.5)], fill=fill)
    tr = r * .42
    d.polygon([(x - tr * .55, y - r * .1 - tr * .7), (x - tr * .55, y - r * .1 + tr * .7), (x + tr * .75, y - r * .1)], fill=play)
d.rounded_rectangle((70, 60, 134, 124), 18, fill='white')
pin(d, 102, 90, 42, INK, 'white')
d.ellipse((124, 52, 142, 70), fill=LIME)
d.text((154, 66), 'linkveo', font=ImageFont.truetype(F + 'Inter-ExtraBold.otf', 46), fill='white')
big = ImageFont.truetype(F + 'Inter-ExtraBold.otf', 72)
d.text((70, 200), 'Graba hoteles.', font=big, fill='white')
d.rounded_rectangle((58, 292, 82 + d.textlength('Gana con cada reserva.', font=big), 382), 14, fill=LIME)
d.text((70, 294), 'Gana con cada reserva.', font=big, fill=INK)
d.text((72, 430), 'Misiones en el mapa · vídeos reales y verificados', font=ImageFont.truetype(F + 'Inter-SemiBold.otf', 32), fill=(200, 200, 194))
d.rounded_rectangle((70, 500, 470, 566), 16, fill=LIME)
d.text((96, 514), 'Ver misiones cerca  →', font=ImageFont.truetype(F + 'Inter-Bold.otf', 30), fill=INK)
# phone with map
d.rounded_rectangle((930, 130, 1140, 590), 36, fill=(28, 28, 30))
d.rounded_rectangle((942, 142, 1128, 578), 28, fill=(230, 232, 220))
for x in range(942, 1128, 46): d.line([(x, 142), (x, 578)], fill='white', width=6)
for y in range(150, 578, 46): d.line([(942, y), (1128, y)], fill='white', width=6)
for (x, y, v) in [(985, 210, 0), (1080, 250, 1), (1040, 330, 0), (975, 380, 0), (1095, 420, 1)]:
    d.ellipse((x - 11, y - 11, x + 11, y + 11), fill=INK if v else LIME, outline=LIME if v else INK, width=4)
d.rounded_rectangle((952, 480, 1118, 566), 14, fill='white')
d.text((964, 490), 'Hotel Mirador', font=ImageFont.truetype(F + 'Inter-Bold.otf', 18), fill=INK)
d.rounded_rectangle((964, 522, 1106, 554), 9, fill=LIME)
d.text((990, 527), 'Grabar', font=ImageFont.truetype(F + 'Inter-Bold.otf', 18), fill=INK)
img.convert('RGB').save(OUT + '/og-videos.png', optimize=True)
def icon(size, name, full=False):
    S = size * 4
    im = Image.new('RGBA', (S, S), (0, 0, 0, 0)); dd = ImageDraw.Draw(im)
    if full: dd.rectangle((0, 0, S, S), fill=INK)
    else: dd.rounded_rectangle((0, 0, S - 1, S - 1), int(S * .28), fill=INK)
    c = S / 2; sc = S * (.5 if full else .58)
    pin(dd, c, c - S * .02, sc, 'white', INK)
    dd.ellipse((S * .70, S * .13, S * .84, S * .27), fill=LIME)
    im.resize((size, size), Image.LANCZOS).save(OUT + '/' + name, optimize=True)
icon(180, 'apple-touch-icon.png', True); icon(192, 'icon-192.png'); icon(512, 'icon-512.png', True)
print('ok')
