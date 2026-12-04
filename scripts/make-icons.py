"""Build app icons from the approved OrthoCore Vault brand presentation image.
The approved icon tile is cut out as-is (logo not redrawn). Corners outside the
rounded tile become transparent. The maskable icon pads the tile interior onto
the tile's own colour with a feathered edge so no seam shows."""
import sys
from PIL import Image, ImageDraw, ImageFilter
src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("RGB")
X0, Y0, S = 108, 312, 390           # tile bounds inside the brand sheet
tile = im.crop((X0, Y0, X0 + S, Y0 + S))
mask = Image.new("L", (S, S), 0)
ImageDraw.Draw(mask).rounded_rectangle((0, 0, S - 1, S - 1), radius=int(S * 0.2), fill=255)
rgba = tile.copy(); rgba.putalpha(mask)
for size, name in [(512, "icons/icon-512.png"), (192, "icons/icon-192.png"), (64, "favicon.png")]:
    rgba.resize((size, size), Image.LANCZOS).save(f"{out}/{name}", optimize=True)
# Opaque versions (iOS ignores transparency) and maskable
inner = tile.crop((24, 24, S - 24, S - 24))
bg = inner.getpixel((inner.width // 2, 8))
def padded(size, scale):
    c = Image.new("RGB", (size, size), bg)
    n = int(size * scale)
    m = inner.resize((n, n), Image.LANCZOS)
    fm = Image.new("L", (n, n), 0)
    ImageDraw.Draw(fm).rectangle((n * 0.06, n * 0.06, n * 0.94, n * 0.94), fill=255)
    fm = fm.filter(ImageFilter.GaussianBlur(n * 0.03))
    c.paste(m, ((size - n) // 2, (size - n) // 2), fm)
    return c
padded(512, 0.86).save(f"{out}/icons/icon-maskable-512.png", optimize=True)
padded(180, 1.0).save(f"{out}/apple-touch-icon.png", optimize=True)
im.crop((60, 280, 1480, 740)).resize((710, 230), Image.LANCZOS).save(f"{out}/brand/lockup.webp", quality=88)
