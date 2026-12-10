# Regenerates the KCW website logo files, app icons, TV banners and splash logo from the HD official KCW logo
# (transparent PNG). Usage: python3 make-icons.py /path/to/kcw-logo-hd-transparent.png OUTDIR
# Needs Pillow, Bebas Neue and Inter (Google Fonts, OFL). Font paths can be set with KCW_BEBAS / KCW_INTER.
# Never use the old business-card photo of the logo.
import os, sys, math
from PIL import Image, ImageDraw, ImageFont, ImageFilter
SRC = sys.argv[1]; OUT = sys.argv[2] if len(sys.argv) > 2 else '.'
os.makedirs(OUT, exist_ok=True)
BEBAS = os.environ.get('KCW_BEBAS', '/usr/share/fonts/truetype/sand-box/google/Bebas Neue/BebasNeue-Regular.ttf')
INTER = os.environ.get('KCW_INTER', '/usr/share/fonts/truetype/sand-box/google/Inter/Inter-VariableFont_opsz,wght.ttf')
GOLD = (253, 194, 12); WHITE = (246, 243, 236); BLACK = (5, 5, 5)
logo = Image.open(SRC).convert('RGBA')
W, H = logo.size
emblem = logo.crop((0, 0, W, round(H * 0.807)))      # mascot + KCW letters (no plaque), ~square
_a = emblem.getchannel('A'); _f = round(H * .005)
_g = Image.linear_gradient('L').resize((W, _f)).transpose(Image.FLIP_TOP_BOTTOM)   # soft bottom edge under the letters
_a.paste(Image.composite(_a.crop((0, emblem.height - _f, W, emblem.height)), Image.new('L', (W, _f), 0), _g), (0, emblem.height - _f))
emblem.putalpha(_a)
head = logo.crop((round(W*.30), round(H*.10), round(W*.74), round(H*.46)))  # mascot face + fists
def p(name): return os.path.join(OUT, name)
def glow_bg(w, h, cx=.5, cy=.42, r=.62, inner=(70, 36, 0)):
    # smooth dark radial glow in KCW amber
    small = Image.new('RGB', (64, 64)); px = small.load()
    for y in range(64):
        for x in range(64):
            d = min(1, math.hypot((x/63 - cx) * w / max(w, h), (y/63 - cy) * h / max(w, h)) / r)
            t = d * d * (3 - 2 * d)
            px[x, y] = tuple(round(inner[i] * (1 - t) + BLACK[i] * t) for i in range(3))
    return small.resize((w, h), Image.BICUBIC).filter(ImageFilter.GaussianBlur(max(w, h) / 60))
def fit(im, box):
    s = min(box[0] / im.width, box[1] / im.height)
    return im.resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.LANCZOS)
def place(bg, im, cx, cy):
    bg = bg.convert('RGBA'); bg.alpha_composite(im, (round(cx - im.width / 2), round(cy - im.height / 2))); return bg
def square_icon(S, pad=.07, rounded=False):
    big = S * 2
    im = place(glow_bg(big, big), fit(emblem, (big * (1 - 2 * pad), big * (1 - 2 * pad))), big / 2, big / 2)
    im = im.resize((S, S), Image.LANCZOS)
    if rounded:
        mk = Image.new('L', (S * 4, S * 4), 0); ImageDraw.Draw(mk).rounded_rectangle((0, 0, S * 4 - 1, S * 4 - 1), radius=S * .8, fill=255)
        out = Image.new('RGBA', (S, S), (0, 0, 0, 0)); out.paste(im, (0, 0), mk.resize((S, S), Image.LANCZOS)); return out
    return im.convert('RGB')
def tracked(draw, xy, text, font, fill, track):
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=font, fill=fill); x += draw.textlength(ch, font=font) + track
def tracked_len(draw, text, font, track): return sum(draw.textlength(c, font=font) for c in text) + track * (len(text) - 1)
def inter(size, wt='SemiBold'):
    f = ImageFont.truetype(INTER, size)
    try: f.set_variation_by_name(wt)
    except Exception: pass
    return f
def tv_banner(w, h):
    big = 3
    W2, H2 = w * big, h * big
    im = place(glow_bg(W2, H2, cx=.25, cy=.5, r=.5), fit(emblem, (H2 * .80, H2 * .80)), W2 * .25, H2 / 2)
    d = ImageDraw.Draw(im)
    x0 = round(W2 * .50); maxw = W2 * .43
    f1 = ImageFont.truetype(BEBAS, round(H2 * .42))
    track = round(H2 * .008); sz = round(H2 * .07)
    while tracked_len(d, 'KRAZY CHAMPIONSHIP', inter(sz), track) > maxw: sz -= 1
    f2 = inter(sz, 'SemiBold')
    bb = d.textbbox((0, 0), 'KCW', font=f1); kh = bb[3] - bb[1]
    lh = round(sz * 1.45); block = kh + round(H2 * .06) + lh + sz
    ty = round((H2 - block) / 2)
    d.text((x0 - bb[0], ty - bb[1]), 'KCW', font=f1, fill=GOLD)
    y2 = ty + kh + round(H2 * .06)
    tracked(d, (x0, y2), 'KRAZY CHAMPIONSHIP', f2, WHITE, track)
    tracked(d, (x0, y2 + lh), 'WRESTLING', f2, GOLD, track)
    return im.resize((w, h), Image.LANCZOS).convert('RGB')
# --- website logo files (transparent) ---
fit(logo, (900, 9999)).save(p('kcw-logo.png'), optimize=True)
fit(logo, (360, 9999)).save(p('kcw-logo-sm.png'), optimize=True)
# --- favicons: mascot face, square ---
hb = head.resize((1024, 1024), Image.LANCZOS)
fav = Image.new('RGBA', (1024, 1024), BLACK + (255,)); fav.alpha_composite(hb); fav = fav.convert('RGB')
for s in (512, 180, 32): fav.resize((s, s), Image.LANCZOS).save(p(f'favicon-{s}.png'), optimize=True)
fav.resize((48, 48), Image.LANCZOS).save(p('favicon.ico'), sizes=[(16, 16), (32, 32), (48, 48)])
# --- web app / iPhone icons (square, full bleed) ---
square_icon(512).save(p('kcw-app-512.png'), optimize=True)
square_icon(192).save(p('kcw-app-192.png'), optimize=True)
square_icon(180).save(p('apple-touch-icon.png'), optimize=True)
square_icon(512, pad=.19).save(p('kcw-app-maskable-512.png'), optimize=True)   # logo inside the maskable safe zone
# --- TV banners ---
tv_banner(640, 360).save(p('kcw-tv-banner.png'), optimize=True)
tv_banner(320, 180).save(p('banner.png'), optimize=True)                   # Android res/drawable-xhdpi
# --- Android launcher ---
square_icon(192, pad=.06, rounded=True).save(p('ic_launcher.png'), optimize=True)
glow_bg(432, 432).save(p('ic_launcher_background.png'), optimize=True)
fg = Image.new('RGBA', (432, 432), (0, 0, 0, 0)); e = fit(emblem, (272, 272))
fg.alpha_composite(e, ((432 - e.width) // 2, (432 - e.height) // 2)); fg.save(p('ic_launcher_foreground.png'), optimize=True)
sp = Image.new('RGBA', (360, 360), (0, 0, 0, 0)); e = fit(logo, (340, 340))
sp.alpha_composite(e, ((360 - e.width) // 2, (360 - e.height) // 2)); sp.save(p('splash_logo.png'), optimize=True)
print('done')
