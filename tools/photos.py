"""Turn Yina's photos and the saved Shopify catalog photos into WebP files under site/images/.

Usage (from the project root):  python3 tools/photos.py
Use python3 tools/photos.py legacy mission-sunset for only the old Shopify photos. Their public source
URLs and stable local names are kept in tools/data/legacy_photos.json; original downloads are not retained.
The private source library is active/photos/. Keep new deliveries in input/ until reviewed.
Needs Pillow with WebP support. Every photo gets four widths: 160, 360, 600 and 900 px,
named <name>-<width>.webp, which is what img() in site/js/main.js asks for.

Product photos are cut square around the piece (cards, gallery and cart all show squares), so each photo
carries its own focal point: for a landscape photo the horizontal centre of the piece (0 = left edge, 1 = right),
for a portrait photo the vertical one (0 = top). A zoom above 1 cuts a smaller square (1/zoom of the short side)
around an (x, y) point: used for covers where the bracelet is small on the arm. The clearest shot goes first (the cover),
unless Yina numbered the photos herself (rutilated quartz, DIY, gua sha and the earrings follow her 01, 02, ...).
"whole" keeps the photo's own shape: tumbled-set cards (stone names near the edges), photos shown with
photoFit "whole", and the page photos, which their pages crop with CSS.
"""
import io, json, os, subprocess, sys, tempfile, urllib.request
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "active", "photos")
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
 # rutilated quartz: one listing with two designs, in Yina's order 01 to 04 (26 Oct 2026)
 ("rutilated-quartz-bracelet-designer-01.jpg", "rutilated-quartz-bracelet-1", .5, 1), ("rutilated-quartz-bracelet-designer-02.jpg", "rutilated-quartz-bracelet-2", .5, 1),
 ("rutilated-quartz-bracelet-designer-03.jpg", "rutilated-quartz-bracelet-3", .5, 1), ("rutilated-quartz-bracelet-designer-04.jpg", "rutilated-quartz-bracelet-4", .5, 1),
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
 # DIY: one design-your-own listing (confirmed 26 Oct 2026), in Yina's order 02 to 09 (02 rhodochrosite, 03 moonstone)
 ("moon-stone-rhodochrosite-bracelet-diy-02.jpg", "diy-bracelet-1", .5, 1), ("moon-stone-rhodochrosite-bracelet-diy-03.jpg", "diy-bracelet-2", .5, 1),
 ("moon-stone-rhodochrosite-bracelet-diy-04.jpg", "diy-bracelet-3", .5, 1), ("moon-stone-rhodochrosite-bracelet-diy-05.jpg", "diy-bracelet-4", .55, 1),
 ("moon-stone-rhodochrosite-bracelet-diy-06.jpg", "diy-bracelet-5", .55, 1), ("moon-stone-rhodochrosite-bracelet-diy-08.jpg", "diy-bracelet-6", .45, 1),
 ("moon-stone-rhodochrosite-bracelet-diy-09.jpg", "diy-bracelet-7", .4, 1),
 # necklaces
 ("flower-of-life-necklace.jpg", "flower-of-life-necklace-1", .5, 1), ("sri-yantra-necklace.jpg", "sri-yantra-necklace-1", .48, 1),
 ("malachite-necklace.jpg", "malachite-necklace-1", .62, 1),
 # gua sha, cleansing, tea, candles
 # gua sha in Yina's order (her 03 is the same file as 02, so it's left out)
 ("guasha-crystal-01.jpg", "gua-sha-1", .5, 1), ("guasha-crystal-02.jpg", "gua-sha-2", .4, 1), ("guasha-crystal-04.jpg", "gua-sha-3", .45, 1),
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
# Earrings (26 Oct 2026): Yina's photos made with Doubao AI, the pair first, then the styled shots, in her order.
# Seven still carry the "豆包AI生成" label bottom right: their crops must stay clear of it (checked in square()).
EARRINGS = [
 ("abalone-shell-earrings", "abalone-earrings", 3), ("african-turquoise-earrings", "african-turquoise-earrings", 2),
 ("calsite-earrings", "calcite-earrings", 1), ("flourite-earrings", "fluorite-earrings", 2),
 ("labradorite-hexagon-shape-earrings", "labradorite-hexagon-earrings", 2), ("labradorite-teardrop-shape-earrings", "labradorite-teardrop-earrings", 2),
 ("lapis-lazuli-ocean-jasper-earrings", "lapis-ocean-jasper-earrings", 2), ("malachite-earrings", "malachite-earrings", 2),
 ("malachite-mini-earrings", "malachite-mini-earrings", 2), ("mini-pearls-earrings", "mini-pearl-earrings", 3),
 ("moon-shape-tigers-eye-earrings", "tigers-eye-crescent-earrings", 2), ("ocean-jasper-earrings", "ocean-jasper-earrings", 2),
 ("om-silver-earrings", "om-earrings", 2), ("pyrite-earrings", "pyrite-studs", 3),
 ("tigers-eye-bead-earrings", "tigers-eye-bead-earrings", 2), ("tigers-eye-cylinder-earrings", "tigers-eye-cylinder-earrings", 2),
 ("turquoise-pearl-earrings", "turquoise-pearl-earrings", 2), ("turquoise-ring-earrings", "turquoise-ring-earrings", 2),
 ("turquoise-square-earrings", "turquoise-square-earrings", 2),
]
AI_LABEL = {"labradorite-hexagon-shape-earrings-02.PNG", "ocean-jasper-earrings-02.jpg", "turquoise-pearl-earrings-01.jpg", "turquoise-pearl-earrings-02.jpg",
            "turquoise-ring-earrings-02.jpg", "turquoise-square-earrings-01.PNG", "turquoise-square-earrings-02.jpg"}
EAR_FOCUS = {   # file -> (focal point, zoom) where the default (.5, 1) misses the pair or keeps the label
 "turquoise-pearl-earrings-02.jpg": ((.5, .42), 1.15),   # a square photo: zoom in a little to leave the label out
}
def ear_files(prefix):
    fs = sorted(f for f in os.listdir(SRC) if f.startswith(prefix + "-0") and not f.endswith("_.PNG"))   # "-02.jpg_.PNG" is a stray copy
    return fs
for _pre, _name, _n in EARRINGS:
    _fs = ear_files(_pre)
    assert len(_fs) == _n, (_pre, _fs)
    PRODUCTS += [(f, f"{_name}-{k}", *EAR_FOCUS.get(f, (.5, 1))) for k, f in enumerate(_fs, 1)]

# Page photos keep their own shape; the pages crop them with CSS (object-position set where they're used).
# W2.HEIC is Yina's real photo for the DIY Jewelry workshop (26 Oct 2026). Not used: au1, w2.jpg and w3 carry a visible
# "豆包AI生成" (made with Doubao AI) label; the incense workshop (w3) is gone, AU1 was replaced with her real landscape on 29 Oct 2026.
PAGES = [
 ("H2.jpg", "visit-candle-table"), ("W1.JPG", "workshop-candle"), ("W2.HEIC", "workshop-diy"), ("au2.JPG", "about-family"),
 ("au1-real-2026-10-29.jpg", "about-mui-wo"), ("yina.JPG", "yina"), ("josh.JPG", "josh"),
]
REMOTE_PAGES = [
 ("https://innerblissdesigns.com/cdn/shop/files/ChatGPT_Image_Nov_5_2025_05_42_42_PM.png?width=1400&quality=60", "mission-sunset"),
]
LEGACY_MANIFEST = os.path.join(ROOT, "tools", "data", "legacy_photos.json")


def legacy_manifest():
    if os.path.exists(LEGACY_MANIFEST):
        return json.load(open(LEGACY_MANIFEST))
    text = open(os.path.join(ROOT, "site", "js", "products-data.js")).read()
    products = json.loads(text.split("const PRODUCTS = ", 1)[1].split(";\nconst RETIRED", 1)[0])
    rows = [{"url": u, "name": f"legacy-{p['id']}-{k}"} for p in products for k, u in enumerate(p["images"], 1) if u.startswith("http")]
    assert rows, "legacy photo manifest is missing and products-data.js has no remote photos"
    with open(LEGACY_MANIFEST, "w") as f:
        json.dump(rows, f, indent=2)
        f.write("\n")
    return rows


def remote(url, name, widths=WIDTHS):
    if all(os.path.exists(os.path.join(OUT, f"{name}-{w}.webp")) for w in widths):
        return
    req = urllib.request.Request(url, headers={"User-Agent": "InnerBlissPhotoMigration/1.0"})
    with urllib.request.urlopen(req, timeout=45) as response:
        im = Image.open(io.BytesIO(response.read()))
        im.draft("RGB", (2400, 2400))
        im = ImageOps.exif_transpose(im)
        save(im, name, widths)


def load(name):
    def decode(path):
        with Image.open(path) as im:
            im.draft("RGB", (2400, 2400))
            return ImageOps.exif_transpose(im).convert("RGB")

    path = os.path.join(SRC, name)
    if not name.lower().endswith(".heic"):
        return decode(path)
    # Keep the conversion private and remove it even if decoding fails.
    with tempfile.TemporaryDirectory() as folder:
        tmp = os.path.join(folder, "photo.jpg")
        subprocess.run(["sips", "-s", "format", "jpeg", path, "--out", tmp], check=True, capture_output=True)
        return decode(tmp)


def square(im, focus, zoom, src=""):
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
    if src in AI_LABEL: assert y0 + side <= h * 0.92, "crop keeps the AI label: " + src
    return im.crop((x0, y0, x0 + side, y0 + side))


def save(im, name, widths=WIDTHS):
    os.makedirs(os.path.dirname(os.path.join(OUT, name)), exist_ok=True)
    for w in widths:
        r = im if im.width <= w else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        r.save(os.path.join(OUT, f"{name}-{w}.webp"), "WEBP", quality=72, method=6)


if __name__ == "__main__":
    # optional arguments: only the outputs whose names start with one of them, e.g. python3 tools/photos.py earrings diy
    only = sys.argv[1:]
    pick = lambda name: not only or any(name.startswith(o) or o in name for o in only)
    n = 0
    for row in legacy_manifest():
        if not pick(row["name"]): continue
        remote(row["url"], "p/" + row["name"])
        n += 1
    for url, name in REMOTE_PAGES:
        if not pick(name): continue
        remote(url, name, (900, 1400))
        n += 1
    for src, name, focus, zoom in PRODUCTS:
        if not pick(name): continue
        im = load(src)
        save(im if focus == "whole" else square(im, focus, zoom, src), "p/" + name)
        n += 1
    for src, name in PAGES:
        if not pick(name): continue
        save(load(src), name)
        n += 1
    print(n, "photos written to site/images/")
