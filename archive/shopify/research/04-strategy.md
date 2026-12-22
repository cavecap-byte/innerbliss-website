# 04 · Strategy: How Inner Bliss Grows Again

*Synthesis of the audit (01), competitor patterns (02), and evidence base (03). This is the argument behind the prototype in `../../site-v1-2026-09-19/` and the playbook in `../playbook/`.*

## Diagnosis in one paragraph

Inner Bliss doesn't have a product problem; it has an architecture problem. International visitors misread HKD prices as USD (an instant 8–10× price shock), see zero reviews despite the tooling being installed, land on product pages that state no benefit and recommend nothing else, and can only browse by mineral names they've never heard of. Meanwhile 50 already-written crystal-meaning pages sit orphaned, invisible to Google and disconnected from products, and nothing new has been published to pull past customers back. Fixing the website's merchandising and information architecture, not new inventory, not ad spend, is the highest-leverage move available.

## Positioning

**"Handcrafted crystal jewelry & ritual tools from a certified-healer atelier on Lantau Island, Hong Kong."**

The sharp hook (every surviving competitor has one): *certified healers who make one-of-a-kind pieces by hand*: provenance no drop-shipper can copy, honest scarcity built in, and a services arm (workshops, counseling) that deepens the relationship. The "Wheel of Inner Bliss" nautical framework stays as brand voice, but always anchored to concrete products and outcomes. Pricing model: **premium-flat + bundles** (Tiny Rituals model): no perpetual-sale discounting, which would cheapen a handmade brand.

**Customer journey to build the site around:**
discover (quiz / crystal guides / Pinterest) → first purchase (entry-price tumbles & bracelets) → ritual deepening (candles, sets, workshops) → relationship (counseling, loyalty, subscription box later).

## The seven strategic moves

### 1. Intention-first information architecture
Eight intention pillars as primary navigation: **Protection · Calm & Anxiety Relief · Love & Self-Love · Abundance & Success · Energy & Focus · Grounding · Intuition & Clarity · New Beginnings**: layered over the existing crystal/type collections (triple-axis: intention × crystal × zodiac × type). Rename hero products to carry the intention ("Guardian's Eye Protection Bracelet" not "Lapis Lazuli Evil Eye Bracelet"). This one change is simultaneously merchandising, copywriting, and SEO.

### 2. Trust layer: reviews everywhere + honest pricing
Surface Judge.me stars on every product card and full reviews with photos on every PDP; run a post-purchase review-request flow with photo incentives until each hero product has 5+ reviews (the +270% threshold). Show **explicit dual currency (HK$ with ~US$ equivalent) everywhere**, auto-localize via Shopify Markets, and replace conflicting shipping messages with one clear ladder, e.g.: *Free HK delivery over HK$400 · Flat US$12 worldwide · Free worldwide over US$120* (threshold ≈ 2 items, per evidence; exact numbers to be validated against margin).

### 3. Product pages that sell the outcome
Template: benefit headline → per-stone meaning → affirmation → "your ritual" (how to use) → handmade/one-of-a-kind provenance → sizing inline → transparent shipping/returns → reviews → "Complete the ritual" cross-sell (bundle 3+ save 15%) → FAQ. Sticky add-to-cart on mobile. JSON-LD product + review + breadcrumb structured data (also feeds AI shopping agents).

### 4. Turn the orphaned content into an education hub
Migrate the ~50 meaning pages into a proper **Crystal Guide hub** (`/pages/crystal-guide/...` → ideally blog handles with clean URLs), each page: meaning + persona tagline + intentions served + shoppable product block + links to the matching collection and related guides. Collections link back to their guide. Add a "best crystals for X" article cadence (2–4/month) targeting long-tail intention queries.

### 5. Quiz funnel as the #1 email engine
"Find Your Crystal": 5 intuitive questions → intention result → personalized product picks, with results delivered by email (40–70% opt-in benchmark vs ~4% popups). Replace the footer journal signup with a concrete offer (e.g. HK$80 / US$10 off first order) and stand up the two Klaviyo flows that matter most: welcome and abandoned-cart (flows = 41% of email revenue from 5% of sends).

### 6. Performance & catalog hygiene
App audit (remove/replace anything shipping >10 KB JS that isn't earning it; PageFly pages rebuilt as native sections), preload hero image, lazy-load below the fold, target green Core Web Vitals on mobile. Hide/archive out-of-stock listings (24% of catalog), consolidate the 91 generic loose stones into curated intention sets, retire off-brand SKUs. Establish a monthly "drop" rhythm tied to the lunar/zodiac calendar, honest, renewable urgency that also feeds email and social.

### 7. Traffic: Pinterest + workshops flywheel
Pinterest as the primary paid/organic social bet (demographic bullseye, 96% unbranded searches): pin every product, guide, and ritual. Use the physical Lantau shop and the top-selling candle workshop as content and UGC engines (workshop photos → reviews → social). TikTok/IG crystal content as a second channel when capacity allows.

## What we deliberately do NOT recommend

- Perpetual-sale discounting (wrong for handmade positioning; margin destruction).
- Fake urgency timers (dark pattern; the one-of-a-kind archive is the honest substitute).
- A platform migration: Shopify is not the problem; the theme/app layer and merchandising are.
- Chasing head-term SEO ("crystals"): the win is long-tail intention queries.

## KPIs & realistic targets

| Metric | Today (est.) | 6-month target | Basis |
|---|---|---|---|
| Conversion rate | likely <1% | **1.5–2.5%** | jewelry vertical 0.72% avg; Shopify top-20% >3.2% |
| AOV | ~HK$300–350 | +20–30% via bundles/ladder | bundle + threshold evidence |
| Email revenue share | minimal | 20–30% | Klaviyo flow benchmarks |
| Organic sessions | flat | +50–100% in 6–12 mo | meaning-hub interlinking + long-tail articles |
| Reviews displayed | 0 | 5+ on every hero product | Spiegel 0→5 threshold |
| Mobile LCP | poor (554 KB HTML, 59 scripts) | ≤2.5 s | CWV target |

## 90-day roadmap

**Days 1–14: stop the bleeding (no redesign needed):** enable Judge.me widgets + review-request flow; Shopify Markets auto-currency + dual-currency display; one clear shipping ladder everywhere; fix broken related-products; app audit; hide out-of-stock items; concrete-offer email popup; welcome + abandoned-cart flows.

**Days 15–45: intention layer:** create the 8 intention collections (tag-based, no re-platforming); new mega-menu; rename + rewrite top 20 PDPs with the new template; launch quiz (Octane AI or similar); homepage rebuild per prototype.

**Days 45–90: content & rhythm:** migrate meaning pages into the guide hub with product blocks; publish first "best crystals for X" articles; first lunar-calendar drop + email campaign; Pinterest account seeded with all products/guides; measure against KPI table and iterate.

*Every item maps to concrete Shopify steps in `../playbook/shopify-implementation.md`; the target experience is demonstrated in `../../site-v1-2026-09-19/`.*
