# Inner Bliss Designs

## Working on the live storefront

Read [the overview](README.md), [the workflow](briefing/workflow.md) and the newest session notes available in the owner's workspace. Old launch notes describe previous hosting plans. GitHub is public. Keep original photos, owner correspondence, account details, backups and local logs private.

Customers use [the live site](https://innerblissdesigns.com/) to browse products, book workshops and arrange orders through WhatsApp. Preserve the dated booking links when inventory is disabled or the service is unavailable. When inventory is enabled, a zero or missing seat count means that booking is unavailable. Keep checkout activation separate from site releases.

## Verification

Use [the verification procedure](briefing/verification.md). Run `node scripts/verify.mjs` and test workshop dates, saved booking links and all delivery choices. Check WhatsApp drafts without sending them. Keep payment tests in an isolated preview with test accounts. Never submit a real order as part of a site check.

Vercel deploys `site/` from `main`. Follow the [release procedure](briefing/deploy.md). Review the staged paths and get separate approval to publish. Validate previews and both production domains against the intended commit.

## Standard folder rules

Use this layout every session. Untracked private folders can be absent in a new clone. Create them locally when needed. Earlier logs describe their original paths and decisions.

| Folder | What goes here |
| --- | --- |
| `briefing/` | Requirements and instructions for [workflow](briefing/workflow.md), [writing](briefing/writing-style.md), [verification](briefing/verification.md) and [release](briefing/deploy.md). |
| `input/` | Private inbox for new owner files, requests and feedback. Clear it after processing. |
| `active/` | Current working records. Use `photos/` for originals, `handover/` for owner materials, `payments/` for the checkout checklist, `payments/private/` for sensitive correspondence and `search-console/` for current indexing evidence. |
| `output/` | [Current links](output/README.md) and access to the local owner guide. Remove superseded deliverables. |
| `archive/` | `shopify/` for early research, `site-v1-2026-09-19/` for the prototype, `private/` for prior owner feedback, domain evidence and alternate photos, and `backups/` for verified recovery copies. |
| `site/` | Application and public assets. Keep this directory name and Vercel root stable. The untracked owner guide uses these assets for local review. |
| `tools/`, `scripts/`, `logs/` | Generators and catalogue snapshots, verification tools and project history. Keep the current paths. |

- Use each new input to update the relevant work. Retain completed inputs only when they have ongoing or historical value. Keep original source files off the public website. Keep temporary development files out of deliverables and clean them up after checks. Add technical folders only where needed.
- Decide technical classification, dependencies and location. Before cleanup, inventory files and folders, investigate dependencies, classify each file as Critical, Active, Archive or Delete and propose the structure and grouped removals. Ask the owner about genuinely uncertain business relevance.
- Get approval before deleting or restructuring. Preserve existing edits. Verify a recovery copy, update approved references, validate the result and present it for acceptance. Publication, payment activation, account transfer and access changes each require separate approval.
- Keep sources and correspondence private. Review the actual paths before staging. Only the technical checkout checklist under `active/payments/` is eligible for Git. Exclude the owner guide, screenshots, backups and new local logs. Ignore rules do not remove previously tracked files or history.

## Project Goal
Support the Mui Wo shop with a website for workshops, services and handmade gifts. Customers currently send booking requests and orders through WhatsApp. The shop confirms availability and payment details directly. Keep this path usable while the owners prepare online checkout.

## Runtime reference

```
tools/gen_products.py        generates site/js/products-data.js and site/sitemap.xml from tools/data/
tools/photos.py              active/photos/ to site/images/ in multiple sizes
site/                        production root
  checkout.html              workshop links and payment return page, using js/checkout.js
  api/shop-*.js              inventory, checkout, payment status, webhook and order administration
  server/                    shared checkout logic in shop.cjs and database schema in schema.sql
  index.html                 home, workshop dates, gifts, services, mission, reviews and shop details
  services.html              7 services (#slug anchors) with "What happens" drafts, #how-it-works, #faq, book via WhatsApp
  shop.html                  ?q= search · ?cat= &sub= &style= (bracelets: zodiac|intention|designer|diy) &for= (men|women) &intent= ; ?by=intention = tiles
  product.html               ?id=N, "At a glance" box first, options (required ones must be chosen), story folded
  workshops.html             Candle Making dates (#dates), DIY Jewelry and group enquiries (#private)
  gifts.html                 festive gift guide: price bands, experiences, vouchers (#vouchers), corporate (#teams)
  about.html                 story from her old Our Story page, Yina & Josh cards, Wheel of Inner Bliss, visit block
  contact.html               WhatsApp/visit/email, #directions, #help (free consultation, custom, bulk), #delivery
  feedback.html              earlier review page, kept at its existing address
  owner-guide.html           local guide, Git-ignored and checked at three widths
  vercel.json                checkout function files, legacy redirects and noindex on the review host
  images/                    self-hosted photos: hero cover, page photos (visit, workshop, family, Yina, Josh); images/p/ = product photos
  css/main.css  js/main.js   single stylesheet (tokens in :root); shared chrome, cart, cards, events, sticky ATC
```
