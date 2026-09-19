# 03 — Benchmarks & Evidence Dossier (2025–2026)

*Confidence flags: **[P]** primary source · **[S]** secondary · **[F]** flagged (dated, vendor-reported, or single-source — use directionally).*

## 1. Performance & Core Web Vitals

Targets (75th percentile, mobile & desktop separately): **LCP ≤ 2.5 s · INP ≤ 200 ms · CLS ≤ 0.1**. [P] https://web.dev/articles/vitals

Speed → conversion (strongest evidence first):
- Vodafone A/B test: 31% better LCP → **+8% sales, +15% leads, +11% cart-to-visit**. [P] https://web.dev/case-studies/vodafone
- Rakuten 24 A/B test: **+53.4% revenue/visitor, +33.1% CVR, +15.2% AOV**. [P] https://web.dev/case-studies/rakuten
- Deloitte/Google: 0.1 s mobile improvement → retail +8.4% conversions, +9.2% AOV (2019 data). [P, dated] https://web.dev/case-studies/milliseconds-make-millions
- Google confirms CWV is a ranking signal, but a tiebreaker — relevance dominates. [P] https://developers.google.com/search/docs/appearance/page-experience

Shopify-specific:
- Platform baseline is strong (desktop: 92% good LCP, 76% pass all CWV vs ~33% WooCommerce). **If a Shopify store is slow it's theme customization + app bloat, not the platform.** [P] https://almanac.httparchive.org/en/2025/ecommerce
- Shopify's own app budget: **<10 KB JS, <50 KB CSS per app entry point**; never lazy-load the hero image (`fetchpriority="high"`); use `image_tag` for responsive WebP/AVIF; remove leftover code from deleted apps. [P] https://shopify.dev/docs/storefronts/themes/best-practices/performance
- Measured example of app bloat: a cart-drawer app shipping 540 KB of JS vs ~6 KB native. [S] https://www.debugbear.com/blog/shopify-speed-optimization
- **Inner Bliss context:** homepage HTML alone is 554 KB with 59 script tags (our audit) — well outside these budgets.

## 2. Conversion benchmarks

- Global average CVR: **2.72%** (Dynamic Yield, July 2026, enterprise-skewed) / 2.23% (IRP, smaller merchants). Credible range 1.6–2.9%. [P] https://marketing.dynamicyield.com/benchmarks/conversion-rate/ · https://www.irpcommerce.com/en/gb/ecommercemarketdata.aspx
- **Luxury & jewelry: 0.72% — the lowest tracked vertical.** Fashion/costume jewelry 2.0–4.5%; fine jewelry 0.5–1.0%. [P/S]
- Shopify (Littledata, 2,800 stores): average **1.4%**; top-20% >3.2%; top decile >4.7%. Mobile 1.2% vs desktop 1.9%. [P, dated] https://www.littledata.io/ecommerce-conversion-rate
- **Realistic target band for Inner Bliss: 1–2.5%**, with >3.2% marking top-20% Shopify performance.
- Mobile ≈ 70% of sessions; optimized enterprise brands have *inverted* the mobile gap (mobile 2.88% > desktop 2.37% on Dynamic Yield's panel) — mobile UX is where a small store's recoverable gap lives. [S/P]

Cart abandonment (Baymard, Sept 2025): average **70.2%**. Actionable causes: **extra costs 40%** · slow delivery 20% · didn't trust site with card 19% · forced account 18% · checkout too long 17% · returns policy unclear 13% · **couldn't see total cost upfront 12%**. Checkout-UX fixes alone offer a ~35% average CVR uplift; optimal checkout = 12–14 form fields vs 23.5 average; guest checkout must be prominent. [P] https://baymard.com/lists/cart-abandonment-rate
→ *For HK→global shipping, upfront display of shipping cost, duties, and delivery time is the acute issue.*

## 3. Traffic levers

**SEO / content:**
- 95% of US search queries get ≤10 monthly searches — the case for many templated long-tail pages ("crystals for anxiety," "amethyst meaning") over head terms. [P] https://ahrefs.com/blog/long-tail-keywords/
- On-niche proof: Energy Muse's crystal-content strategy — 20× organic traffic, ~900% SEO ROI (agency case study, dated). [F] https://ignitevisibility.com/case-study-energy-muse-900-seo-roi-one-year/
- AI Overviews headwind: position-1 CTR drops ~55–58% on queries with AIOs (Ahrefs Feb 2026; Seer Sept 2025) — **but AIOs appear on <3% of shopping queries** (Semrush Dec 2025). Structure meaning pages to convert readers into product clicks, not just to rank. [P]

**Email/SMS (Klaviyo benchmarks):**
- Email drives ~25–30% of store revenue for mature DTC brands; **automated flows generate ~41% of email revenue from 5.3% of sends**. [P] https://www.klaviyo.com/products/email-marketing/benchmarks
- Abandoned-cart flow: 50.5% open, 3.33% placed-order, $3.65 revenue/recipient (top decile $28.89); multi-step email+SMS recovers 8–12% of carts at the top end. [P] https://www.klaviyo.com/blog/abandoned-cart-benchmarks
- Popup signup averages ~3.5–4%; discount popups convert ~41% better than no-offer. [S]
- **Quiz funnels:** jewelry case study 48.6% email opt-in (Octane AI, vendor-reported); even heavily discounted, an order of magnitude above popups. [F] https://www.octaneai.com/case-studies

**Social:**
- Pinterest: ~70% women, largest cohort 25–34; 85% of weekly pinners have purchased from brand pins; **~96% of searches unbranded** — small brands can win discovery. Demographic bullseye for this niche. [S] https://sproutsocial.com/insights/pinterest-statistics/
- TikTok Shop US GMV $15.1B in 2025 (+68% YoY); #crystaltok ≈ 1.6M posts; crystal live-selling is an established format. [P/F]

## 4. On-site CRO evidence

- **Reviews: 0→5 reviews = +270% purchase likelihood; +380% band for higher-priced items**; verified-buyer badge ≈ +15%; conversion peaks at 4.75–4.99 stars (perfect 5.0 reads as fake). [P] https://spiegel.medill.northwestern.edu/how-online-reviews-influence-sales/ · https://www.powerreviews.com/average-rating-impact-on-conversion/
- Free shipping: extra costs = #1 abandonment cause (40%); 75% of US consumers expect free shipping even under $50 (NRF, dated). Threshold heuristic: ~15–25% above current AOV. [P/S]
- Sticky add-to-cart: +7.9% orders desktop / +5.2% mobile in a controlled single-site A/B. [P, single-site] https://growthrock.co/sticky-add-to-cart-button-example/
- Trust badges: users judge security *visually*; recognized seals + visually encapsulated payment fields raise perceived security (19% of abandoners cite card-trust fear). No credible universal "+X%" exists. [P] https://baymard.com/blog/perceived-security-of-payment-form
- Post-purchase upsells: ~10–20% take rates (vendor consensus; structurally zero-risk since they render after payment). [F]
- Urgency: fake timers are documented dark patterns (Princeton 11K-site crawl; FTC-flagged). **One-of-a-kind pieces make scarcity literally true** — "when it's gone, it's gone" + sold archive is the ethical version. [P]
- Shop Pay: 1.72× checkout conversion vs regular (Shopify internal, selection-biased). [F]

## 5. IA / navigation / search (Baymard unless noted)

- 76% of top-grossing sites rate mediocre-or-worse on homepage/category navigation — the bar is low.
- Subdivide navigation at ~10 categories (Inner Bliss has 60+ flat crystal collections); make subcategories the primary content of intermediary pages; only ~16% of sites do filtering well — **thematic filters (intention, chakra, zodiac) alongside type/price are the niche gap**.
- Site search users convert ~1.7–2.5× non-searchers; autocomplete done well by only 19% of sites.
- Breadcrumbs: near-zero cost, recommended for 3+ level hierarchies; use BreadcrumbList structured data.
- Intention taxonomy validated: 2 of 3 category leaders run intention as primary nav (see 02).

## 6. Design direction (2026, mostly [S]/opinion)

- Premium jewelry pattern: whitespace "gallery style" (Mejuri), expressive high-contrast serif + clean grotesque pairing, editorial layouts; wellness palettes: warm neutrals (sand/stone/clay), sage+taupe+charcoal, misty lavender; ambient gradients over flat color.
- Video loops instead of static product shots; shoppable UGC. Anti-pattern: star-rating overload undermining premium feel.
- Mobile-first specifics [P, Baymard]: sticky ATC bar = price + CTA + variant status, appears when inline ATC scrolls out, 44×44 px targets, transform-only animation (CLS <0.1).
- Agentic commerce (2026 shift): clean structured product data (JSON-LD) now serves AI shopping agents as a second audience.
- Notably: **no spiritual-jewelry brand appears in any credible 2025–26 design roundup** — a real differentiation opening for a genuinely well-designed site in this niche.

## Zombie stats deliberately NOT used

"53% abandon after 3s" (2016) · "Amazon 100ms = 1%" (2006) · "1s delay = −7% conversions" (2008) · "3D/AR +94%" (2020) · fixed "+45% scarcity" claims — all dated or unverifiable.
