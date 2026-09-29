# Inner Bliss Designs: Website Relaunch

## Project Status
- **Current Phase:** v2 **festive-season draft** built from Yina's feedback, **live for her review at https://inner-bliss.vercel.app** (start page for her: `/feedback.html`). Mega-menus with one-line descriptions added 27 Sep. **28 Sep: Yina replied "about 95% ideal"**; round 2 done the same day (tumbled photos shown whole, fuller About/Services/Contact, go-live steps with owners on `feedback.html#steps`). Waiting for the meeting, Yina's placeholder data and her approval. She is getting a new SIM for **WhatsApp Business** (number may change: one line, `SHOP.whatsapp`) and delays her Instagram ads until the site is live. **28 Sep (later): recommendation to stay on Vercel, with no Netlify move and no Sanity,** presented to Yina on `feedback.html#platform` (round 3). Michael sends her a short WhatsApp note the same day: her input is implemented and tracked as usual, he researched whether Netlify is really needed, and he doesn't recommend switching now (reasons on the page). The text is in `logs/session-2026-09-28.md`. Awaiting her OK. v1 (Shopify-redesign prototype) is in `archive/site-v1-2026-09-19/` and git history.
- **Last Updated:** 28 September 2026
- **Big change (Yina, Sept 2026):** owners terminated their expensive main website; basic Shopify kept only for the URL, most apps paused. Agreed direction: new AI-built site **without Shopify**, lean and low-cost, ad budget ~HK$1–2k/month as a test. Focus = **cash in on the festive season** (Oct–Dec: workshops, gifts, private/Christmas parties), not a long-term vision.
- **Repo:** https://github.com/cavecap-byte/innerbliss-website (private; renamed from inner-bliss-relaunch, noticed 28 Sep). Local folder is a git checkout (attached 27 Sep). v2 is on **`main`** (fast-forwarded 27 Sep; v1 lives in `archive/` + history). `input/` is gitignored (private correspondence).
- **Hosting plan (Michael, 28 Sep, replaces the 27 Sep Netlify + Sanity plan; pending Yina's OK):** stay on **Vercel** (Michael's Pro team imike, HK$0 for Yina). **No Netlify move and no Sanity.** Netlify was Yina's own 21 Sep research, so she can still switch within a day if she wants. At launch, the photos move into the repo to drop the Shopify CDN. Optional self-editing: **Sveltia CMS** at `/admin` (Git-based forms like the Shopify admin, works on mobile). It needs a free GitHub login for Yina **and a Vercel Pro seat for her (US$20/mo)**, because private-repo commits only deploy when the author is a team member; never work around that. Facts checked 28 Sep: Netlify Free is a 300-credit monthly hard cap (about 20 deploys at 15 credits each, or about 15 GB), after which the site pauses; Netlify Pro is US$20 flat with unlimited members since Apr 2026; Vercel Hobby is non-commercial only; Netlify Visual Editor is closed to new teams and Git Gateway is deprecated.
- **Deployment:** **Vercel** project `inner-bliss` in team **imike** (Pro plan), Git-connected: every push to `main` deploys production → **https://inner-bliss.vercel.app** (Root Directory `site`, preset Other, no build). Preview deploys (other branches) sit behind Vercel login. `site/vercel.json` sends `X-Robots-Tag: noindex` **only for the host inner-bliss.vercel.app** (draft with placeholders); the real domain is unaffected. `netlify.toml` + `site/_redirects` are kept in case of a later Netlify switch. `_redirects` does nothing on Vercel, so port it to `vercel.json` redirects at launch.
- **Domain & email (checked 28 Sep):** registrar Tucows, nameservers `ns-cloud-c1..4.googledomains.com` (ex-Google Domains, likely Squarespace now; login holder unknown), apex A + `www` CNAME point at Shopify, expires 31 May 2027. **Email runs on Zoho Mail** (MX, SPF, DKIM `zmail._domainkey`, DMARC `p=none`). At launch change only apex A + www; if nameservers ever move, copy all Zoho records first.
- **Next Steps** (the full sequence with owners is `site/feedback.html#steps`, keep both in sync):
  1. Meeting with Yina using `site/feedback.html`; she supplies the yellow placeholders (service prices/durations, workshop dates, voucher amounts, HK delivery fee + Christmas cut-offs, Tea/Sage/Palo Santo/Cedar products with photos, 3 to 6 real testimonials, shop address/hours, DIY/Designer bracelet assignments) and decides the open questions (`feedback.html#decide`):
     - Vercel OK?
     - edit herself (Vercel seat, US$20/mo) or send changes on WhatsApp?
     - WhatsApp Business number: new SIM or convert 6504 6384?
     - Candles, "Goodies" vs "Shop", card payments
     - Instagram ad test criteria, and the medical-care FAQ line

     The meeting date is not set yet (she is free weekdays after 3:30 pm, evenings and weekends).
  2. Fill in the placeholders, push `main` (auto-deploys to Vercel), Yina approves.
  3. Launch on Vercel:
     - photos into the repo (WebP sizes via a tools script, `img()` points at them)
     - `_redirects` ported to `vercel.json`
     - draft banner and tbc toggle removed
     - innerblissdesigns.com attached (apex A + www only, Zoho records untouched)
     - sitemap and Search Console
  4. Only if Yina wants self-editing: split the data into JSON files, add Sveltia CMS at `/admin`, and get her a GitHub login and a Vercel seat.
  5. Google Business Profile, Instagram link, HK$1,000 to 2,000/month ad test for workshops, private parties and gifts (8 weeks, success criteria agreed upfront).
  - **Before Shopify is cancelled:** photos into the repo (the draft still hot-links Shopify's CDN), keep `tools/data/products_*.json`, export customers, check contract end and what the monthly bill includes.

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
- Self-hosted photos live in `site/images/`. Homepage hero (29 Sep): `Cover.jpg` (four crystal candles in bronze tins, added by Michael, 1844×1187) → `cover-900.webp` / `cover-1600.webp` via `cwebp -q 72 -resize W 0`, set as static `src`/`srcset` + matching preload in `index.html` (no `img()`). `.hero-media img` uses the photo's own ratio so the outer candles aren't cropped; under 600px the hero chip sits below the photo, overlapping only its blurred bottom edge.
- Orders: cart (localStorage `ib-cart-v2`, lines keyed by product + chosen options) → "Send order on WhatsApp" builds a pre-written message to `SHOP.whatsapp` (+852 6504 6384, their published business number). Bookings/questions use `wa(text)` links everywhere.
- Data: `js/site-data.js` (SHOP config, SERVICES, WORKSHOPS, EVENTS, IMG) · `js/products-data.js` (37 real products + CATEGORIES/INTENTIONS/VOUCHERS; generated by `tools/gen_products.py` from `tools/data/products_*.json`).

## Project Structure
```
CLAUDE.md / README.md        this file / overview
netlify.toml                 publish = "site" (for the planned Netlify move)
archive/site-v1-2026-09-19/  v1 Shopify-redesign prototype (quiz, crystal guide, rationale page)
logs/                        session logs
research/, playbook/         v1 research pack + Shopify playbook (playbook now largely moot)
tools/gen_products.py        regenerates site/js/products-data.js (curated list inside); tools/data = last products.json
site/                        the v2 site (deploy root)
  index.html                 festive home: hero · upcoming dates · festive gifts · services · mission+quotes · visit
  services.html              7 services (#slug anchors) with "What happens" drafts, #how-it-works, #faq, book via WhatsApp
  shop.html                  ?cat= &sub= &style= (bracelets: zodiac|designer|diy) &intent= ; ?by=intention = tiles
  product.html               ?id=N, "At a glance" box first, options (required ones must be chosen), story folded
  workshops.html             3 workshops, dates by month (#dates), private/Christmas events (#private)
  gifts.html                 festive gift guide: price bands, experiences, vouchers (#vouchers), corporate (#teams)
  about.html                 story from her old Our Story page, Yina & Josh cards, Wheel of Inner Bliss, visit block
  contact.html               WhatsApp/visit/email, #directions, #help (free consultation, custom, bulk), #delivery
  feedback.html              FOR THE MEETING: change log by round (#log), platform recommendation (#platform), 18 go-live steps with owners (#steps), yellow checklist (#need), decisions (#decide)
  _redirects                 old Shopify URLs → new pages (Netlify only)
  vercel.json                noindex header for the inner-bliss.vercel.app draft host only
  images/                    self-hosted photos (hero cover + WebP sizes)
  css/main.css  js/main.js   single stylesheet (tokens in :root); shared chrome, cart, cards, events, sticky ATC
```

## Design System (v2: don't regress)
- **Palette:** warm sand/cream base, **bronze `#a06428`** kickers, sea-teal `#206059`/`#163f40` for CTAs/footer, **festive red `#8c3b2e`** only for the festive layer (hero em, "Festive Gifts ✦" nav, badges, vouchers).
- **Type:** serif display (Iowan Old Style stack) + system sans; italic serif for the founders' voice.
- **IA = Yina's menu map:** Services · Shop · Workshops · Festive Gifts ✦ · About · Contact. **Mega-menu panels** (desktop hover/focus, centred under the header, hover bridge via `.nav-drop::before`; never put `overflow` on `.nav-drop` or the bridge gets clipped). **Every menu item has a one-line description** (Michael, 27 Sep). Shop panel = Jewellery | Crystals & rituals | tinted "Shop by intention" column; her third level (Zodiac/Designer/DIY, Sage/Palo Santo/Cedar/Sets) shows as pill links under the item. Menu copy lives in `site-data.js` (`SHOP_MENU`, `MENU_DESC`, `short` on SERVICES/WORKSHOPS). Phone menu reuses the same markup inside `<details>` with "+" like her map. "Goodies" renamed "Shop" and Candles added (not in her map), both flagged as open questions.
- **feedback.html change log (Michael, 28 Sep):** each round of Yina's input is a `<details class="round" id="round-N">` with a clickable date, her input ("You said") beside what changed, plus "Also updated on this page" for edits to the living sections (steps, checklist, decisions). Newest round on top and open; **add a new round for each feedback, never rewrite an older one.**
- **Placeholders:** every unconfirmed fact is `<mark class="tbc">` (yellow); `tbc()` helper in JS. Top-bar button toggles `body.hide-tbc` (persisted in localStorage `ib-tbc`). Never present an unconfirmed price/date/quote without it.
- **Festive layer** (removable after the season): home hero + dates, announce bar text, gifts.html, "Festive Gifts ✦" nav item, festive badge. The rest is evergreen.
- **Product page:** "At a glance" (Good for · Stones/What's in it · For who, from Yina's own "For Who" copy) before options; story/care/delivery collapsed. No star ratings (no review system any more): real testimonials to come from Yina.
- **Top bars:** `.note-proto` and `.announce` share typography (13px, 0.02em, 9px/16px padding) via one rule.
- **Mobile behaviours kept from v1:** no toast on add (the drawer opening is the confirmation); sticky add-to-order appears only after scrolling *past* the main button (scroll listener, not IntersectionObserver, a jump to top must hide it); tap targets bumped under `@media (pointer: coarse)`. Chip rows scroll horizontally on phones.
- **Whole photos:** tumbled-set photos are 1.41:1 printed cards with stone names at the edges, so `WHOLE_PHOTO_CATS` in `main.js` gives them class `whole` (`object-fit: contain` on `--photo-card` #efe8df, their background) on cards, PDP gallery (natural shape) and cart. Other categories keep the square `cover` crop (product centred).
- Shop address/hours live in `SHOP.address` / `SHOP.hours` (from the old Our Story page, still `tbc`).
- `img { height: auto }` is required: the width/height attributes otherwise override `aspect-ratio`.
- **No em dashes anywhere** (Michael's house style): site copy, titles (use "|"), product data, docs, reports, replies. Ranges in visible text as "2 to 3". `tools/gen_products.py` asserts none in its output; the page check script also scans rendered text.
- Avoid health claims in names/copy (e.g. "Anti-Anxiety & Depression" → "Calm Mind Set"): ad platforms reject them.

## Verification workflow
Headless Chromium via `playwright-core` + cached browser at `~/Library/Caches/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-mac-arm64/chrome-headless-shell` (`npm install playwright-core` in the session scratchpad, scripts live there too, they don't persist between sessions, rewrite as needed). Check every page desktop 1280px + mobile 390px **and 320px** for pageerrors + horizontal overflow (`document.documentElement.scrollWidth > clientWidth`); also exercise mobile menu + desktop dropdowns, required options on the PDP, cart + WhatsApp message (stub `window.open`), zodiac sign → photo swap, shop chips, vouchers, tbc toggle, sticky ATC incl. jump-to-top. Also scan each page's rendered text + title for em/en dashes, and trace the pointer path from each top menu item down into its panel (must stay visible). v2 (27 Sep 2026): 17 URLs × 3 widths clean (local and live), 26 interaction checks and 3 hover checks pass. Round 2 (28 Sep): 17 URLs × 3 widths clean, 14 checks pass (whole tumbled photos on cards/PDP/cart, zodiac swap, candles still cropped, cart + WhatsApp message, services drafts/FAQ, contact offers, about people, feedback steps numbering, tbc toggle, desktop hover). Grid lists with long words need `grid-template-columns: minmax(0, 1fr)` or they overflow at 390px. Round 3 (28 Sep): 17 URLs × 3 widths clean. Change-log checks pass: 3 rounds, newest open, rounds 1 and 2 byte-identical to the previous commit apart from the `open` flag (compare the `<details>` blocks with `git show HEAD:site/feedback.html`), toggling, and no overflow with rounds open. Platform checks pass too (5 benefits, 16 table rows, sketch photo). `.check-table` stacks under 600px. Note: a closed `<details>` hides its text from `innerText`, so use `textContent` in checks. Re-running the checks against the live URL was blocked once by the permission classifier; the local runs plus a curl content check confirmed the deploy. Caveat: full-page screenshots show blank boxes where `loading="lazy"` images haven't scrolled into view, artifact, not a bug. Lighthouse via `npx lighthouse` with `CHROME_PATH` pointed at the Playwright "Google Chrome for Testing" binary. v1 Lighthouse (homepage, mobile-sim): Perf 90 · A11y 95 · SEO 100, not yet re-measured for v2.

## Key facts from research (for quick reference)
- Store currency HKD (median item HK$272 ≈ US$35); 24% of live listings out of stock; ~50 crystal-meaning pages exist but orphaned; Judge.me installed but no reviews displayed anywhere.
- Jewelry = lowest-CVR vertical (0.72% avg); realistic target 1–2.5%; Shopify top-20% >3.2%.
- 0→5 visible reviews ≈ +270% purchase likelihood (Spiegel/Northwestern). Extra costs = #1 abandonment cause (40%, Baymard). Flows = 41% of email revenue from 5% of sends (Klaviyo).
- Competitor models: Tiny Rituals = premium-flat + bundles (our chosen pricing model, no perpetual discounting); Conscious Items = perpetual-sale (rejected, wrong for handmade); Energy Muse = declining despite best content (content without PDP mechanics fails); House of Intuition = spiritual-first that converts (closest role model).
