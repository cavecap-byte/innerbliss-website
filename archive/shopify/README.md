# September 2026 website brief

This is the original proposal and its review history. Paths and deployment plans below reflect September. See the [archived first prototype](../site-v1-2026-09-19/index.html) and the [current project](../../README.md).

# Inner Bliss Designs: Website Relaunch

> **Update 27 Sep 2026: v2 festive-season draft.** After Yina's feedback (main site terminated, leaving Shopify, lean budget) `site/` is now a lean static site built around her menu: Services · Shop · Workshops · Festive Gifts · About · Contact. Orders and bookings go to WhatsApp and are paid by FPS / PayMe / Alipay, no platform fees. Start with **`site/feedback.html`** (her feedback → what changed, what's still needed, decisions). Yellow highlights on the site = placeholders for Yina to confirm. Deploy: Netlify (`netlify.toml`). The v1 prototype below is archived in `archive/site-v1-2026-09-19/`; the Shopify playbook is largely moot now.

Research, strategy and a working redesign prototype for [innerblissdesigns.com](https://innerblissdesigns.com), prepared 2026-09 for the owners' advisor. Goal: reverse two flat years by fixing the site's merchandising, information architecture and conversion mechanics.

## The 60-second version

The shop doesn't have a product problem; it has an architecture problem:

1. **HKD prices read as USD** to international visitors (a HK$285 ≈ US$36 bracelet looks like a $285 one) and shipping messaging is contradictory, with a free-shipping threshold ~8.5× the median item price.
2. **Zero reviews are displayed** even though the reviews app (Judge.me) is installed and paid for. Going 0→5 visible reviews raises purchase likelihood ~270%.
3. **Product pages state no benefit**: no crystal meaning, no sizing, and "You may also like" recommends the product to itself.
4. **Everything is organized by mineral name** (60+ A–Z collections). Every winning competitor sells by *intention* (Protection, Calm, Love, Abundance) because customers search for the problem, not the mineral.
5. **~50 already-written crystal-meaning pages sit orphaned**, invisible to Google and disconnected from products.

The prototype in `site/` shows the store rebuilt around these fixes, using their real products, prices and photos.

## Contents

| Path | What it is |
|---|---|
| `research/01-site-audit.md` | Full audit of the current site (platform, catalog, performance, 9 ranked issues) |
| `research/02-competitor-teardowns.md` | Teardowns of 6 successful crystal/spiritual webstores + the 12 patterns winners share |
| `research/03-benchmarks-evidence.md` | CRO & performance evidence dossier, every claim sourced and confidence-flagged |
| `research/04-strategy.md` | The strategy: positioning, 7 moves, KPIs, 90-day roadmap |
| `playbook/shopify-implementation.md` | Maps every change to their live Shopify store, Week-1 quick wins vs structural work |
| `site/` | The redesign prototype (below) |

## The prototype

Open `site/index.html` directly in a browser, or serve it (`python3 -m http.server` from `site/`). No build step, no frameworks, no external requests except the shop's own Shopify CDN product images.

- **`index.html`**: homepage: value-prop hero, bestsellers with dual-currency prices in the first scroll, shop-by-intention grid, quiz banner, review wall, trust badges, story, workshops, email capture with a concrete offer
- **`collection.html`**: intention-led collection page with working filters (intention / type / price), review stars and dual currency on every card (`?intent=protection` etc.)
- **`product.html`**: the rebuilt product page: benefit headline, per-stone meaning, affirmation, ritual, inline sizing, transparent shipping table, reviews, "complete the ritual" cross-sells, sticky mobile add-to-cart, JSON-LD
- **`quiz.html`**: "Find Your Crystal": 5 questions → email gate → personalized picks (the #1 list-building funnel; 40–70% opt-in benchmark)
- **`guide.html`**: the template for migrating their ~50 orphaned crystal-meaning pages: guide content + shoppable block + interlinks
- **`about.html`**: the founder story and workshops, promoted from buried page to primary journey

Working front-end mocks: cart drawer with free-shipping progress ladder, quiz logic, filters, sticky ATC, variant pickers. Checkout/email are intentionally mocked.

**Honesty notes:** review counts/quotes and the HK$80 offer are *illustrative*: they demonstrate the target experience and must be replaced with real Judge.me reviews and a real offer before anything ships. Prices, product names (re-written to intention-led style), photos and the catalog are real. The proposed shipping ladder (free HK over HK$400 · flat US$12 worldwide · free over US$120) needs margin validation.

**Measured (Lighthouse, simulated slow-4G mobile):** Performance 90 · Accessibility 95 · SEO 100 · 0 ms total blocking time · 0 CLS. Remaining LCP time is the hero image round-trip to Shopify's CDN; self-hosted/AVIF hero would push performance to ~100. Compare: the live site ships 554 KB of HTML and 59 scripts before images.

## Suggested next step

Do the **Week-1 quick wins** in `playbook/shopify-implementation.md` (reviews on, Markets currency, one shipping message, fix recommendations, app audit, ~2–3 days of admin work, no code) while deciding how much of the redesign to adopt.
