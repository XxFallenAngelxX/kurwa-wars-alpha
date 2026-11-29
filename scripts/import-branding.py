"""Generate standalone branding images; the normal build refreshes their registry."""
from pathlib import Path
from PIL import Image, ImageOps, ImageFilter, ImageEnhance

root = Path(__file__).resolve().parents[1]
source = root / 'assets/branding/kurvflict-source.webp'
im = Image.open(source).convert('RGB')
# Preserve the selected composition; no generative redraw or stretching.
loading = im.copy()
loading.thumbnail((1024, 576), Image.Resampling.LANCZOS)
loading.save(root / 'assets/branding/kurvflict-loading.webp', 'WEBP', quality=87, method=6)
header = im.copy()
header.thumbnail((512, 288), Image.Resampling.LANCZOS)
key = '7f9218e42db9bb1204b1.webp'
raw = root / 'assets/raw/images' / key
header.save(raw, 'WEBP', quality=86, method=6)
# Square app icon: full logo on a darkened matching backdrop, not a clipped wordmark.
for size in (192, 512):
    bg = ImageOps.fit(im, (size, size), method=Image.Resampling.LANCZOS)
    bg = ImageEnhance.Brightness(bg.filter(ImageFilter.GaussianBlur(size / 18))).enhance(.38)
    fg = im.copy()
    fg.thumbnail((round(size * .94), round(size * .94)), Image.Resampling.LANCZOS)
    bg.paste(fg, ((size - fg.width)//2, (size - fg.height)//2))
    bg.save(root / f'assets/icons/icon-{size}.png', optimize=True)

print('KURVFLICT standalone artwork imported; run npm run build.')
