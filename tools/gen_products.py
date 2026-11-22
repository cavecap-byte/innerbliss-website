"""Generate site/js/products-data.js from the live store's products.json, curated to Yina's menu (Sept 2026).

Usage (from the project root):
  mkdir -p tools/data
  for p in 1 2; do curl -s "https://innerblissdesigns.com/products.json?limit=250&page=$p" -o tools/data/products_$p.json; done
  python3 tools/gen_products.py

Edit the curated list C below to add/remove products; prices, options, stock and original photo URLs come from the store.
tools/photos.py maps the old catalog URLs to self-hosted files listed in tools/data/legacy_photos.json.
Once Shopify is cancelled, products.json disappears, so keep the last download and photo manifest in tools/data/.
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
LOCAL = os.path.join(ROOT, "site", "images", "p")
LEGACY = {row["url"]: row["name"] for row in json.load(open(f"{SP}/legacy_photos.json"))}
def legacy(images):
    names = []
    for u in images:
        n = LEGACY[u]
        assert os.path.exists(os.path.join(LOCAL, n + "-900.webp")), "run tools/photos.py legacy: missing " + n
        names.append("images/p/" + n)
    return names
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
 ("crystal-intentions-bracelet","jewellery","bracelets","intention","Build-Your-Intention Bracelet","Choose your intention & band colour",["new-beginnings","love","abundance"],None,True,"Pick the intention and the band, and we hand-pick the stones and make it for you in Mui Wo.","For anyone who knows what they're calling in and wants a bracelet made for exactly that."),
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
            "price": min(prices), "priceMax": max(prices), "images": legacy([clean(im["src"]) for im in p["images"][:6]]),
            "intentions": intents, "badge": badge, "gift": gift, "blurb": blurb, "forWho": fw or for_who(p),
            "options": opts, "variants": vs}
    out.append(item)

# Zodiac bracelet (Yina's feedback file, 15 Oct 2026): all 12 sign photos (the [:6] above dropped Libra to Pisces),
# the chosen sign shows its photo, and the tall printed cards are cropped from the top so the sign name stays visible
zb = next(x for x in out if x["handle"] == "healing-crystal-zodiac-bracelet")
zb_urls = [clean(im["src"]) for im in by[zb["handle"]]["images"]]
zb["images"] = legacy(zb_urls)
zb["optionImages"] = {FIX.get(u.split("/")[-1].split("_")[0], u.split("/")[-1].split("_")[0]): k for k, u in enumerate(zb_urls)}
assert list(zb["optionImages"]) == zb["options"][0]["values"], zb["optionImages"]
zb["goodFor"] = "Balancing your life and setting intentions"
zb["photoFit"] = "top"

# Zodiac tumbled sets → one product, sign option switches the photo + stones
signs = ["aries","taurus","gemini","cancer","leo","virgo","libra","scorpio","sagittarius","capricorn","aquarius","pisces"]
imgs, stones = [], {}
for s in signs:
    p = find(s + "-tumbled-crystal-stone-zodiac-set")
    imgs.append(legacy([clean(p["images"][0]["src"])])[0])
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

# Intention bracelet: all 8 intention cards (the [:6] above dropped Sleep and Study, which Yina re-sent on 16 Oct 2026),
# the chosen intention shows its card, and the tall cards are cropped from the top like the zodiac ones
ib = next(x for x in out if x["handle"] == "crystal-intentions-bracelet")
ib["images"] = legacy([clean(im["src"]) for im in by[ib["handle"]]["images"]])
ib["optionImages"] = {v: k for k, v in enumerate(ib["options"][0]["values"])}
assert len(ib["images"]) == len(ib["optionImages"]) == 8
ib["photoFit"] = "top"

# ---------------------------------------------------------------------------------------------------------------
# Round 5 (Yina's photos, 16 Oct 2026). New ids continue after 37, so links, carts and fixed ids on pages keep working.
# Photos are self-hosted: "images/p/<name>" is resized by tools/photos.py into images/p/<name>-<width>.webp.
def photos(*names):
    for n in names: assert os.path.exists(os.path.join(LOCAL, n + "-900.webp")), "run tools/photos.py: missing " + n
    return ["images/p/" + n for n in names]
# A merged or removed listing keeps its id as a redirect (RETIRED: old id -> the listing that replaced it), so old links,
# carts and the feedback page never land on a different product. New listings always get a fresh id.
RETIRED = {}
def next_id(): return max([x["id"] for x in out] + list(RETIRED)) + 1
def add(item):
    item["id"] = next_id()
    out.append(item)
def retire(into):
    RETIRED[next_id()] = into

# 1 · Products from the old store (price, options and Yina's own "For Who" from products.json), with her new photos.
# The second photo of each tumbled set shows the stones themselves; the printed card stays first.
for pre, extra in [("love-relationships-tumbled", "love"), ("anxiety-depression-tumbled", "calm"), ("sleep-enhancement-tumbled", "sleep"),
                   ("copy-of-anger-management-tumbled", "luck"), ("psychic-protection-tumbled", "protection"), ("new-beginnings-tumbled", "new-beginnings"),
                   ("study-concentration-tumbled", "study"), ("for-my-child-tumbled", "child"), ("chakra-tumbled-stone-crystal-w-grounding", "chakras")]:
    next(x for x in out if x["handle"] == find(pre)["handle"])["images"] += photos(extra + "-set-2")

C2 = [
 ("anger-management-tumbled","tumbled","intention",None,"Anger & Self-Control Set","Amethyst · Blue Lace Agate · Kambaba Jasper · Moonstone · Petrified Wood · Sodalite",["calm"],None,True,"Six calming stones for keeping a cool head when emotions run high.","For anyone who wants to stay calm and in control when emotions run high.", "anger-set"),
 ("daily-tumbled","tumbled","intention",None,"Brighten Your Everyday Set","Carnelian · Malachite · Tiger's Eye · Amethyst · Black Tourmaline · Moss Agate",["energy","protection"],None,True,"Six cheerful stones for confidence, calm and a little luck, every day.",None, "brighten-set"),
 ("creativity-tumbled","tumbled","intention",None,"Creativity & Inspiration Set","Agatized Coral · Apatite · Carnelian · Clear Quartz · Kambaba Jasper · Lapis Lazuli",["energy"],None,True,"For artists, writers and dreamers: six stones to get the ideas flowing.",None, "creativity-set"),
 ("overcoming-fears-phobias-tumbled","tumbled","intention",None,"Overcoming Fears Set","Bloodstone · Dragon's Blood · Golden Healer Quartz · Lapis Lazuli · Rose Quartz · Rutilated Quartz",["protection","energy"],None,True,"Six stones for courage, to face what feels too big.","For anyone who feels held back by fear and wants the courage to move forward.", "fears-set"),
 ("spiritual-guidance-connection-tumbled","tumbled","intention",None,"Spiritual Guidance Set","Angelite · Golden Healer Quartz · Iolite · Kyanite · Rutilated Quartz · Super Seven · Turquoise",["intuition"],None,True,"Seven stones to deepen meditation, prayer and your spiritual path.",None, "spiritual-set"),
 ("gua-sha-facial-lifting-massage-tool","guasha",None,None,"Crystal Gua Sha","Amethyst, Clear Quartz or Rose Quartz",["calm","love"],None,True,"A smooth, cool crystal for a slow facial massage, morning or evening.","For anyone who wants a few calm minutes of self-care in their day.", "gua-sha"),
]
for pre, cat, sub, style, name, subtitle, intents, badge, gift, blurb, fw, ph in C2:
    p = find(pre)
    opts, vs = variants_of(p)
    prices = [float(v["price"]) for v in p["variants"]]
    n = 3 if ph == "gua-sha" else 2
    add({"handle": p["handle"], "name": name, "subtitle": subtitle, "cat": cat, "sub": sub, "style": style,
         "price": min(prices), "priceMax": max(prices), "images": photos(*[f"{ph}-{k}" for k in range(1, n + 1)]),
         "intentions": intents, "badge": badge, "gift": gift, "blurb": blurb, "forWho": fw or for_who(p), "options": opts, "variants": vs})
gs = out[-1]
# Yina, 26 Oct 2026: HK$90, seven stones (her dropdown order); the old listing had three at HK$150
GUA_SHA_STONES = ["Rose Quartz", "Carnelian", "Amethyst", "Clear Quartz", "Tiger's Eye", "Red Jasper", "Onyx"]
gs.update({"price": 90.0, "priceMax": 90.0, "subtitle": "Seven crystals to choose from",
           "options": [{"name": "Stone", "values": GUA_SHA_STONES}], "variants": [{"o": [v], "p": 90.0, "a": True} for v in GUA_SHA_STONES]})
gs["draft"] = True   # my texts; price and stones are hers
gs["goodFor"] = "A slow self-care ritual"
gs["story"] = "Gua sha is a traditional Chinese massage technique. With a cool crystal and a little face oil, a few minutes of skincare become a calming ritual."

# 2 · New listings built from the file names. Every text is my draft for Yina to check (draft: shown in yellow),
# and there is no price until she sends one (price None: "Price to come", and the button asks on WhatsApp).
WRIST = {"name": "Wrist Size", "values": ["14cm", "15cm", "16cm", "17cm", "18cm"]}          # her standard sizes
WRIST_MEN = {"name": "Wrist Size", "values": ["16cm", "17cm", "18cm", "19cm", "20cm"]}      # confirmed by Yina, 26 Oct 2026
BEADS = {"name": "Bead Size", "values": ["6mm", "8mm"]}
BEADS_MEN = {"name": "Bead Size", "values": ["8mm", "10mm"]}                                # Yina, 26 Oct 2026
CARE = {
 "amber": "Amber is soft and light: keep it away from perfume, hot water and hard knocks. Cleanse it with sage or Palo Santo smoke, or on selenite.",
 "dry": "Keep it dry: water and salt dull this stone. Take it off for showers and swimming, and cleanse it with sage or Palo Santo smoke, or on selenite.",
 "soft": "A softer stone: take it off for workouts, showers and swimming, and keep it away from perfume. Cleanse it with smoke or on selenite.",
 "wood": "Wood soaks up water and oils, so keep it dry and away from perfume, and the scent lasts longer. Cleanse it with smoke or on selenite.",
 "sage": "Light the tip, let the flame go out and let the smoke drift through the room. Rest it in a fireproof dish, keep a window open and never leave it burning.",
}
def new(slug, cat, sub, style, name, subtitle, intents, good, blurb, fw, story, ph, options=(), care=None, price=None, **extra):
    opts = [dict(o) for o in options]
    combos = [[]]
    for o in opts: combos = [c + [v] for c in combos for v in o["values"]]
    # price: one number, or a dict by the first option's value (sage: Small Pack HK$40, Large Pack HK$80)
    pr = (lambda c: float(price[c[0]])) if isinstance(price, dict) else (lambda c: None if price is None else float(price))
    prices = [pr(c) for c in combos]
    item = {"handle": slug, "name": name, "subtitle": subtitle, "cat": cat, "sub": sub, "style": style,
            "price": min(prices) if price is not None else None, "priceMax": max(prices) if price is not None else None,
            "images": photos(*ph), "intentions": intents, "badge": None, "gift": True, "blurb": blurb, "forWho": fw,
            "options": opts, "variants": [{"o": c, "p": pr(c), "a": True} for c in combos] if opts else [],
            "goodFor": good, "story": story, "draft": True}
    if care: item["care"] = CARE[care]
    item.update(extra)
    add(item)
# Designer bracelet prices: Yina's range HK$280 to 450 (26 Oct 2026), set by me by stone and metal, listed on feedback.html
PRICE = {
 "clear-quartz-bracelet": 280, "rose-quartz-bracelet": 280, "red-jasper-amethyst-bracelet": 280, "sandalwood-bracelet": 280,
 "fluorite-bracelet": 320, "labradorite-bracelet": 320, "lapis-bracelet": 320, "tourmaline-carnelian-bracelet": 320, "mens-obsidian-bracelet": 320,
 "malachite-bracelet": 350, "malachite-pyrite-bracelet": 350, "turquoise-bracelet": 350, "mens-smoky-quartz-bracelet": 350,
 "dark-jade-bracelet": 380, "jade-bracelet": 380, "jade-lapis-bracelet": 380, "kyanite-bracelet": 380, "mens-kyanite-bracelet": 380, "mens-black-tourmaline-bracelet": 380,
 "amber-bracelet": 420, "rabbit-hair-quartz-bracelet": 420,
 "rutilated-quartz-bracelet": 450, "super-seven-bracelet": 450,
}
def bracelet(slug, name, subtitle, intents, good, blurb, fw, story, n, care=None, men=False, **extra):
    if men: extra["men"] = True   # file names with "man": the Men / Women filter in the shop (Yina, 17 Oct 2026)
    new(slug, "jewellery", "bracelets", "designer", name, subtitle, intents, good, blurb, fw, story,
        [f"{slug}-{k}" for k in range(1, n + 1)], [WRIST_MEN, BEADS_MEN] if men else [WRIST, BEADS], care, price=PRICE[slug], **extra)

bracelet("amber-bracelet", "Amber Sunlight Bracelet", "Amber", ["energy", "protection"], "Warmth, optimism and a gentle shield",
  "Honey-coloured amber, warm on the skin, like a little sunlight you can wear.",
  "For anyone who wants to feel lighter and more positive, and for anyone who loves warm, natural colours.",
  "Amber is tree resin, hardened over millions of years. It has long been worn as a warm, protective stone, said to lift the mood and bring light to heavy days.", 3, "amber")
bracelet("clear-quartz-bracelet", "Clear Quartz Clarity Bracelet", "Clear Quartz", ["intuition", "energy"], "Clarity, focus and amplifying your intentions",
  "Crystal-clear quartz for a clear head, and the stone that amplifies every intention you set.",
  "For anyone starting a new practice or facing a big decision. A good first crystal, too.",
  "Clear quartz is known as the master healer. It is said to amplify energy and intention, which is why it sits beside so many other stones in our designs.", 3)
bracelet("dark-jade-bracelet", "Dark Jade Harmony Bracelet", "Dark green Jade · gold-tone tube bead", ["abundance", "grounding"], "Balance, good fortune and a calm heart",
  "Deep green jade with a touch of gold, quiet and steady, for every day.",
  "For anyone wanting more balance and steadiness, and a meaningful gift for a new job or a new home.",
  "In Chinese tradition jade is the stone of harmony and good fortune, passed down through families and worn for protection. Its deep green is said to calm the heart.", 2)
bracelet("fluorite-bracelet", "Rainbow Fluorite Focus Bracelet", "Rainbow Fluorite", ["energy", "calm"], "Focus, order and a clear mind",
  "Bands of purple and green in one stone, for the days your thoughts need tidying.",
  "For students and busy minds who want to stay focused and organised.",
  "Fluorite is known as the stone of positivity. Its purple and green bands are said to clear mental clutter and help you focus.", 3, "soft")
bracelet("jade-bracelet", "Jade Infinity Bracelet", "Jade · gold-tone infinity link", ["abundance", "love"], "Lasting love, luck and harmony",
  "Soft green jade around our infinity symbol: a small promise you can wear.",
  "For anyone celebrating a bond that lasts. A lovely gift for a partner, a friend or a mother.",
  "The infinity link echoes our logo and stands for a bond without end. It is carried by jade, the stone of harmony and good fortune in Chinese tradition.", 2)
bracelet("jade-lapis-bracelet", "Jade & Lapis Bracelet", "Jade · Lapis Lazuli · silver-tone spacers", ["abundance", "intuition"], "Harmony, wisdom and speaking your truth",
  "Fresh green jade with a single deep-blue lapis bead at its heart.",
  "For anyone looking for calm and confidence in equal measure.",
  "Jade brings harmony and good fortune, and lapis lazuli, the stone of truth and wisdom, helps you say what you mean. Together they pair a calm heart with a clear voice.", 2)
bracelet("kyanite-bracelet", "Kyanite Calm Bracelet", "Kyanite · silver-tone Buddha bead", ["calm", "intuition"], "Calm, meditation and clear communication",
  "Deep blue kyanite with a small Buddha bead, a reminder to pause and breathe.",
  "For anyone who meditates, or wants a quiet anchor through a busy day.",
  "Kyanite is said to calm the mind and open communication, and it is one of the few stones believed never to hold on to negative energy.", 1)
bracelet("labradorite-bracelet", "Labradorite Shield Bracelet", "Labradorite · silver-tone spacers", ["protection", "intuition"], "Protection, intuition and change",
  "Grey labradorite that flashes blue in the light, to guard your energy.",
  "For empaths and anyone going through change who wants to feel protected.",
  "Labradorite is known as the shielding stone. Its flashes of blue and gold are said to protect your energy and strengthen your intuition.", 3)
bracelet("lapis-bracelet", "Lapis Truth Bracelet", "Lapis Lazuli", ["intuition"], "Truth, wisdom and self-expression",
  "Deep-sky lapis lazuli, flecked with gold, for speaking your truth.",
  "For anyone finding their inner voice and learning to speak up for themselves.",
  "Lapis lazuli has been treasured for thousands of years as the stone of truth and wisdom. It is said to support honest communication and self-awareness.", 3, "soft")
bracelet("malachite-bracelet", "Malachite Heart Bracelet", "Malachite · heart charm", ["protection", "new-beginnings"], "Protection, change and growth",
  "Swirling green malachite with a small heart charm, for courage when life changes.",
  "For travellers and anyone stepping into a new chapter.",
  "Malachite is known as the traveller's protection stone and the stone of transformation. Its bands are said to absorb negative energy and carry you through change.", 4, "dry")
bracelet("malachite-pyrite-bracelet", "Malachite & Pyrite Abundance Bracelet", "Malachite · Pyrite", ["abundance", "protection"], "Abundance, confidence and protection",
  "Green malachite and golden pyrite, a bold pairing for growth and good fortune.",
  "For founders and anyone building something new who wants confidence and a little luck.",
  "Pyrite, also called fool's gold, is a classic stone of abundance and willpower. Paired with malachite, the stone of transformation, it is said to protect and attract.", 3, "dry")
bracelet("rabbit-hair-quartz-bracelet", "Rabbit Hair Quartz Bracelet", "Rabbit Hair Rutilated Quartz", ["energy", "abundance"], "Energy, clarity and manifesting",
  "Fine golden threads inside clear quartz, delicate and full of light.",
  "For anyone who wants a quiet boost of energy, and a piece that looks different in every light.",
  "Rabbit hair quartz is clear quartz with very fine threads of rutile inside. It is said to amplify energy and intention, and to help turn ideas into action.", 2)
bracelet("red-jasper-amethyst-bracelet", "Red Jasper & Amethyst Bracelet", "Red Jasper · Amethyst", ["grounding", "calm"], "Grounding, steady energy and calm",
  "Earthy red jasper and soft purple amethyst: strength and calm on one wrist.",
  "For anyone juggling a lot who wants to stay grounded without losing their calm.",
  "Red jasper, the stone of endurance, is said to ground and steady you. Amethyst brings calm and helps quiet a busy mind.", 1)
bracelet("rose-quartz-bracelet", "Rose Quartz Gentle Heart Bracelet", "Rose Quartz", ["love"], "Self-love, kindness and connection",
  "Soft pink rose quartz, the stone of the heart, for kindness inside and out.",
  "For anyone learning to be gentler with themselves, and a sweet gift for someone you love.",
  "Rose quartz is the stone of unconditional love. It is said to open the heart to compassion, for others and for yourself.", 1)
# rutilated quartz: one listing with Yina's four photos (26 Oct 2026). They show two designs, so the customer picks one.
new("rutilated-quartz-bracelet", "jewellery", "bracelets", "designer", "Rutilated Quartz Bracelet", "Rutilated Quartz · rainbow with mother of pearl, or clear with a gold-tone hamsa",
    ["energy", "abundance", "protection"], "Energy, abundance and protection",
    "Light-filled rutilated quartz in two designs: rainbow tones with mother of pearl, or clear quartz with a sparkling hamsa hand.",
    "For anyone who loves a statement piece with meaning, and for bold new plans.",
    "Rutilated quartz is known as the divinity stone: clear quartz with fine needles of rutile inside, said to amplify energy and help intentions take shape. The hamsa hand with its evil eye is a sign of protection in many cultures.",
    [f"rutilated-quartz-bracelet-{k}" for k in range(1, 5)], [{"name": "Design", "values": ["Rainbow", "Hamsa"]}, WRIST, BEADS],
    price=PRICE["rutilated-quartz-bracelet"], optionImages={"Rainbow": 0, "Hamsa": 2})
retire(into=out[-1]["id"])   # id 59, the Rutilated Quartz Hamsa Bracelet, now a design of id 58
bracelet("sandalwood-bracelet", "Sandalwood Calm Bracelet", "Sandalwood beads", ["calm", "grounding"], "Calm, meditation and grounding",
  "Warm sandalwood beads with a soft natural scent, made for slow breaths.",
  "For anyone who meditates, or wants a calming ritual they can take everywhere.",
  "Sandalwood has been used in meditation and prayer for centuries. Its gentle scent is said to calm the mind and ground your energy.", 3, "wood")
bracelet("super-seven-bracelet", "Super Seven Awakening Bracelet", "Super Seven · silver-tone woven tube", ["intuition"], "Spiritual growth and intuition",
  "Purple, clear and red tones in one stone, with a woven silver-tone tube.",
  "For anyone deepening a spiritual practice, meditation or energy work.",
  "Super seven holds seven minerals in one stone, among them amethyst, clear quartz and rutile. It is known as the stone of spiritual awakening.", 2)
bracelet("tourmaline-carnelian-bracelet", "Tourmaline & Carnelian Bracelet", "Black Tourmaline · Carnelian", ["protection", "energy"], "Protection, courage and motivation",
  "Black tourmaline to shield, carnelian to spark: protection with a little fire.",
  "For anyone stepping out of their comfort zone who wants to feel safe and brave.",
  "Black tourmaline is one of the best-known protection stones. Carnelian, the stone of creativity, is said to bring courage and motivation.", 2)
bracelet("turquoise-bracelet", "Turquoise Sky Bracelet", "Turquoise · silver-tone spacers", ["protection", "calm"], "Protection, calm and communication",
  "Sky-blue turquoise, one of the oldest protective stones, light enough for every day.",
  "For travellers and anyone who wants a calm, protective piece.",
  "Turquoise has been worn as a protective amulet for thousands of years, especially by travellers. It is said to calm the mind and support honest communication.", 2, "soft")
# men's pieces (file names "-man-")
bracelet("mens-black-tourmaline-bracelet", "Men's Black Tourmaline Shield Bracelet", "Black Tourmaline · raw tourmaline centre stone", ["protection", "grounding"], "Protection, grounding and boundaries",
  "Polished black tourmaline around a raw tourmaline crystal. Strong, simple, protective.",
  "For men who want a grounded, protective piece. A meaningful gift for him.",
  "Black tourmaline is the protection stone. It is said to absorb negative energy and help you keep healthy boundaries, at work and at home.", 2, men=True)
bracelet("mens-kyanite-bracelet", "Men's Kyanite Om Bracelet", "Kyanite · silver-tone Om bead", ["calm", "intuition"], "Calm, focus and clear communication",
  "Deep blue kyanite with an Om bead, for steady calm in a busy life.",
  "For men who meditate or want a quiet reminder to slow down. A thoughtful gift for him.",
  "Kyanite is said to calm the mind and support clear communication. Om is the sound chanted at the start and end of meditation.", 2, men=True)
bracelet("mens-obsidian-bracelet", "Men's Obsidian Bracelet", "Obsidian · grey stone · silver-tone tube bead", ["protection", "grounding"], "Protection, grounding and self-reflection",
  "Glossy black obsidian with soft grey stones and a silver-tone tube bead.",
  "For men who want a protective, grounding piece that goes with everything.",
  "Obsidian is volcanic glass, known as the mirror stone. It is said to shield against negativity and help you see yourself honestly.", 2, men=True)
bracelet("mens-smoky-quartz-bracelet", "Men's Smoky Quartz Grounding Bracelet", "Smoky Quartz · gold-tone cube spacers", ["grounding", "protection"], "Grounding, calm and letting go of stress",
  "Smoky quartz with gold-tone cubes, warm and understated.",
  "For men who carry a lot and want to stay grounded. A good everyday gift for him.",
  "Smoky quartz is known as the grounding stone. It is said to help release stress and bring you back to the present.", 2, men=True)
# DIY: moonstone and rhodochrosite pieces with different charms (file names "-diy-"); one listing, confirmed 26 Oct 2026.
# Price: HK$280 to 450 depending on the design; the button asks for a quote on WhatsApp (quote: no cart line)
new("diy-bracelet", "jewellery", "bracelets", "diy", "Design-Your-Own Bracelet", "Moonstone or Rhodochrosite · your choice of charm", ["love", "intuition"],
    "Intuition, self-love and new beginnings",
    "Choose moonstone or rhodochrosite, then a charm, and we make the bracelet for you in Mui Wo.",
    "For anyone who wants a piece that is truly theirs, and for a personal gift.",
    "Moonstone, the stone of new beginnings, is said to support intuition and emotional balance. Rhodochrosite, the stone of well-being, is said to open the heart to self-love. The photos show some of the charms you can choose from.",
    [f"diy-bracelet-{k}" for k in range(1, 8)], [{"name": "Stone", "values": ["Moonstone", "Rhodochrosite"]}, WRIST, BEADS],
    optionImages={"Rhodochrosite": 0, "Moonstone": 1}, quote=True)
out[-1].update({"price": 280.0, "priceMax": 450.0})
# necklaces
new("flower-of-life-necklace", "jewellery", "necklaces", None, "Flower of Life Necklace", "Sacred geometry pendant", ["grounding", "intuition"], "Connection, harmony and balance",
    "The Flower of Life, one of the oldest sacred symbols, as a delicate pendant.",
    "For anyone drawn to sacred geometry, and a meaningful gift for someone starting a spiritual path.",
    "The Flower of Life is made of overlapping circles that form one perfect pattern. Found in temples around the world, it stands for the connection of all life.", ["flower-of-life-necklace-1"], price=230, geometry="Overlapping circles form the Flower of Life. In sacred geometry, the pattern represents the connection of all life, harmony and balance.")
new("sri-yantra-necklace", "jewellery", "necklaces", None, "Sri Yantra Necklace", "Sacred geometry pendant", ["abundance", "intuition"], "Manifesting, focus and abundance",
    "The Sri Yantra, a sacred symbol for manifesting, as a pendant to wear every day.",
    "For anyone setting big intentions who wants a daily reminder of them.",
    "The Sri Yantra is formed by nine interlocking triangles around a central point. In Hindu tradition it is used in meditation and is said to attract abundance.", ["sri-yantra-necklace-1"], price=230, geometry="Nine interlocking triangles surround a central point in the Sri Yantra. In Hindu tradition, this sacred diagram is used for meditation and symbolizes the union of feminine and masculine energies.")
new("malachite-necklace", "jewellery", "necklaces", None, "Malachite Pendant Necklace", "Malachite pendant", ["protection", "new-beginnings"], "Protection, transformation and growth",
    "A bold slice of banded malachite, each pendant with its own pattern.",
    "For anyone in a season of change, and for travellers.",
    "Malachite is known as the traveller's protection stone and the stone of transformation. No two pendants have the same bands.", ["malachite-necklace-1"], care="dry", price=580)
# smudging, tea, candles
new("white-sage", "cleansing", "sage", None, "White Sage Smudge Bundle", "Hand-tied white sage · small or large pack", ["protection", "new-beginnings"], "Clearing a space and fresh starts",
    "A hand-tied bundle of white sage to clear your home, your crystals and your mind.",
    "For anyone moving house, starting fresh, or clearing heavy energy after a hard week.",
    "Burning white sage, or smudging, is a cleansing ritual with deep roots in the Indigenous traditions of North America. Light the tip, set an intention and let the smoke move through the room.", ["white-sage-1"],
    [{"name": "Size", "values": ["Small Pack", "Large Pack"]}], care="sage", price={"Small Pack": 40, "Large Pack": 80})
new("palo-santo", "cleansing", "palo-santo", None, "Palo Santo Sticks", "Palo Santo wood", ["calm", "protection"], "Calm, cleansing and a sweet, woody scent",
    "Holy wood with a sweet, woody scent, to clear a room and settle the mind.",
    "For anyone who wants a gentle daily cleansing ritual, and for recharging crystals.",
    "Palo Santo, Spanish for holy wood, comes from a tree in South America. It is traditionally burned to cleanse a space and invite calm.", ["palo-santo-1"], care="sage", price=85)
# Tea: eight blends at HK$55, with Yina's final names (29 Oct 2026).
TEA = ["Lean Living", "Keep Calm", "Skin & Beauty", "Fast Asleep", "Energy & Focus", "Cycle Comfort", "Gut Soother", "Immune Ritual"]
new("ritual-tea", "tea", None, None, "Ritual Tea", "Eight handmade blends", ["calm", "energy"], "A quiet tea ritual, morning or evening",
    "Handmade blends for every mood, from Keep Calm and Fast Asleep to Energy & Focus.",
    "For anyone who wants a small daily ritual, and a lovely stocking filler.",
    "Each pouch holds a loose blend of herbs, flowers and fruit, enough for five or more cups. Brew a cup, hold it in both hands and give yourself a few quiet minutes.",
    ["tea-1", "tea-2", "tea-3"], [{"name": "Blend", "values": TEA}], price=55,
    optionImages={"Skin & Beauty": 1})
new("traveler-candles", "candles", None, None, "Traveler Crystal Candle", "Travel-size tin, crystals on top", ["calm", "love"], "Calm evenings at home or away",
    "Our crystal candles in a travel-size tin, topped with its own crystals. Sold one tin at a time.",
    "For travellers, small spaces and stocking fillers, or to try a few scents before choosing a big one.",
    "Each tin is hand-poured in Mui Wo and topped with crystals to keep once the candle has burned down.",
    ["traveler-candles-1", "traveler-candles-2", "traveler-candles-3"], photoFit="whole", price=185)

# Earrings (Yina's photos, 26 Oct 2026, made with Doubao AI: "aiPhotos" adds a note on the product page).
# Prices: her range HK$182 to 250 by material, set by me; texts are my drafts (yellow).
def earring(slug, name, subtitle, intents, good, blurb, fw, story, n, price, care=None):
    new(slug, "jewellery", "earrings", None, name, subtitle, intents, good, blurb, fw, story,
        [f"{slug}-{k}" for k in range(1, n + 1)], (), care, price=price, aiPhotos=True)
earring("abalone-earrings", "Abalone Shell Earrings", "Abalone shell · gold-tone frame", ["calm", "intuition"], "Calm, intuition and the energy of the sea",
  "Square drops of abalone shell, shimmering blue and green like the sea.",
  "For ocean lovers, and anyone who wants a little calm they can wear.",
  "Abalone shell is said to carry the soothing energy of the ocean. Its rainbow shimmer is nacre, the same material pearls are made of.", 3, 220, "soft")
earring("african-turquoise-earrings", "African Turquoise Earrings", "African Turquoise · silver-tone fan bead", ["new-beginnings", "energy"], "Growth, change and fresh energy",
  "Speckled green African turquoise with a small silver-tone fan, light and easy to wear.",
  "For anyone starting something new who wants a gentle push forward.",
  "Despite its name, African turquoise is a jasper. It is known as the stone of evolution, said to encourage growth and new beginnings.", 2, 200)
earring("calcite-earrings", "Calcite Earrings", "Yellow Calcite · silver-tone tube", ["energy", "abundance"], "Confidence, warmth and motivation",
  "Sunny calcite beads under a textured silver-tone tube.",
  "For anyone who wants a little sunshine and confidence every day.",
  "Yellow calcite is said to lift the mood and boost motivation. Its warm colour is a small reminder to keep going.", 1, 190, "soft")
earring("fluorite-earrings", "Fluorite Earrings", "Rainbow Fluorite · long silver-tone hooks", ["energy", "calm"], "Focus, order and a clear mind",
  "Three small fluorite beads in purple and green on long, airy hooks.",
  "For students and busy minds, and anyone who likes a delicate, modern shape.",
  "Fluorite is known as the stone of positivity. Its purple and green tones are said to clear mental clutter and help you focus.", 2, 200, "soft")
earring("labradorite-hexagon-earrings", "Labradorite Hexagon Earrings", "Faceted Labradorite · gold-tone hooks", ["protection", "intuition"], "Protection, intuition and change",
  "Faceted labradorite hexagons that flash blue and gold as you move.",
  "For empaths and anyone going through change who wants to feel protected.",
  "Labradorite is known as the shielding stone. Its flashes of colour are said to protect your energy and strengthen your intuition.", 2, 230)
earring("labradorite-teardrop-earrings", "Labradorite Teardrop Earrings", "Labradorite teardrops · gold-tone hooks", ["protection", "intuition"], "Protection, intuition and calm",
  "Smooth labradorite teardrops with a soft flash of blue, elegant enough for every day.",
  "For anyone wanting elegance with a sense of protection.",
  "Labradorite is known as the shielding stone, said to guard your energy and support your intuition through times of change.", 2, 230)
earring("lapis-ocean-jasper-earrings", "Lapis & Ocean Jasper Earrings", "Lapis Lazuli · Ocean Jasper · gold-tone hooks", ["intuition", "calm"], "Truth, calm and self-expression",
  "A deep-blue lapis column on discs of ocean jasper: sky and sea in one pair.",
  "For anyone finding their voice who wants to stay calm while they speak up.",
  "Lapis lazuli is the stone of truth and wisdom. Ocean jasper, found by the sea in Madagascar, is said to bring calm and patience.", 2, 230, "soft")
earring("malachite-earrings", "Malachite Earrings", "Malachite squares · silver-tone hooks", ["protection", "new-beginnings"], "Protection, change and growth",
  "Small squares of banded green malachite, each with its own pattern.",
  "For travellers and anyone stepping into a new chapter.",
  "Malachite is known as the traveller's protection stone and the stone of transformation. No two squares have the same bands.", 2, 220, "dry")
earring("malachite-mini-earrings", "Malachite Mini Earrings", "Malachite beads · long silver-tone hooks", ["protection", "new-beginnings"], "Protection and courage for change",
  "Tiny malachite beads on long, airy hooks, light enough to forget you're wearing them.",
  "For anyone who likes a delicate piece with a little protection.",
  "Malachite is said to absorb negative energy and support you through change. Its deep green is the colour of growth.", 2, 200, "dry")
earring("mini-pearl-earrings", "Mini Pearl Earrings", "Freshwater pearls · gold-tone hooks", ["love", "calm"], "Gentle love, calm and elegance",
  "A slender line of tiny freshwater pearls, simple and timeless.",
  "For anyone who loves understated elegance, and a lovely gift for a bride, a mother or a friend.",
  "Pearls grow slowly inside the shell, layer by layer. They are a symbol of wisdom gained through experience, and of gentle, loving energy.", 3, 250, "soft")
earring("tigers-eye-crescent-earrings", "Tiger's Eye Crescent Earrings", "Tiger's Eye crescent moons · gold-tone band", ["energy", "protection"], "Courage, confidence and protection",
  "Glossy tiger's eye crescent moons with a gold-tone band, bold and warm.",
  "For anyone who wants courage for a big step, and loves a statement piece.",
  "Tiger's eye is the stone of courage, said to bring confidence and protection. The crescent moon stands for new phases and intuition.", 2, 230)
earring("ocean-jasper-earrings", "Ocean Jasper Earrings", "Ocean Jasper · silver-tone hooks", ["calm", "grounding"], "Calm, patience and joy",
  "Ocean jasper in soft sea greens, a little piece of the shore.",
  "For anyone who feels at home by the sea and wants to carry that calm.",
  "Ocean jasper is found by the sea in Madagascar. It is said to bring calm, patience and a gentle joy.", 2, 200)
earring("om-earrings", "Om Earrings", "Silver-tone Om charms", ["calm", "intuition"], "Calm, meditation and presence",
  "Small round Om charms on silver-tone hooks, a quiet reminder to breathe.",
  "For anyone who meditates or does yoga, and a thoughtful gift for a teacher.",
  "Om is the sound chanted at the start and end of meditation and yoga. It stands for the connection of all things.", 2, 190)
earring("pyrite-studs", "Pyrite Studs", "Pyrite hexagon studs", ["abundance", "protection"], "Abundance, confidence and protection",
  "Faceted golden-grey pyrite studs, small enough for every day.",
  "For founders, job-seekers and anyone inviting abundance.",
  "Pyrite, also called fool's gold, is a classic stone of abundance and willpower, and is said to shield you from negative energy.", 3, 190, "dry")
earring("tigers-eye-bead-earrings", "Tiger's Eye Drop Earrings", "Tiger's Eye beads · gold-tone hooks", ["energy", "protection"], "Courage, focus and protection",
  "A single round tiger's eye bead on each hook, glowing gold and brown.",
  "For anyone who wants a simple everyday pair with a little courage in it.",
  "Tiger's eye is known as the stone of courage. Its moving bands of light are said to sharpen focus and protect.", 2, 190)
earring("tigers-eye-cylinder-earrings", "Tiger's Eye Column Earrings", "Tiger's Eye tubes · silver-tone hooks", ["energy", "grounding"], "Confidence, grounding and focus",
  "Two polished tiger's eye columns on each earring, warm and modern.",
  "For anyone who likes a clean, modern shape with natural warmth.",
  "Tiger's eye is said to bring confidence and grounding, and to help you stay focused on what matters.", 2, 200)
earring("turquoise-pearl-earrings", "Turquoise & Pearl Earrings", "Turquoise beads · freshwater pearl · gold-tone hooks", ["protection", "love"], "Protection, calm and gentle love",
  "A line of small turquoise beads ending in a freshwater pearl.",
  "For anyone who loves a delicate pair with colour, and a sweet gift.",
  "Turquoise has been worn as a protective stone for thousands of years. Paired with a pearl, it feels calm and gentle.", 2, 250, "soft")
earring("turquoise-ring-earrings", "Turquoise Hoop Earrings", "Turquoise bead hoops · gold-tone hooks", ["protection", "calm"], "Protection, calm and communication",
  "Little hoops of turquoise beads, playful and light.",
  "For travellers and anyone who wants a protective, cheerful pair.",
  "Turquoise is one of the oldest protective stones, worn especially by travellers. It is said to calm the mind and support honest communication.", 2, 220, "soft")
earring("turquoise-square-earrings", "Turquoise Nugget Earrings", "Turquoise nuggets · gold-tone hooks", ["protection", "calm"], "Protection and calm",
  "Chunky turquoise nuggets with natural dark veins, each one different.",
  "For anyone who loves bold natural stones and a pop of colour.",
  "Turquoise has been treasured as a protective amulet for thousands of years. The dark veins, called matrix, make every nugget unique.", 2, 230, "soft")

# Yina approved all other yellow product copy and prices on 29 Oct 2026.
# Reorder options without changing photo indices, variants, or stable product ids.
zodiac_order = ["Capricorn", "Aquarius", "Pisces", "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius"]
for item in out:
    item.pop("draft", None)
    for option in item["options"]:
        if option["name"].lower() in ("sign", "zodiac"):
            option["values"].sort(key=lambda v: zodiac_order.index(v))

hdr = """// Product data for the festive-season draft, taken from the live Inner Bliss catalog (products.json, 27 Sep 2026).
// Prices, options and stock are real. All photos are self-hosted under images/p/. Names are shortened; "forWho"
// lines come from Yina's own product descriptions where they exist. Grouping follows Yina's menu map (Sept 2026).
// Regenerate products and sitemap: tools/gen_products.py. From id 38: listings built from Yina's photos (16 Oct 2026). "draft": my texts, shown
// in yellow; "price": null means no price yet ("Price to come", the button asks on WhatsApp). "quote": a price range, and
// the button asks for a quote on WhatsApp. "men": the Men filter. "aiPhotos": AI photo provenance retained internally; Yina confirmed accuracy and requested no public note (29 Oct).
// RETIRED: ids of merged or removed listings and the listing that replaced them (ids never move or get reused).
"""
cats = """
const CATEGORIES = {
  jewellery: { name: "Jewelry", desc: "Hand-knotted bracelets, necklaces and earrings with genuine stones, made in Mui Wo.",
    subs: { bracelets: "Bracelets", necklaces: "Necklaces", earrings: "Earrings" } },
  tumbled: { name: "Tumbled Stone Sets", desc: "Small pouches of polished stones, chosen for one intention or your zodiac sign.",
    subs: { intention: "Intention sets", zodiac: "Zodiac sets" } },
  cleansing: { name: "Smudging & Cleansing", desc: "Sage, Palo Santo and selenite to clear your space and recharge your crystals.",
    subs: { sage: "Sage", "palo-santo": "Palo Santo", sets: "Smudging Sets", selenite: "Selenite" } },
  candles: { name: "Candles", desc: "Hand-poured crystal candles. Every one has a stone inside to keep." },
  incense: { name: "Incense", desc: "Hong Kong artisan incense for your daily ritual." },
  tea: { name: "Tea", desc: "Handmade ritual blends, one for every mood." },
  guasha: { name: "Gua Sha", desc: "Crystal gua sha tools for a slow facial massage ritual." },
};
const BRACELET_STYLES = { zodiac: "Zodiac", intention: "Intention", designer: "Designer", diy: "DIY" };
const GENDERS = { women: "Women", men: "Men" };   // bracelets: "men" pieces vs the rest (Yina's file-name rule, 17 Oct 2026)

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
text = hdr + "const PRODUCTS = " + json.dumps(out, ensure_ascii=False, indent=1) + ";\nconst RETIRED = " + json.dumps(RETIRED) + ";\n" + cats
# ids never move: every id in the previous output still holds the same product (by handle), or is retired / renamed
RENAMED = {58: "rutilated-quartz-bracelet"}   # 26 Oct 2026: the rainbow and hamsa bracelets became one listing
if os.path.exists(OUT):
    live = {x["id"]: x["handle"] for x in out}
    for i, h in re.findall(r'"id": (\d+),\s*"handle": "([^"]*)"', open(OUT).read()):
        i = int(i)
        assert i in RETIRED or live.get(i) in (h, RENAMED.get(i)), f"id {i} ({h}) moved"
assert "\u2014" not in text, "em dash in output: house style forbids them"
open(OUT, "w").write(text)
urls = ["", "services.html", "shop.html", "workshops.html", "gifts.html", "about.html", "contact.html"]
urls += [f"product.html?id={p['id']}" for p in out]
sitemap = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
sitemap += [f"  <url><loc>https://innerblissdesigns.com/{u}</loc></url>" for u in urls]
sitemap.append("</urlset>")
open(os.path.join(ROOT, "site", "sitemap.xml"), "w").write("\n".join(sitemap) + "\n")
print(len(out), "products written")
for p in out: print(p["id"], p["cat"], p["sub"], p["style"], p["name"], p["price"], len(p["images"]), "img", len(p["variants"]), "var |", p["forWho"][:90])
ids = sorted([p["id"] for p in out] + list(RETIRED))
assert ids == list(range(1, len(ids) + 1)) and out[36]["handle"] == "tumbled-crystal-stone-zodiac-set", "ids 1 to 37 must not move"
assert all(t in {p["id"] for p in out} for t in RETIRED.values()), "a retired id points nowhere"
