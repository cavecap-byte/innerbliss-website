"""Generate site/js/products-data.js from the live store's products.json, curated to Yina's menu (Sept 2026).

Usage (from the project root):
  mkdir -p tools/data
  for p in 1 2; do curl -s "https://innerblissdesigns.com/products.json?limit=250&page=$p" -o tools/data/products_$p.json; done
  python3 tools/gen_products.py

Edit the curated list C below to add/remove products; everything else (prices, options, stock, photos) comes from the store.
Once Shopify is cancelled, products.json disappears, so keep the last download in tools/data/ (and self-host the photos).
"""
import json, re, html, sys, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SP = os.path.join(ROOT, "tools", "data")
OUT = os.path.join(ROOT, "site", "js", "products-data.js")
ps = []
for p in (1, 2): ps += json.load(open(f"{SP}/products_{p}.json"))["products"]
by = {p["handle"]: p for p in ps}
def find(prefix):
    for h, p in by.items():
        if h.startswith(prefix): return p
    sys.exit("missing " + prefix)

def clean(u): return u.split("&width")[0]
def for_who(p):
    body = html.unescape(re.sub(r"<[^>]+>", " ", p["body_html"] or "")); body = re.sub(r"\s+", " ", body)
    m = re.search(r"For Who\s*:\s*(.*?)(?:\s*Cleansing|\s*How to|$)", body)
    s = m.group(1).strip(" :") if m else ""
    s = re.split(r"(?<=[.!])\s", s)[0] if s else ""
    return re.sub(r"\s*[\u2014\u2013]\s*", ", ", s)   # house style: no em/en dashes

# (prefix, cat, sub, style, name, subtitle, intentions, badge, gift, blurb, for_who_override)
C = [
 # --- Jewellery · Bracelets
 ("lapis-lazuli-evil-eye-bracelet","jewellery","bracelets",None,"Guardian's Eye Protection Bracelet","Lapis Lazuli · Evil Eye",["protection","intuition"],None,True,"A watchful shield for empaths, to keep your calm in any room.",None),
 ("healing-crystal-zodiac-bracelet","jewellery","bracelets","zodiac","Zodiac Birthstone Bracelet Collection","5 birthstones for your sign",["intuition"],None,True,"Crystals chosen for your sign's strengths. A birthday or festive gift that means something.","For anyone who wants their sign's strengths close. Choose the sign and the band colour."),
 ("crystal-intentions-bracelet","jewellery","bracelets","diy","Build-Your-Intention Bracelet","Choose your intention & band colour",["new-beginnings","love","abundance"],None,True,"Pick the intention and the band, and we hand-pick the stones and make it for you in Mui Wo.","For anyone who knows what they're calling in and wants a bracelet made for exactly that."),
 ("rutilated-quartz-with-pixiu","jewellery","bracelets","designer","Pixiu Prosperity Bracelet","Bronze Rutilated Quartz · gold-plated sterling Pixiu",["abundance","protection"],"one-of-a-kind",True,"A guardian Pixiu on golden-threaded quartz: the prosperity piece.",None),
 ("red-rutilated-quartz-healing-crystal-bracelet","jewellery","bracelets","designer","Red Rutilated Quartz Bracelet","AAA Red Rabbit Hair Rutilated Quartz",["energy","intuition"],"one-of-a-kind",False,"Rare red-threaded quartz, our most striking designer piece.","For anyone wanting a bold, energising piece with real presence."),
 ("kunzite-pink-healing-crystal-bracelet","jewellery","bracelets","designer","Kunzite Self-Love Bracelet","Pink Kunzite · 18k gold-plated beads",["love"],None,True,"Soft pink kunzite for kindness towards others and yourself.","For anyone learning to be kinder to themselves and to others."),
 ("citrine-tube-bead-bracelet","jewellery","bracelets",None,"Citrine Success Bracelet","AAA Citrine tube beads",["abundance","energy"],None,False,"The merchant's stone, worn for confidence, warmth and abundance.",None),
 ("carnelian-bracelet","jewellery","bracelets",None,"Carnelian Creative Fire Bracelet","Carnelian · choose bead size",["energy"],None,True,"For momentum: the stone makers and founders reach for when they need a spark.",None),
 ("watermelon-tourmaline","jewellery","bracelets",None,"Tourmaline Psychic Shield Bracelet","Watermelon Tourmaline · gold evil eye",["protection"],"one-of-a-kind",False,"The bodyguard stone: a boundary you can wear.",None),
 ("pearl-bracelet-gold-plated-spacers-evil-eye","jewellery","bracelets",None,"Sea Blessing Pearl Bracelet","Pearl · gold-plated evil eye",["protection","love"],None,True,"Ocean-born calm with a guardian's eye.","For anyone who has been tough on themselves lately and wants to learn to love themselves again."),
 ("seven-chakras-8mm-version","jewellery","bracelets",None,"Seven Chakras Balance Bracelet","8mm · choose your band stone",["grounding"],None,False,"All seven chakras on one wrist, the everyday alignment piece.","For anyone wanting to feel balanced and steady through busy days."),
 ("rhodochrosite","jewellery","bracelets",None,"Rhodochrosite Inner Child Bracelet","Rhodochrosite · gold heart",["love"],None,False,"The stone of self-compassion, for the tender places.",None),
 # --- Jewellery · Necklaces / Earrings
 ("flower-cherry-blossom-agate-櫻花瑪瑙-pendant-necklace","jewellery","necklaces",None,"Cherry Blossom Agate Necklace","Flower Agate pendant",["new-beginnings","love"],"one-of-a-kind",True,"Blossoms frozen in stone, for the chapter just beginning.",None),
 ("amber-necklace","jewellery","necklaces",None,"Baltic Amber Necklace","Mixed Baltic amber · titanium pyrite",["energy","protection"],None,True,"Warm honey tones, like ancient sunlight against the skin.",None),
 ("labradorite-拉長石-chip-and-cross","jewellery","earrings",None,"Labradorite Shield Earrings","Labradorite chips · gold-plated loops",["protection","intuition"],"one-of-a-kind",True,"Flashes of aurora in the stone said to guard your energy.","For anyone wanting elegance with a sense of protection."),
 ("pearl-珍珠-dangle-earrings","jewellery","earrings",None,"Pearl Droplet Earrings","Pearl · gold-plated droplets",["love"],"one-of-a-kind",True,"Quiet elegance from the ocean's own stone.","For anyone who loves understated elegance with a gentle, loving energy."),
 ("lapis-lazuli-青金石-stud-earrings","jewellery","earrings",None,"Lapis Truth Studs","Lapis Lazuli · everyday studs",["intuition"],None,True,"Deep-sky lapis for speaking your truth, subtle enough for every day.","For anyone finding their inner voice and learning to speak their truth."),
 # --- Tumbled Stone Sets
 ("love-relationships-tumbled","tumbled","intention",None,"Love & Relationships Set","Rose Quartz · Carnelian · Moonstone · Clear Quartz · Garnet",["love"],None,True,"Open-heart stones for deeper connection.",None),
 ("anxiety-depression-tumbled","tumbled","intention",None,"Calm Mind Set","Clear Quartz · Moonstone · Labradorite · Amethyst · Fluorite · Rose Quartz",["calm"],None,True,"Six soothing stones for the days your thoughts won't sit still.","For anyone going through heavy or anxious days who wants a small, steady companion."),
 ("sleep-enhancement-tumbled","tumbled","intention",None,"Deep Sleep Set","Red Jasper · Amethyst · Howlite · Moonstone · Labradorite",["calm"],None,True,"A bedside set for softer nights and quieter minds.","For anyone who wants calmer evenings and more restful sleep."),
 ("copy-of-anger-management-tumbled","tumbled","intention",None,"Good Luck & Abundance Set","Chrysoprase · Citrine · Jade · Moss Agate · Pyrite",["abundance"],None,True,"Lucky stones for a fresh run of good fortune. A favourite for Lunar New Year.","For anyone ready to invite good luck, wealth and new opportunities."),
 ("psychic-protection-tumbled","tumbled","intention",None,"Psychic Protection Set","Labradorite · Selenite · Smoky Quartz · Sunstone · Tiger's Eye",["protection"],None,True,"Shielding stones for when the world feels loud.","For anyone who feels drained by other people's energy and wants courage and clarity."),
 ("new-beginnings-tumbled","tumbled","intention",None,"New Beginnings Set","Amazonite · Botswana Agate · Charoite · Chrysocolla",["new-beginnings"],None,True,"Five stones for fresh starts: new job, new home, new chapter.",None),
 ("strength-confidence-tumbled","tumbled","intention",None,"Strength & Confidence Set","Amazonite · Bloodstone · Dragon's Blood · Red Jasper",["energy"],None,True,"For powering through, and believing you can.",None),
 ("study-concentration-tumbled","tumbled","intention",None,"Study & Focus Set","Apatite · Chrysocolla · Clear Quartz · Fluorite",["energy","intuition"],None,True,"The exam-season set: clear head, steady focus.",None),
 ("for-my-child-tumbled","tumbled","intention",None,"For My Child Set","Amazonite · Angelite · Apatite · Carnelian · Rose Quartz",["protection","love"],None,True,"Gentle protective stones, chosen with love for little ones.",None),
 ("chakra-tumbled-stone-crystal-w-grounding","tumbled","intention",None,"Seven Chakras Grounding Set","Eight stones to balance all seven chakras",["grounding"],None,False,"A complete chakra kit to come back to your body.","For anyone wanting to rebalance and feel grounded. A great first set."),
 # --- Smudging & Cleansing
 ("smudging-kit-deluxe","cleansing","sets",None,"Deluxe Smudge Kit","White sage · Palo Santo · abalone shell · feather · 4 crystals",["protection","new-beginnings"],None,True,"Everything to clear a home or welcome a new year, beautifully boxed.","For anyone moving house, starting fresh, or wanting to clear heavy energy from a space."),
 ("selenite-natural-healing-thin-tower","cleansing","selenite",None,"Selenite Cleansing Tower","The master cleansing stone",["calm","grounding"],None,False,"Recharges your other crystals overnight. Every collection's first tool.",None),
 ("selenite-natural-healing-hexagon-plate","cleansing","selenite",None,"Selenite Charging Plate","Tree of Life or Chakras design",["calm"],None,True,"Rest your jewelry on it overnight to cleanse and recharge.",None),
 ("selenite-natural-healing-spiral-wand","cleansing","selenite",None,"Selenite Spiral Wand","Natural selenite · three sizes",["calm","protection"],None,False,"A cleansing wand for rituals and energy sweeps.",None),
 # --- Candles (not in Yina's menu, flagged on feedback page)
 ("seasonal-and-holiday-healing-crystal-candles","candles",None,None,"Holiday Crystal Candle","Limited edition · 5 festive scents",["calm","love"],"festive",True,"Winter spice and holiday warmth, hand-poured with a crystal inside. This season only.","For anyone who wants the season's cosiness in a candle, and a crystal to keep when it's burned."),
 ("best-candles-hong-kong","candles",None,None,"Signature Crystal Candle","Our best-sellers · 5 scents",["calm","grounding"],None,True,"The candles that started it all: slow-burning, crystal-charged, poured in Mui Wo.","For anyone new to our candles. Start with the scents Hong Kong loves most."),
 ("spiritual-intentions-healing-crystal-candle","candles",None,None,"Sacred Intentions Candle","Ritual, meditation & sleep · 5 scents",["new-beginnings","calm"],None,True,"Light it, speak your intention, keep the crystal as your anchor.","For meditation, evening rituals and winding down before sleep."),
 ("floral-citrus-healing-crystal-candles","candles",None,None,"Floral & Citrus Candle","Uplifting blends · 5 scents",["energy","new-beginnings"],None,True,"Bright florals and citrus for clean, lifted energy.","For anyone who wants a brighter, fresher mood at home."),
 # --- Incense
 ("hong-kong-artisan-incense-sticks","incense",None,None,"Hong Kong Artisan Incense","8 sticks · 40-minute burn · 13 scents",["grounding","calm"],None,True,"Hand-rolled in Hong Kong. Clears a room and settles the mind.","For anyone wanting a simple daily ritual. Also a lovely stocking filler."),
]

FIX = {"Sagitarrius": "Sagittarius"}   # typos in the store's option values
def value(x): return FIX.get(x.title() if x.isupper() else x, x.title() if x.isupper() else x)

def variants_of(p):
    names = [o["name"] for o in p["options"]]
    if names == ["Title"]: return [], []
    opts = [{"name": o["name"].title() if o["name"].isupper() else o["name"], "values": [value(v) for v in o["values"]]} for o in p["options"]]
    vs = []
    for v in p["variants"]:
        vals = [x for x in (v["option1"], v["option2"], v["option3"]) if x is not None]
        vals = [value(x) for x in vals]
        vs.append({"o": vals, "p": float(v["price"]), "a": v["available"]})
    return opts, vs

out = []
for i, (pre, cat, sub, style, name, subtitle, intents, badge, gift, blurb, fw) in enumerate(C, 1):
    p = find(pre)
    opts, vs = variants_of(p)
    prices = [float(v["price"]) for v in p["variants"]]
    item = {"id": i, "handle": p["handle"], "name": name, "subtitle": subtitle, "cat": cat, "sub": sub, "style": style,
            "price": min(prices), "priceMax": max(prices), "images": [clean(im["src"]) for im in p["images"][:6]],
            "intentions": intents, "badge": badge, "gift": gift, "blurb": blurb, "forWho": fw or for_who(p),
            "options": opts, "variants": vs}
    out.append(item)

# Zodiac bracelet (Yina's feedback file, 15 Oct 2026): all 12 sign photos (the [:6] above dropped Libra to Pisces),
# the chosen sign shows its photo, and the tall printed cards are cropped from the top so the sign name stays visible
zb = next(x for x in out if x["handle"] == "healing-crystal-zodiac-bracelet")
zb["images"] = [clean(im["src"]) for im in by[zb["handle"]]["images"]]
zb["optionImages"] = {FIX.get(u.split("/")[-1].split("_")[0], u.split("/")[-1].split("_")[0]): k for k, u in enumerate(zb["images"])}
assert list(zb["optionImages"]) == zb["options"][0]["values"], zb["optionImages"]
zb["goodFor"] = "Balancing your life and setting intentions"
zb["photoFit"] = "top"

# Zodiac tumbled sets → one product, sign option switches the photo + stones
signs = ["aries","taurus","gemini","cancer","leo","virgo","libra","scorpio","sagittarius","capricorn","aquarius","pisces"]
imgs, stones = [], {}
for s in signs:
    p = find(s + "-tumbled-crystal-stone-zodiac-set")
    imgs.append(clean(p["images"][0]["src"]))
    stones[s.title()] = p["title"].split("|")[2].strip().replace(", ", " · ").replace("Lapis · Lazuli", "Lapis Lazuli")
out.append({"id": len(out) + 1, "handle": "tumbled-crystal-stone-zodiac-set", "name": "Zodiac Crystal Set", "subtitle": "Five tumbled stones for your sign",
            "cat": "tumbled", "sub": "zodiac", "style": None, "price": 190.0, "priceMax": 190.0, "images": imgs,
            "intentions": ["intuition"], "badge": None, "gift": True, "blurb": "Five tumbled stones matched to your sign. A birthday or stocking gift with meaning.",
            "forWho": "For every sign. Choose yours and see its five stones.",
            "options": [{"name": "Sign", "values": [s.title() for s in signs]}],
            "variants": [{"o": [s.title()], "p": 190.0, "a": True} for s in signs],
            "optionImages": {s.title(): k for k, s in enumerate(signs)}, "optionStones": stones})
# The bracelet cards carry the same five stones per sign as the tumbled sets (checked against all 12 photos, 17 Oct 2026)
zb["optionStones"] = stones

hdr = """// Product data for the festive-season draft, taken from the live Inner Bliss catalog (products.json, 27 Sep 2026).
// Prices, options, stock and photos are real. Names are shortened; "forWho" lines come from Yina's own product
// descriptions where they exist. Grouping follows Yina's menu map (Sept 2026). Regenerate: tools/gen_products.py.
"""
cats = """
const CATEGORIES = {
  jewellery: { name: "Jewelry", desc: "Hand-knotted bracelets, necklaces and earrings with genuine stones, made in Mui Wo.",
    subs: { bracelets: "Bracelets", necklaces: "Necklaces", earrings: "Earrings" } },
  tumbled: { name: "Tumbled Stone Sets", desc: "Small pouches of polished stones, chosen for one intention or your zodiac sign.",
    subs: { intention: "Intention sets", zodiac: "Zodiac sets" } },
  cleansing: { name: "Smudging & Cleansing", desc: "Sage, Palo Santo and selenite to clear your space and recharge your crystals.",
    subs: { sage: "Sage", "palo-santo": "Palo Santo", cedar: "Cedar", sets: "Smudging Sets", selenite: "Selenite" } },
  candles: { name: "Candles", desc: "Hand-poured crystal candles. Every one has a stone inside to keep." },
  incense: { name: "Incense", desc: "Hong Kong artisan incense for your daily ritual." },
  tea: { name: "Tea", desc: "Our ritual teas." },
};
const BRACELET_STYLES = { zodiac: "Zodiac", designer: "Designer", diy: "DIY" };

const INTENTIONS = {
  protection: { name: "Protection", glyph: "🛡", tag: "Guard your energy" },
  calm: { name: "Calm & Sleep", glyph: "🌊", tag: "Quiet the noise" },
  love: { name: "Love & Self-Love", glyph: "🌸", tag: "Open the heart" },
  abundance: { name: "Luck & Abundance", glyph: "✨", tag: "Invite prosperity" },
  energy: { name: "Energy & Focus", glyph: "🔥", tag: "Spark momentum" },
  grounding: { name: "Grounding", glyph: "🌿", tag: "Come back to earth" },
  intuition: { name: "Intuition", glyph: "🌙", tag: "Trust your knowing" },
  "new-beginnings": { name: "New Beginnings", glyph: "🌅", tag: "Start the chapter" },
};

// Gift vouchers: redeemable for sessions, workshops or the shop (amounts confirmed by Yina, 15 Oct 2026)
const VOUCHERS = [300, 500, 1000].map((v, i) => ({ id: 900 + i, name: `Gift Voucher HK$${v}`, subtitle: "Sessions, workshops or the shop",
  cat: "voucher", price: v, priceMax: v, images: [], intentions: [], options: [], variants: [] }));
"""
text = hdr + "const PRODUCTS = " + json.dumps(out, ensure_ascii=False, indent=1) + ";\n" + cats
assert "\u2014" not in text, "em dash in output: house style forbids them"
open(OUT, "w").write(text)
print(len(out), "products written")
for p in out: print(p["id"], p["cat"], p["sub"], p["style"], p["name"], p["price"], len(p["images"]), "img", len(p["variants"]), "var |", p["forWho"][:90])
