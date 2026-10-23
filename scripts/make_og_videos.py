# og-videos.png 1200x630 para la app de vídeos (python3 scripts/make_og_videos.py assets)
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
out = (sys.argv[1] if len(sys.argv) > 1 else 'assets') + '/og-videos.png'
W, H = 1200, 630
img = Image.new('RGB', (W, H), '#14093a')
g = Image.new('RGB', (W, H))
d = ImageDraw.Draw(g)
for x in range(W):
    t = x / W
    r = int(0x1c + (0x6D - 0x1c) * t); gg = int(0x0f + (0x28 - 0x0f) * t); b = int(0x45 + (0xff - 0x45) * t)
    d.line([(x, 0), (x, H)], fill=(r, gg, b))
img = g
glow = Image.new('RGBA', (W, H), (0, 0, 0, 0)); gd = ImageDraw.Draw(glow)
gd.ellipse((760, -160, 1360, 440), fill=(192, 38, 211, 120)); gd.ellipse((-200, 380, 400, 900), fill=(198, 255, 61, 70))
img = Image.alpha_composite(img.convert('RGBA'), glow.filter(ImageFilter.GaussianBlur(90)))
d = ImageDraw.Draw(img)
F = '/usr/share/fonts/opentype/inter/'
bold = ImageFont.truetype(F + 'Inter-ExtraBold.otf', 70)
mid = ImageFont.truetype(F + 'Inter-SemiBold.otf', 34)
small = ImageFont.truetype(F + 'Inter-Bold.otf', 30)
# logo
d.rounded_rectangle((70, 62, 136, 128), 20, fill='#ffffff')
d.polygon([(95, 80), (95, 110), (120, 95)], fill='#6D28FF')
d.ellipse((126, 52, 146, 72), fill='#C6FF3D')
d.text((156, 70), 'linkveo', font=ImageFont.truetype(F + 'Inter-Bold.otf', 46), fill='white')
d.text((70, 200), 'Graba hoteles.', font=bold, fill='white')
d.text((70, 290), 'Gana con cada reserva.', font=bold, fill='#C6FF3D')
d.text((72, 430), 'Misiones en el mapa · vídeos reales y verificados', font=mid, fill=(235, 228, 255))
d.rounded_rectangle((70, 500, 520, 566), 18, fill='#C6FF3D')
d.text((98, 514), 'Ver misiones cerca  →', font=small, fill='#1a2400')
# phone
d.rounded_rectangle((930, 130, 1140, 590), 36, fill='#0b0a10')
d.rounded_rectangle((942, 142, 1128, 578), 28, fill='#6D28FF')
d.ellipse((1005, 270, 1065, 330), fill='white'); d.polygon([(1025, 285), (1025, 315), (1050, 300)], fill='#6D28FF')
d.rounded_rectangle((956, 512, 1114, 560), 12, fill='#C6FF3D')
d.text((978, 522), 'Reservar', font=ImageFont.truetype(F + 'Inter-Bold.otf', 24), fill='#1a2400')
img.convert('RGB').save(out, optimize=True)
print(out)

# Iconos de la app (violeta, pin con play)
def icon(size, name, pad=0):
    S = size * 4
    im = Image.new('RGBA', (S, S), (0, 0, 0, 0)); dd = ImageDraw.Draw(im)
    for y in range(S):
        t = y / S
        dd.line([(0, y), (S, y)], fill=(int(0x6D + (0xc0 - 0x6D) * t), int(0x28 + (0x26 - 0x28) * t), int(0xff + (0xd3 - 0xff) * t), 255))
    mask = Image.new('L', (S, S), 0); ImageDraw.Draw(mask).rounded_rectangle((0, 0, S - 1, S - 1), int(S * 0.28) if not pad else 0, fill=255)
    im.putalpha(mask)
    c = S / 2; r = S * (0.26 if not pad else 0.21)
    dd = ImageDraw.Draw(im)
    dd.ellipse((c - r, c - r * 1.15, c + r, c + r * 0.85), fill='white')
    dd.polygon([(c - r * .72, c + r * .35), (c + r * .72, c + r * .35), (c, c + r * 1.55)], fill='white')
    tr = r * .45
    dd.polygon([(c - tr * .55, c - r * .15 - tr * .7), (c - tr * .55, c - r * .15 + tr * .7), (c + tr * .75, c - r * .15)], fill='#6D28FF')
    dd.ellipse((S * .70, S * .14, S * .84, S * .28), fill='#C6FF3D')
    im.resize((size, size), Image.LANCZOS).save((sys.argv[1] if len(sys.argv) > 1 else 'assets') + '/' + name, optimize=True)
icon(180, 'apple-touch-icon.png', pad=1); icon(192, 'icon-192.png'); icon(512, 'icon-512.png', pad=1)
