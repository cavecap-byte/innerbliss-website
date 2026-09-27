# Inner Bliss Designs: Website Relaunch

## Project Status
- **Current Phase:** v2 **festive-season draft** built from Yina's feedback (27 Sep 2026): ready for the in-person meeting with Yina. v1 (Shopify-redesign prototype) archived in `archive/site-v1-2026-09-19/` and on GitHub (`main`, last push 19 Sep).
- **Last Updated:** 27 September 2026
- **Big change (Yina, Sept 2026):** owners terminated their expensive main website; basic Shopify kept only for the URL, most apps paused. Agreed direction: new AI-built site **without Shopify**, lean and low-cost, ad budget ~HK$1–2k/month as a test. Focus = **cash in on the festive season** (Oct–Dec: workshops, gifts, private/Christmas parties), not a long-term vision.
- **Repo:** https://github.com/cavecap-byte/inner-bliss-relaunch (private). Local folder is a git checkout (attached 27 Sep). v2 is on **`main`** (fast-forwarded 27 Sep; v1 lives in `archive/` + history). `input/` is gitignored (private correspondence).
- **Hosting plan (Michael, 27 Sep):** stays on **Vercel until Yina approves the site**, then moves to **Netlify** (her choice). At the move, connect **Sanity** as the editor for products, prices, photos, services and dates (it also hosts the product photos, which removes the Shopify CDN dependency); structural changes via Claude Code (Michael first, Yina later). Netlify access from this machine needs `npm i -g netlify-cli` + a one-time `netlify login` (or `NETLIFY_AUTH_TOKEN`); Git continuous deploy needs a one-time GitHub authorisation in the browser.
- **Deployment:** **Vercel** project `inner-bliss` in team **imike** (Pro plan), Git-connected: every push to `main` deploys production → **https://inner-bliss.vercel.app** (Root Directory `site`, preset Other, no build). Preview deploys (other branches) sit behind Vercel login. `site/vercel.json` sends `X-Robots-Tag: noindex` **only for the host inner-bliss.vercel.app** (draft with placeholders); the real domain is unaffected. `netlify.toml` + `site/_redirects` are kept for a possible Netlify move (Yina's research); `_redirects` does nothing on Vercel, port to `site/vercel.json` if the real domain moves to Vercel.
- **Next Steps:** meeting with Yina using `site/feedback.html` → she supplies the yellow placeholders (service prices/durations, workshop dates, voucher amounts, delivery fee & Christmas cut-offs, tea/sage/palo santo/cedar products, real testimonials, shop address/hours, DIY/Designer bracelet assignments) → fill in → push `main` (auto-deploys) → point domain → Google Business Profile → ad test. **Before Shopify is cancelled:** self-host all product photos (the draft hot-links Shopify's CDN), keep `tools/data/products_*.json`, export customers.

## Project Goal
Advise the owners of innerblissdesigns.com (HK crystal / healing practice in Mui Wo, flat sales for years). Michael is an advisor and minority investor. v1 delivered the research pack + a Shopify-redesign prototype. **v2 is the site itself: a lean static site where orders and bookings go to WhatsApp and payment is FPS / PayMe / Alipay** (their existing manual process, published on their old site): zero platform cost.

## Context on the owners (matters for all design decisions)
- Josh & Yina Hyder, certified healers, founded 2022 after Yina's postnatal-depression journey. Physical shop + atelier in Mui Wo, Lantau Island.
- **Very spiritual and personal; the shop is secondary to their healing mission.** Design must lead with warmth/mission, never with discounts or hard-sell (see feedback round 3). Michael pushes for functionality/speed; the design must hold both.
- Brand DNA: bronze infinity logo, golden sunset-over-water imagery, nautical "navigate within" language ("Wheel of Inner Bliss", "join the crew").
- Yina's own evidence: years of pushing shop visitors, social followers and workshop guests to the webshop produced almost no orders; their people buy experiences and relationship. Hence v2 leads with services, workshops and gifts; jewellery is a curated shop, not the centrepiece.
- Yina reads with care and brings her own (AI-assisted) research; her customer knowledge is the tie-breaker. Changes to her menu/labels get flagged as questions on `feedback.html`, never silently overridden.

## Tech Stack
- Plain static HTML/CSS/JS, zero frameworks, no build step. Open `site/index.html` or serve `site/` with any static server.
- Fonts: system stacks only. Images: hot-linked from Shopify CDN via `img(url, width)` (adds `width=`/`quality=70`; CDN serves WebP ≈55 KB vs ≈800 KB PNG). **Must be self-hosted before Shopify is cancelled.**
- Orders: cart (localStorage `ib-cart-v2`, lines keyed by product + chosen options) → "Send order on WhatsApp" builds a pre-written message to `SHOP.whatsapp` (+852 6504 6384, their published business number). Bookings/questions use `wa(text)` links everywhere.
- Data: `js/site-data.js` (SHOP config, SERVICES, WORKSHOPS, EVENTS, IMG) · `js/products-data.js` (37 real products + CATEGORIES/INTENTIONS/VOUCHERS; generated by `tools/gen_products.py` from `tools/data/products_*.json`).

## Project Structure
```
CLAUDE.md / README.md        this file / overview
netlify.toml                 publish = "site"
archive/site-v1-2026-09-19/  v1 Shopify-redesign prototype (quiz, crystal guide, rationale page)
logs/                        session logs
research/, playbook/         v1 research pack + Shopify playbook (playbook now largely moot)
tools/gen_products.py        regenerates site/js/products-data.js (curated list inside); tools/data = last products.json
site/                        the v2 site (deploy root)
  index.html                 festive home: hero · upcoming dates · festive gifts · services · mission+quotes · visit
  services.html              7 services (#slug anchors), book via WhatsApp
  shop.html                  ?cat= &sub= &style= (bracelets: zodiac|designer|diy) &intent= ; ?by=intention = tiles
  product.html               ?id=N, "At a glance" box first, options (required ones must be chosen), story folded
  workshops.html             3 workshops, dates by month (#dates), private/Christmas events (#private)
  gifts.html                 festive gift guide: price bands, experiences, vouchers (#vouchers), corporate (#teams)
  about.html, contact.html   short story; WhatsApp/visit/email + delivery & payment (#delivery)
  feedback.html              FOR THE MEETING: Yina's quotes → changes, yellow-item checklist, decisions, launch plan
  _redirects                 old Shopify URLs → new pages
  css/main.css  js/main.js   single stylesheet (tokens in :root); shared chrome, cart, cards, events, sticky ATC
```

## Design System (v2: don't regress)
- **Palette:** warm sand/cream base, **bronze `#a06428`** kickers, sea-teal `#206059`/`#163f40` for CTAs/footer, **festive red `#8c3b2e`** only for the festive layer (hero em, "Festive Gifts ✦" nav, badges, vouchers).
- **Type:** serif display (Iowan Old Style stack) + system sans; italic serif for the founders' voice.
- **IA = Yina's menu map:** Services · Shop · Workshops · Festive Gifts ✦ · About · Contact. **Mega-menu panels** (desktop hover/focus, centred under the header, hover bridge via `.nav-drop::before`; never put `overflow` on `.nav-drop` or the bridge gets clipped). **Every menu item has a one-line description** (Michael, 27 Sep). Shop panel = Jewellery | Crystals & rituals | tinted "Shop by intention" column; her third level (Zodiac/Designer/DIY, Sage/Palo Santo/Cedar/Sets) shows as pill links under the item. Menu copy lives in `site-data.js` (`SHOP_MENU`, `MENU_DESC`, `short` on SERVICES/WORKSHOPS). Phone menu reuses the same markup inside `<details>` with "+" like her map. "Goodies" renamed "Shop" and Candles added (not in her map), both flagged as open questions.
- **Placeholders:** every unconfirmed fact is `<mark class="tbc">` (yellow); `tbc()` helper in JS. Top-bar button toggles `body.hide-tbc` (persisted in localStorage `ib-tbc`). Never present an unconfirmed price/date/quote without it.
- **Festive layer** (removable after the season): home hero + dates, announce bar text, gifts.html, "Festive Gifts ✦" nav item, festive badge. The rest is evergreen.
- **Product page:** "At a glance" (Good for · Stones/What's in it · For who, from Yina's own "For Who" copy) before options; story/care/delivery collapsed. No star ratings (no review system any more): real testimonials to come from Yina.
- **Top bars:** `.note-proto` and `.announce` share typography (13px, 0.02em, 9px/16px padding) via one rule.
- **Mobile behaviours kept from v1:** no toast on add (the drawer opening is the confirmation); sticky add-to-order appears only after scrolling *past* the main button (scroll listener, not IntersectionObserver, a jump to top must hide it); tap targets bumped under `@media (pointer: coarse)`. Chip rows scroll horizontally on phones.
- `img { height: auto }` is required: the width/height attributes otherwise override `aspect-ratio`.
- **No em dashes anywhere** (Michael's house style): site copy, titles (use "|"), product data, docs, reports, replies. Ranges in visible text as "2 to 3". `tools/gen_products.py` asserts none in its output; the page check script also scans rendered text.
- Avoid health claims in names/copy (e.g. "Anti-Anxiety & Depression" → "Calm Mind Set"): ad platforms reject them.

## Verification workflow
Headless Chromium via `playwright-core` + cached browser at `~/Library/Caches/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-mac-arm64/chrome-headless-shell` (`npm install playwright-core` in the session scratchpad, scripts live there too, they don't persist between sessions, rewrite as needed). Check every page desktop 1280px + mobile 390px **and 320px** for pageerrors + horizontal overflow (`document.documentElement.scrollWidth > clientWidth`); also exercise mobile menu + desktop dropdowns, required options on the PDP, cart + WhatsApp message (stub `window.open`), zodiac sign → photo swap, shop chips, vouchers, tbc toggle, sticky ATC incl. jump-to-top. v2 (27 Sep 2026): 17 URLs × 3 widths clean, all interaction checks pass. Caveat: full-page screenshots show blank boxes where `loading="lazy"` images haven't scrolled into view, artifact, not a bug. Lighthouse via `npx lighthouse` with `CHROME_PATH` pointed at the Playwright "Google Chrome for Testing" binary. v1 Lighthouse (homepage, mobile-sim): Perf 90 · A11y 95 · SEO 100, not yet re-measured for v2.

## Key facts from research (for quick reference)
- Store currency HKD (median item HK$272 ≈ US$35); 24% of live listings out of stock; ~50 crystal-meaning pages exist but orphaned; Judge.me installed but no reviews displayed anywhere.
- Jewelry = lowest-CVR vertical (0.72% avg); realistic target 1–2.5%; Shopify top-20% >3.2%.
- 0→5 visible reviews ≈ +270% purchase likelihood (Spiegel/Northwestern). Extra costs = #1 abandonment cause (40%, Baymard). Flows = 41% of email revenue from 5% of sends (Klaviyo).
- Competitor models: Tiny Rituals = premium-flat + bundles (our chosen pricing model, no perpetual discounting); Conscious Items = perpetual-sale (rejected, wrong for handmade); Energy Muse = declining despite best content (content without PDP mechanics fails); House of Intuition = spiritual-first that converts (closest role model).
