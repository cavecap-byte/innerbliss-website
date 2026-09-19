# Inner Bliss Designs — Website Relaunch

## Project Status
- **Current Phase:** First draft complete and pushed to GitHub — full research pack, Shopify playbook, and working 7-page redesign prototype. Three feedback rounds from Michael incorporated, plus a full mobile audit with four polish fixes (commit `58883f6`). Awaiting Vercel connection + review by Yina (co-owner).
- **Last Updated:** 19 September 2026
- **Repo:** https://github.com/cavecap-byte/inner-bliss-relaunch (private, branch `main`)
- **Deployment:** Vercel to be connected by Michael (import repo, Framework `Other`, **Root Directory = `site`**, no build command). Auto-deploys from `main` once connected.
- **Next Steps:** Vercel import + send preview link to Yina · replace illustrative data with real sources (Judge.me reviews, real welcome offer, workshop dates from their booking calendar, margin-check the shipping ladder) · optional founder portrait in the mission band · then start Week-1 quick wins on the live Shopify store per `playbook/shopify-implementation.md`

## Project Goal
Advise the owners of innerblissdesigns.com (HK crystal jewelry / spiritual-wellness Shopify store, flat sales for ~2 years). Michael is an advisor and minority investor. Deliverables: deep audit of the current site, competitor research, growth strategy, and a high-fidelity static prototype of the redesigned store to align the owners before touching the live Shopify site. **The prototype is a design/UX demonstration — the real store stays on Shopify; every prototype change maps to Shopify steps in the playbook.**

## Context on the owners (matters for all design decisions)
- Josh & Yina Hyder, certified healers, founded 2022 after Yina's postnatal-depression journey. Physical shop + atelier in Mui Wo, Lantau Island.
- **Very spiritual and personal — the shop is secondary to their healing mission.** Design must lead with warmth/mission, never with discounts or hard-sell (see feedback round 3). Michael pushes for functionality/speed; the design must hold both.
- Brand DNA: bronze infinity logo, golden sunset-over-water imagery, nautical "navigate within" language ("Wheel of Inner Bliss", "join the crew").

## Tech Stack
- Prototype: plain static HTML/CSS/JS, zero frameworks, no build step. Open `site/index.html` or serve `site/` with any static server.
- Fonts: system stacks only. Images: hot-linked from Shopify CDN with `width=`/`quality=` params; logo assets extracted locally to `site/assets/`.
- Product data: `site/js/products-data.js` — 32 real products (real HKD prices, real images) adapted from the live store's `products.json`; names rewritten intention-led. **Ratings/review counts are illustrative placeholders.**
- Live store (not touched): Shopify, Impulse theme v8.1.0, apps: Klaviyo, Judge.me, Avada SEO, PageFly, appointments.

## Project Structure
```
CLAUDE.md                    this file
logs/                        session logs
README.md                    overview + honesty notes (what's illustrative)
research/
  01-site-audit.md           current-site audit, 9 ranked issues
  02-competitor-teardowns.md 6 store teardowns + 12 winner patterns
  03-benchmarks-evidence.md  CRO/perf evidence, all claims sourced + flagged
  04-strategy.md             positioning, 7 moves, KPIs, 90-day roadmap
playbook/
  shopify-implementation.md  Week-1 quick wins vs structural changes, mapped to Shopify admin
site/                        the prototype (deploy root for Vercel)
  index.html                 homepage
  collection.html            intentions + ?intent=<key> + ?group=jewelry|rituals|stones
  product.html               rebuilt PDP (Guardian's Eye bracelet, product id 1)
  quiz.html                  5-question quiz → email gate → picks
  guide.html                 "Crystal Meanings" glossary hub + Amethyst sample entry
  about.html                 story, workshops, healing sessions
  rationale.html             findings + what-this-draft-changes (linked from top banner, for Yina)
  css/main.css               single stylesheet, design tokens in :root
  js/main.js                 shared chrome (header/footer/cart drawer/toast), renderChrome(active)
  js/products-data.js        product + intention data (regenerate: scratchpad gen_products.py)
  assets/                    logo-mark.png (cropped infinity), logo-full.png
```

## Design System (settled through 3 feedback rounds — don't regress these)
- **Palette:** warm sand/cream base, **bronze `#a06428`** (from their logo) for kickers/accents, deep sea-teal `#206059`/`#163f40` for CTAs/footer only. Golden-hour glow on hero. NOT cool-teal-dominant (round-3 feedback: read too commercial, like Conscious Items).
- **Type:** serif display (Iowan Old Style stack) + system sans. Italic serif for spiritual voice (mission quotes, affirmations).
- **Mission-first-but-shop-functional:** bestsellers with prices in first scroll, then the founders' mission band (their sunset image + their own words + charity line) within two scrolls. Email capture leads with belonging ("Sail with us, inward"), offer second.
- **Workshop ticker** under hero: subtle (cream bg, muted bronze text) — round-4 feedback said the earlier bronze band was too dominant. Pauses on hover, static under reduced-motion.
- **Header:** logo = cropped infinity mark + text wordmark (full logo's text illegible at header size); full logo in footer. Nav labels one line each, never two.
- **Top bars:** the prototype note (`.note-proto`) and announcement bar (`.announce`) share identical typography — 13px, 0.02em letter-spacing, 9px/16px padding. Keep them in sync if either changes.
- Currency always dual: `HK$X` + `≈ US$Y` (rate 7.82 in main.js). Free-ship ladder: HK over HK$400 / flat US$12 / free over US$120 — **proposal, needs margin validation**.
- **Mobile behaviors (settled after mobile audit, don't regress):** no toast on add-to-cart — the cart drawer opening IS the confirmation (a toast covered its checkout button); PDP sticky add-to-cart appears only after scrolling *past* the main button, never on load (anti-pushy, matches round-3 feedback); collection filter rail is a `<details>` starting collapsed on mobile so products sit in the first scroll (desktop: always open, summary inert); tap-target sizes bumped under `@media (pointer: coarse)`. On the live Shopify store these map to Impulse theme settings, not custom code.

## Verification workflow
Headless Chromium via `playwright-core` + cached browser at `~/Library/Caches/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-mac-arm64/chrome-headless-shell` (`npm install playwright-core` in the session scratchpad, scripts live there too — they don't persist between sessions, rewrite as needed). Check every page desktop 1280px + mobile 390px **and 320px** for pageerrors + horizontal overflow (`document.documentElement.scrollWidth > clientWidth`); also exercise hamburger nav, cart drawer, sticky ATC, and collection filters. Caveat: full-page screenshots show blank boxes where `loading="lazy"` images haven't scrolled into view — artifact, not a bug. Lighthouse via `npx lighthouse` with `CHROME_PATH` pointed at the Playwright "Google Chrome for Testing" binary. Last scores (homepage, mobile-sim): **Perf 90 · A11y 95 · SEO 100 · TBT 0ms · CLS 0**. Mobile audit 19 Sep 2026: all 7 pages clean at 390px and 320px.

## Key facts from research (for quick reference)
- Store currency HKD (median item HK$272 ≈ US$35); 24% of live listings out of stock; ~50 crystal-meaning pages exist but orphaned; Judge.me installed but no reviews displayed anywhere.
- Jewelry = lowest-CVR vertical (0.72% avg); realistic target 1–2.5%; Shopify top-20% >3.2%.
- 0→5 visible reviews ≈ +270% purchase likelihood (Spiegel/Northwestern). Extra costs = #1 abandonment cause (40%, Baymard). Flows = 41% of email revenue from 5% of sends (Klaviyo).
- Competitor models: Tiny Rituals = premium-flat + bundles (our chosen pricing model — no perpetual discounting); Conscious Items = perpetual-sale (rejected, wrong for handmade); Energy Muse = declining despite best content (content without PDP mechanics fails); House of Intuition = spiritual-first that converts (closest role model).
