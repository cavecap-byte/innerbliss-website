"""Turn Yina's photos (input/photos, gitignored) into the WebP files the site serves (site/images/).

Usage (from the project root):  python3 tools/photos.py
Needs Pillow with WebP support. Every photo gets four widths: 160, 360, 600 and 900 px,
named <name>-<width>.webp, which is what img() in site/js/main.js asks for.

Product photos are cut square around the piece (cards, gallery and cart all show squares), so each photo
carries its own focal point: for a landscape photo the horizontal centre of the piece (0 = left edge, 1 = right),
for a portrait photo the vertical one (0 = top). A zoom above 1 cuts a smaller square (1/zoom of the short side)
around an (x, y) point: used for covers where the bracelet is small on the arm. The clearest shot goes first (the cover).
"whole" keeps the photo's own shape: tumbled-set cards (stone names near the edges), photos shown with
photoFit "whole", and the page photos, which their pages crop with CSS.
"""
import os
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "input", "photos")
OUT = os.path.join(ROOT, "site", "images")
WIDTHS = (160, 360, 600, 900)
Image.MAX_IMAGE_PIXELS = None

# (source file, output name under site/images, focal point or "whole", zoom)
PRODUCTS = [
 # women's designer bracelets
 ("amber-bracelet-designer-01.jpg", "amber-bracelet-1", .5, 1), ("amber-bracelet-designer-02.jpg", "amber-bracelet-2", .42, 1),
 ("amber-bracelet-designer-03.jpg", "amber-bracelet-3", .55, 1),
 ("clear-quartz-bracelet-designer-01.jpg", "clear-quartz-bracelet-1", .4, 1), ("clear-quartz-bracelet-designer-03.jpg", "clear-quartz-bracelet-2", .55, 1),
 ("clear-quartz-bracelet-designer-02.jpg", "clear-quartz-bracelet-3", .55, 1),
 ("dark-jade-bracelet-designer-01.jpg", "dark-jade-bracelet-1", .5, 1), ("dark-jade-bracelet-designer-02.jpg", "dark-jade-bracelet-2", .4, 1),
 ("fluoride-bracelet-designer-04.jpg", "fluorite-bracelet-1", .42, 1), ("fluoride-bracelet-designer-03.jpg", "fluorite-bracelet-2", .55, 1),
 ("fluoride-bracelet-designer-02.jpg", "fluorite-bracelet-3", .55, 1),
 ("jade-bracelet-designer-04.jpg", "jade-bracelet-1", (.584, .65), 1.6), ("jade-bracelet-designer-02.jpg", "jade-bracelet-2", .47, 1),
 ("jade-lapis-lazuli-bracelet-designer-01.jpg", "jade-lapis-bracelet-1", .5, 1), ("jade-lapis-lazuli-bracelet-designer-01(1).jpg", "jade-lapis-bracelet-2", .5, 1),
 ("kynite-bracelet-designer-03.jpg", "kyanite-bracelet-1", (.534, .78), 1.6),
 ("labradorite-bracelet-designer-01.jpg", "labradorite-bracelet-1", .5, 1), ("labradorite-bracelet-designer-02.jpg", "labradorite-bracelet-2", .45, 1),
 ("labradorite-bracelet-designer-03.jpg", "labradorite-bracelet-3", .42, 1),
 ("lapis-lazuli-bracelet-designer-03.jpg", "lapis-bracelet-1", .42, 1), ("lapis-lazuli-bracelet-designer-04.jpg", "lapis-bracelet-2", .5, 1),
 ("lapis-lazuli-bracelet-designer-02.jpg", "lapis-bracelet-3", .58, 1),
 ("malachite-bracelet-designer-01.jpg", "malachite-bracelet-1", .75, 1), ("malachite-bracelet-designer-04.jpg", "malachite-bracelet-2", .6, 1),
 ("malachite-bracelet-designer-03.jpg", "malachite-bracelet-3", .55, 1), ("malachite-bracelet-designer-04(1).jpg", "malachite-bracelet-4", .5, 1),
 ("malachite-pyrite-bracelet-designer-02.jpg", "malachite-pyrite-bracelet-1", .38, 1), ("malachite-pyrite-bracelet-designer-04.jpg", "malachite-pyrite-bracelet-2", .55, 1),
 ("malachite-pyrite-bracelet-designer-03.jpg", "malachite-pyrite-bracelet-3", .58, 1),
 ("rabbit-hair-quartz-bracelet-designer-02.jpg", "rabbit-hair-quartz-bracelet-1", (.484, .75), 1.6), ("rabbit-hair-quartz-bracelet-designer-01.jpg", "rabbit-hair-quartz-bracelet-2", .6, 1),
 ("red-jasper-amethyst-bracelet-designer-03.jpg", "red-jasper-amethyst-bracelet-1", (.387, .8), 1.6),
 ("rose-quartz-bracelet-designer-02.jpg", "rose-quartz-bracelet-1", (.55, .78), 1.6),
 ("rutilated-quartz-bracelet-designer-02.jpg", "rainbow-rutilated-bracelet-1", .5, 1), ("rutilated-quartz-bracelet-designer-01.jpg", "rainbow-rutilated-bracelet-2", .5, 1),
 ("rutilated-quartz-bracelet-designer-04.jpg", "rutilated-hamsa-bracelet-1", .5, 1), ("rutilated-quartz-bracelet-designer-03.jpg", "rutilated-hamsa-bracelet-2", .5, 1),
 ("sandalwood-bracelet-designer-03.jpg", "sandalwood-bracelet-1", .55, 1), ("sandalwood-bracelet-designer-04.jpg", "sandalwood-bracelet-2", .45, 1),
 ("sandalwood-bracelet-designer-02.jpg", "sandalwood-bracelet-3", .52, 1),
 ("super-seven-bracelet-designer-02.jpg", "super-seven-bracelet-1", .5, 1), ("super-seven-bracelet-designer-01.jpg", "super-seven-bracelet-2", .5, 1),
 ("tourmalian-carnelian-bracelet-designer-03.jpg", "tourmaline-carnelian-bracelet-1", (.4, .85), 1.6), ("tourmalian-carnelian-bracelet-designer-02.jpg", "tourmaline-carnelian-bracelet-2", .5, 1),
 ("turquoise-bracelet-designer-01.jpg", "turquoise-bracelet-1", .65, 1), ("turquoise-bracelet-designer-02.jpg", "turquoise-bracelet-2", .5, 1),
 # men's bracelets ("smoky-quartz-man-...-02(1)" shows the black tourmaline piece: same raw tourmaline as on the wrist)
 ("smoky-quartz-man-bracelet-designer-02(1).jpg", "mens-black-tourmaline-bracelet-1", .5, 1), ("black-tourmaline-man-bracelet-designer-01.jpg", "mens-black-tourmaline-bracelet-2", .5, 1),
 ("kyanite-man-bracelet-designer-02.jpg", "mens-kyanite-bracelet-1", .5, 1), ("kyanite-man-bracelet-designer-01.jpg", "mens-kyanite-bracelet-2", .55, 1),
 ("obsidian-man-bracelet-designer-02.jpg", "mens-obsidian-bracelet-1", .5, 1), ("obsidian-man-bracelet-designer-01.jpg", "mens-obsidian-bracelet-2", .5, 1),
 ("smoky-quartz-man-bracelet-designer-02.jpg", "mens-smoky-quartz-bracelet-1", .5, 1), ("smoky-quartz-man-bracelet-designer-01.jpg", "mens-smoky-quartz-bracelet-2", .5, 1),
 # DIY: moonstone and rhodochrosite pieces (one listing until Yina says otherwise)
 ("moon-stone-rhodochrosite-bracelet-diy-03.jpg", "diy-bracelet-1", .5, 1), ("moon-stone-rhodochrosite-bracelet-diy-02.jpg", "diy-bracelet-2", .5, 1),
 ("moon-stone-rhodochrosite-bracelet-diy-04.jpg", "diy-bracelet-3", .5, 1), ("moon-stone-rhodochrosite-bracelet-diy-06.jpg", "diy-bracelet-4", .55, 1),
 ("moon-stone-rhodochrosite-bracelet-diy-09.jpg", "diy-bracelet-5", .4, 1), ("moon-stone-rhodochrosite-bracelet-diy-08.jpg", "diy-bracelet-6", .45, 1),
 ("moon-stone-rhodochrosite-bracelet-diy-05.jpg", "diy-bracelet-7", .55, 1),
 # necklaces
 ("flower-of-life-necklace.jpg", "flower-of-life-necklace-1", .5, 1), ("sri-yantra-necklace.jpg", "sri-yantra-necklace-1", .48, 1),
 ("malachite-necklace.jpg", "malachite-necklace-1", .62, 1),
 # gua sha, cleansing, tea, candles
 ("guasha-crystal-01.jpg", "gua-sha-1", .5, 1), ("guasha-crystal-03.jpg", "gua-sha-2", .4, 1), ("guasha-crystal-04.jpg", "gua-sha-3", .45, 1),
 ("white-sage.jpg", "white-sage-1", .62, 1), ("palo-santo.jpg", "palo-santo-1", .68, 1),
 ("tea-01.jpg", "tea-1", .6, 1), ("tea-06.jpg", "tea-2", .55, 1), ("tea-04.jpg", "tea-3", .45, 1),
 ("traveler-candles-01.jpg", "traveler-candles-1", "whole", 1), ("traveler-candles-02.jpg", "traveler-candles-2", "whole", 1),
 ("traveler-candles-03.jpg", "traveler-candles-3", "whole", 1),
 # tumbled sets: the printed card (01) and the stones (02)
 ("intention-crystal-set-anger-management-tumbled-stones-01.jpg", "anger-set-1", "whole", 1), ("intention-crystal-set-anger-management-tumbled-stones-02.jpg", "anger-set-2", "whole", 1),
 ("intention-crystal-set-brighten-your-everyday-tumbled-stones-01.jpg", "brighten-set-1", "whole", 1), ("intention-crystal-set-brighten-your-everyday-tumbled-stones-02.jpg", "brighten-set-2", "whole", 1),
 ("intention-crystal-set-creativity-tumbled-stones-01.jpg", "creativity-set-1", "whole", 1), ("intention-crystal-set-creativity-tumbled-stones-02.jpg", "creativity-set-2", "whole", 1),
 ("intention-crystal-set-overcoming-fears-tumbled-stones-01.jpg", "fears-set-1", "whole", 1), ("intention-crystal-set-overcoming-fear-tumbled-stones-02.jpg", "fears-set-2", "whole", 1),
 ("SPIRITUAL GUIDANCE & CONNECTION - INTENTIONS TUMBLED STONE SET.PNG", "spiritual-set-1", "whole", 1), ("intention-crystal-set-spiritual-guidance-tumbled-stones-02.jpg", "spiritual-set-2", "whole", 1),
 ("intention-crystal-set-love-relationship-tumbled-stones-02.jpg", "love-set-2", "whole", 1),
 ("intention-crystal-set-calm-mind-tumbled-stones-02.jpg", "calm-set-2", "whole", 1),
 ("intention-crystal-set-deep-sleep-tumbled-stones-02.jpg", "sleep-set-2", "whole", 1),
 ("intention-crystal-set-good-luck-abundance-tumbled-stones-02.jpg", "luck-set-2", "whole", 1),
 ("intention-crystal-set-psychic-protection-tumbled-stones-02.jpg", "protection-set-2", "whole", 1),
 ("intention-crystal-set-new-beginnings-tumbled-stones-02.jpg", "new-beginnings-set-2", "whole", 1),
 ("intention-crystal-set-study-focus-tumbled-stones-02.jpg", "study-set-2", "whole", 1),
 ("intention-crystal-set-for-my-child-tumbled-stones-02.jpg", "child-set-2", "whole", 1),
 ("intention-crystal-set-seven-chakras-tumbled-stones-02.jpg", "chakras-set-2", "whole", 1),
]
# Page photos keep their own shape; the pages crop them with CSS (object-position set where they're used).
# Not used yet: au1, w2, w3 carry a visible "豆包AI生成" (made with Doubao AI) label, a question for Yina.
PAGES = [
 ("H2.jpg", "visit-candle-table"), ("W1.JPG", "workshop-candle"), ("au2.JPG", "about-family"),
 ("yina.JPG", "yina"), ("josh.JPG", "josh"),
]


def load(name):
    im = Image.open(os.path.join(SRC, name))
    im.draft("RGB", (2400, 2400))   # JPEG: decode at a reduced scale, the originals are up to 6720 px
    return ImageOps.exif_transpose(im).convert("RGB")


def square(im, focus, zoom):
    w, h = im.size
    side = int(min(w, h) / zoom)
    if isinstance(focus, tuple):   # (x, y): both axes, for a zoomed-in cover
        cx, cy = focus[0] * w, focus[1] * h
    elif w >= h:   # landscape: slide horizontally, centred vertically
        cx, cy = focus * w, h / 2
    else:          # portrait: slide vertically
        cx, cy = w / 2, focus * h
    x0 = int(min(max(cx - side / 2, 0), w - side))
    y0 = int(min(max(cy - side / 2, 0), h - side))
    return im.crop((x0, y0, x0 + side, y0 + side))


def save(im, name):
    os.makedirs(os.path.dirname(os.path.join(OUT, name)), exist_ok=True)
    for w in WIDTHS:
        r = im if im.width <= w else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        r.save(os.path.join(OUT, f"{name}-{w}.webp"), "WEBP", quality=72, method=6)


if __name__ == "__main__":
    for src, name, focus, zoom in PRODUCTS:
        im = load(src)
        save(im if focus == "whole" else square(im, focus, zoom), "p/" + name)
    for src, name in PAGES:
        save(load(src), name)
    print(len(PRODUCTS), "product photos and", len(PAGES), "page photos written to site/images/")
