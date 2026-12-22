# Shopify Implementation Playbook

Maps every change demonstrated in the `../../site-v1-2026-09-19/` prototype back to the live store (Shopify, Impulse theme v8.1.0). Split into **Week-1 quick wins** (admin/settings work, no designer needed, largest impact-per-hour) and **structural changes** (theme/content work). Do the quick wins even if the redesign waits.

---

## Part A: Week-1 quick wins

### A1. Surface the reviews you already have (Judge.me is installed)
- Judge.me admin → Widgets: enable **Review Widget** on product pages and **Preview Badge (stars)** on collection/product cards. In Impulse, add the app blocks via Theme Editor → Product template and Product grid item.
- Turn on post-purchase review-request emails (delay ~14 days for international delivery), with photo-review incentive (e.g. 10% off next order for a photo review).
- Import any reviews sitting in Judge.me unpublished; seed hero products first: target 5+ visible reviews on each best-seller (this is the +270% purchase-likelihood threshold).

### A2. Kill the currency confusion
- Shopify Admin → Settings → **Markets**: enable local currency presentment for main markets (US, EU, UK, AU, HK) with geolocation redirect/suggestion. Prices then show as US$36 instead of "$285".
- Wherever HKD is shown, make it explicit: theme currency format → `HK$ {{amount}}` (Settings → General → currency formatting), never bare `$`.
- Prototype demonstrates the target: every price shows local currency prominently.

### A3. One shipping message, everywhere
- Decide the ladder (validate against margin; prototype proposes: *Free HK delivery over HK$400 · Flat US$12 worldwide · Free worldwide over US$120*).
- Update: announcement bar, PDP shipping block, cart, footer, FAQ, and Settings → Shipping profiles so checkout matches the promise. Remove the contradictory "Free worldwide shipping" / "free over USD300" pair.
- Add a **cart progress bar** toward the free-shipping threshold (Impulse has a native "free shipping bar" setting; avoid installing a new app for this).

### A4. Fix broken product recommendations
- The "You may also like" section currently recommends the product itself. In Impulse's product-recommendations section, switch to the Shopify recommendations API output and exclude the current product; or curate complementary-products metafields for the top 20 products ("Complete the ritual": bracelet → candle + tumble set).

### A5. App & script audit (performance)
- Current homepage: 554 KB HTML, 59 scripts. Review installed apps; for each ask "is it earning its KB?" Candidates: PageFly (rebuild the few PageFly pages as native sections, then uninstall), Avada SEO (native Shopify + manual meta covers most of it), appointment embed (load only on booking pages via app-block placement, not app-embed sitewide).
- After uninstalls, check theme.liquid / layout snippets for leftover app code (Shopify docs explicitly warn apps leave code behind).
- Theme Editor: ensure hero image is not lazy-loaded; compress hero to <180 KB.

### A6. Catalog hygiene
- Hide out-of-stock products from collections (24% of listings): Impulse setting or an automated collection condition `inventory > 0`; keep one-of-a-kind sold pieces on a **"Found their home" archive page** instead (honest scarcity + social proof).
- Unpublish off-brand SKUs (dog apparel, QR designs) from Online Store channel.

### A7. Email: concrete offer + the two flows that matter
- Klaviyo signup form: replace "join our crew" with a concrete offer (e.g. **US$10 / HK$80 off your first order**); keep the 7-Day Journal as a bonus, not the headline.
- Stand up **Welcome flow** (3 emails: offer + story + bestsellers/quiz) and **Abandoned-cart flow** (2–3 emails; benchmark: $3.65 revenue per recipient, top decile $28.89). These flows are ~41% of email revenue at mature stores.

---

## Part B: Structural changes (the redesign the prototype demonstrates)

### B1. Intention collections (no re-platforming, tags + automated collections)
1. Define 8 intentions: Protection · Calm & Anxiety Relief · Love & Self-Love · Abundance & Success · Energy & Focus · Grounding · Intuition & Clarity · New Beginnings.
2. Tag every product (`intention:protection`, …): a crystal→intention mapping table makes this a half-day job for 250 products; products can carry 2–3 intentions.
3. Create automated collections per tag with benefit-led intro copy (see prototype `collection.html`), URL `/collections/protection` etc.
4. New main menu: **Shop by Intention** (8) · **Jewelry** (type) · **Candles & Rituals** · **Crystals A–Z** (existing collections, demoted to secondary) · **Zodiac** · **Workshops & Healing** · **Crystal Guide**.

### B2. Product page template (prototype `product.html`)
Rebuild the Impulse product template with sections in this order: gallery · benefit headline + intention chips · price (dual currency) · variant/size with inline size guide link · add-to-cart + bundle offer ("add any 3, save 15%" via Shopify native discount) · trust badges row · shipping/returns accordion (explicit costs & times) · "The stones & their meaning" · affirmation block · "Your ritual" (how to use) · provenance ("handmade by certified healers in Mui Wo") · Judge.me reviews · Complete-the-ritual cross-sells · FAQ. Add **sticky add-to-cart** on mobile (Impulse supports it; else a 20-line snippet: see prototype JS). Rename hero products to intention-led names; keep crystal name in subtitle for SEO.

### B3. Homepage (prototype `index.html`)
Section order: announcement bar (shipping ladder) → hero (product imagery, clear value prop, "Shop Bestsellers" CTA) → 4 bestsellers with prices → Shop-by-Intention grid → quiz banner → review wall (Judge.me carousel) → trust badges → founder story teaser → workshops/counseling → guide teaser → email capture with offer.

### B4. Quiz funnel (prototype `quiz.html`)
Build with Octane AI / Shop Quiz app or a simple custom page: 5 questions → intention result → email gate for "your full reading + picks" → Klaviyo list + intention-tagged flow. Link from nav, homepage banner, and the 404 page.

### B5. Crystal Guide hub (prototype `guide.html`)
- Migrate the ~50 `/pages/*-healing-properties-*` pages to blog articles with clean handles (`/blogs/crystal-guide/amethyst`): blogs give listing pages, tags, and RSS. **301-redirect every old URL** (Shopify URL redirects, CSV-importable).
- Each guide: persona tagline · meaning · intentions served (link to intention collections) · "wear it / use it" · shoppable product block (featured-collection section) · related guides. Matching crystal collection links back to the guide.
- Cadence: 2–4 "best crystals for X" articles/month targeting long-tail queries.
- Add JSON-LD (Article, Product, BreadcrumbList): Impulse covers some; verify with Google Rich Results test.

### B6. Ongoing rhythm
Monthly lunar/zodiac "drop" (even 3–5 new one-of-a-kind pieces) → email campaign + Pinterest pins + homepage refresh. Pinterest: create business account, pin all products + guides (Pinterest Shopify app auto-syncs catalog).

## Sequencing & effort estimate

| Phase | Items | Effort |
|---|---|---|
| Week 1 | A1–A7 | ~2–3 days of admin work, no code |
| Weeks 2–6 | B1, B2 (top 20 products), B3, B4 | theme editor + copywriting; a few days of dev help for template changes |
| Weeks 6–12 | B2 remainder, B5, B6 | content-heavy, steady cadence |

## Measurement
Before touching anything, record baselines in Shopify Analytics: sessions, CVR, AOV, top products, checkout funnel drop-off, plus PageSpeed scores for home/collection/product. Re-measure monthly against the KPI table in `../research/04-strategy.md`.
