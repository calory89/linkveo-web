# Genera las imágenes de Linkveo (imagen para compartir 1200x630 e iconos) con PIL.
# Uso: python3 scripts/make_images.py <carpeta_salida> [ruta_fuente_serif_bold] [ruta_fuente_sans]
import sys, os
from PIL import Image, ImageDraw, ImageFont

out = sys.argv[1] if len(sys.argv) > 1 else "assets"
serif = sys.argv[2] if len(sys.argv) > 2 else "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
sans = sys.argv[3] if len(sys.argv) > 3 else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
os.makedirs(out, exist_ok=True)

GREEN, CREAM, YELLOW, MINT, INK, MUTED = (20, 83, 45), (247, 244, 238), (253, 230, 138), (134, 239, 172), (28, 25, 23), (107, 100, 92)

def logo(size, rounded=True):
    """Cuadro verde con un 'play' amarillo y una chispa menta (vídeo -> mejora)."""
    s = size / 64
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([0, 0, size - 1, size - 1], radius=int(16 * s) if rounded else 0, fill=GREEN)
    d.polygon([(21 * s, 16.5 * s), (21 * s, 47.5 * s), (46.5 * s, 32 * s)], fill=YELLOW)
    cx, cy, r, w = 50 * s, 15 * s, 7 * s, 1.9 * s
    d.polygon([(cx, cy - r), (cx + w, cy - w), (cx + r, cy), (cx + w, cy + w), (cx, cy + r), (cx - w, cy + w), (cx - r, cy), (cx - w, cy - w)], fill=MINT)
    return im

# Iconos (fondo opaco para iOS / maskable)
for name, size in [("apple-touch-icon.png", 180), ("icon-192.png", 192), ("icon-512.png", 512)]:
    bg = Image.new("RGB", (size, size), GREEN)
    bg.paste(logo(size, rounded=False), (0, 0), logo(size, rounded=False))
    bg.save(os.path.join(out, name), optimize=True)

# Imagen para compartir 1200x630
W, H = 1200, 630
im = Image.new("RGB", (W, H), CREAM)
d = ImageDraw.Draw(im)
d.ellipse([820, -260, 1460, 380], fill=(231, 243, 234))
d.ellipse([-200, 430, 300, 930], fill=(254, 243, 199))
lg = logo(96)
im.paste(lg, (80, 70), lg)
f_brand = ImageFont.truetype(serif, 52)
d.text((196, 88), "linkveo", font=f_brand, fill=INK)
f_h = ImageFont.truetype(serif, 82)
d.text((80, 220), "Pega un vídeo.", font=f_h, fill=INK)
d.text((80, 320), "Llévate un plan.", font=f_h, fill=GREEN)
f_s = ImageFont.truetype(sans, 30)
d.text((82, 450), "Las mejores ideas de cualquier vídeo de YouTube", font=f_s, fill=MUTED)
d.text((82, 492), "y un plan de 7 días para aplicarlas.  Gratis · ES / EN", font=f_s, fill=MUTED)
f_u = ImageFont.truetype(serif, 30)
d.rounded_rectangle([W - 330, H - 110, W - 70, H - 50], radius=30, fill=GREEN)
d.text((W - 300, H - 101), "linkveo.com", font=f_u, fill=(255, 255, 255))
im.save(os.path.join(out, "og.png"), optimize=True)
print("ok", sorted(os.listdir(out)))
