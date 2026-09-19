# 01 — Site Audit: innerblissdesigns.com

*Audited 2026-09-19. Methods: full-page fetches of homepage, collection, product, brand pages; sitemap and catalog analysis via Shopify's public `products.json` (250 products); raw HTML inspection for theme, apps, and script weight. Google PageSpeed API was quota-limited on the day of audit, so page-weight analysis was done manually on the raw HTML.*

## Snapshot

| | |
|---|---|
| Platform | Shopify, Archetype **Impulse** theme v8.1.0 (live theme named "Wheel Draft") |
| Apps detected | Klaviyo (email), **Judge.me (reviews)**, Avada SEO, PageFly page builder, tabbed descriptions, digital appointments (booking), Shop Pay |
| Catalog | ~253 products; 91 bracelets, 91 loose stones, 19 earrings, 12 necklaces, remainder long-tail (candles, bowls, totes, gua sha, one-off items incl. dog apparel) |
| Pricing (HKD) | min HK$30 · median **HK$272 (~US$35)** · mean HK$323 · max HK$2,500 |
| Stock | **77 of 321 listings out of stock (~24%)** |
| New products | Almost none since early 2023 (a handful of publishes in 2024–2025) — "New Drops" section is effectively stale |
| Content | 2 blogs (~16 posts) + **~50 crystal-meaning pages** (e.g. `/pages/amethyst-healing-properties-everyday-uses-inner-bliss`) |
| Languages/markets | EN / ES / ZH, ~190-country currency selector, default currency **HKD** |
| Homepage weight | **554 KB of HTML alone, 59 `<script>` tags** before images — heavy for mobile |

## Genuine assets (what the relaunch must amplify, not erase)

1. **Authentic founder story.** Josh & Yina Hyder, founded 2022 after Yina's postnatal depression led them to mindfulness; Yina trained in Akashic Records & Reiki, Josh a Certified Healing Facilitator (Crystal Healing, Neuro-Energetic Kinesiology). Physical shop in Mui Wo, Lantau Island, HK. This is exactly the provenance story competitors like House of Intuition build their whole moat on — and it's buried on `/pages/our-story`.
2. **Handmade, one-of-a-kind pieces.** Permits *honest* scarcity ("one of a kind — when it's gone, it's gone"), which research shows is the ethical, effective form of urgency.
3. **Services revenue line.** Counseling, workshops (candle-making workshop is the #1 best-seller!), private consultations — competitors put services in primary nav and cross-pollinate with retail.
4. **Existing SEO content.** ~50 crystal-meaning pages already written — the hard work exists; it's just orphaned (see issue 6).
5. **Reviews infrastructure already paid for.** Judge.me is installed — just not surfaced.
6. **The "Wheel of Inner Bliss" concept** — a differentiating brand framework (nautical self-navigation) that no competitor has; currently vague and product-disconnected.

## Critical issues (ranked by likely revenue impact)

### 1. Currency confusion + broken free-shipping economics
Store default is HKD, often rendered as a bare "$". An international visitor sees a bracelet at "$285" and reads **US$285 for a ~US$36 item — a 8–10× perceived price inflation**. Simultaneously, free-shipping messaging conflicts across the site: the PDP shows both "Free worldwide shipping" and "Free international shipping on orders over USD $300". A US$300 threshold is ~8.5× the median item price — functionally unreachable, while winners set thresholds at 1.5–2.5× AOV (US$79–125). Baymard: unexpected/unclear costs are the **#1 cause of cart abandonment (40%)**.

### 2. Zero visible social proof
No review stars on product cards, no review section on product pages — despite Judge.me being installed. Spiegel Research Center: going from 0→5 displayed reviews raises purchase likelihood **+270%**, and the effect is *larger* (+380%) for higher-priced items. Winning competitors show review counts 4+ times on the homepage alone (Conscious Items: "4.9/5 from 9,229 reviews"). This is likely the single cheapest fix with the largest effect.

### 3. Product pages sell specs, not outcomes — and cross-sell is broken
The audited best-seller PDP (Lapis Lazuli Evil Eye Bracelet) has good photos and variant UX, but: no crystal meaning/benefit copy at all, no sizing guidance inline (it exists on a separate page), no care instructions, no reviews — and "You may also like" recommends *the same product back*. Competitor formula: emotional benefit headline → per-stone meaning → affirmation → "how to use" ritual → specs last → reviews → "complete the ritual" cross-sell bundle.

### 4. Information architecture by mineral, not by customer need
60+ collections named by crystal (abalone → tourmaline), navigated via alphabetized submenus (A–E, F–O, P–Z). Customers don't search "botswana agate" — they search "crystals for anxiety". Market leaders run **triple-axis IA**: by intention (Protection, Love, Wealth, Calm…), by zodiac, by crystal, by product type — the same SKU findable 3–4 ways, with intention as the *primary* axis. Inner Bliss has zero intention-based browsing and no quiz/finder.

### 5. Homepage buries the shop
Hero: "Be Your Captain — Learn to Navigate within" — poetic, but says nothing about what's sold; no products or prices above the fold; email capture sits in the footer with a soft offer (journal download) instead of a concrete dollar incentive. Winners put 4 best-sellers with prices directly under a benefit-led hero with a "Shop Bestsellers" CTA.

### 6. SEO content exists but is orphaned
The ~50 crystal-meaning pages live at unstructured URLs (`/pages/x-healing-properties-everyday-uses-inner-bliss`), aren't linked from the matching collections or PDPs, and don't link to shoppable products. Energy Muse's equivalent hub (70+ meaning pages, each linking to shoppable collections) reportedly drove 20× organic traffic growth. The content investment has been made; the architecture wastes it.

### 7. Performance drag from app/theme bloat
554 KB HTML + 59 scripts (Klaviyo, Judge.me loader, appointments embed, PageFly, Avada, multiple Shopify modules). Shopify's own performance budget suggests <10 KB JS per app embed. Web Almanac 2025: Shopify stores that fail Core Web Vitals almost always fail on theme customization + third-party scripts, not the platform. Causal A/B evidence (Vodafone, Rakuten) ties LCP improvements directly to +8–33% conversion.

### 8. Catalog hygiene
24% of listings out of stock (creates dead-end browsing); near-zero new-product cadence for ~2 years (kills repeat visits, email content, and "new drops" credibility); 91 undifferentiated loose stones with generic names; mixed one-off products (dog apparel, QR-code designs) dilute the assortment story.

### 9. Business-line sprawl without a funnel
Products, counseling, workshops, a book-in-progress, a loyalty program, a referral program, "message in a bottle" — many initiatives, no clear customer journey connecting them. The relaunch should define one: **discover (quiz/guide) → first purchase (entry-price bracelet/tumbles) → ritual deepening (candles, sets, workshops) → relationship (counseling, loyalty)**.

## What this means

Flat sales for 2 years are consistent with this profile: decent traffic-capable content and product, but (a) international visitors bounce on perceived price, (b) those who stay see no social proof and no reason-to-buy copy, (c) organic discovery is capped by orphaned SEO and material-based IA, and (d) nothing new pulls past customers back. None of these require new inventory or ad spend to fix — they are website-architecture and merchandising problems, which is what the relaunch prototype addresses. See `04-strategy.md` for the plan and `../playbook/shopify-implementation.md` for the mapping to their live store.
