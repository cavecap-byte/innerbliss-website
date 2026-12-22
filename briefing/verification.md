# Verification

Four checks, one command. They are deliberately boring: no service, no account, no lockfile.

```
node scripts/verify.mjs            all four
node scripts/verify.mjs --no-browser   copy, links, secrets
node scripts/verify.mjs --only=links   one check
node scripts/verify.mjs --json         machine-readable
```

## What each check does

| Check | Catches | Needs |
| --- | --- | --- |
| `copy` | em and en dashes, plus any rule you add | nothing |
| `links` | missing pages, dead anchors, missing images and CSS | nothing |
| `secrets` | pasted keys, committed `.env`, private keys, credentialed DB URLs | `git` (optional) |
| `pages` | page errors, console errors, broken images, horizontal overflow at each width | Chromium |

The `pages` check serves the local `site/` folder on a random localhost port, including checkout. Entries in `localPages` add the owner guide when present on the local computer. It exercises the storefront without running the Vercel payment functions. Lazy-loaded images are only counted when their layout box was reached; the check reports broken images, not images that were never scrolled into view.

## Booking and asset checks

- At 320, 390 and 1280 pixels, check the home and calendar date links, the next workshop in the menu and each saved checkout date URL. Check the prefilled WhatsApp recipient, date, time, location and availability request without sending.
- With inventory off, unavailable or malformed, keep WhatsApp available. With a simulated enabled response, verify that a positive seat count permits booking and zero or missing seats do not. Never use a real payment or submit an order.
- Check pickup, Hong Kong delivery and overseas delivery. Confirm the item, chosen options, quantity, total and delivery text in the draft.
- Resolve originals from `active/photos/` and the separate homepage cover. Preserve the original site images and catalogue snapshots. Test catalogue and sitemap generation in a disposable copy.
- The secrets check reads tracked files and non-ignored working files. Also confirm the actual stage list when releasing. The local checker cannot guarantee that published history is free of sensitive data.

## Configuration

Everything lives in `site.config.json` at the project root.

```json
{
  "name": "inner-bliss",
  "kind": "static",
  "publishDir": "site",
  "pages": ["/", "/shop.html?cat=jewellery", "/product.html?id=3"],
  "widths": [1280, 390, 320],
  "copyRules": [{ "pattern": "—", "message": "em dash, use a comma" }],
  "allowSecrets": [],
  "ignore": [".git", "node_modules", "input", "feedback", "active", "output", "logs", "archive", ".kit-out"]
}
```

- `pages` takes URLs, including query strings. Add the states that matter: an empty search, a filtered list, a page with a modal open. A page that is not listed is not checked.
- `widths` is the viewport set. 1280 (desktop), 390 (phone) and 320 (small phone) cover most breakage; add 768 when the layout has a tablet breakpoint.
- `kind` is `static` or `nextjs`. For Next.js, set `baseUrl` to the dev server and start it before running the browser check; the script reports a skip if it is not reachable.
- `copyScan` adds folders outside the publish directory to the copy check (useful for markdown content).
- `allowSecrets` takes regex strings for known-safe values, for example a publishable key.

## Adding a check

1. Export `runSomething(config)` from a new `scripts/check-*.mjs`, returning `{ name, passed, failed, skipped, findings, note }`.
2. Register it in `scripts/verify.mjs`.
3. Keep findings as `{ file, line, message }` so every reporter works unchanged.

Do not add a check that needs a paid API or a persistent login. Checks that only run on your machine get skipped, and a skipped check becomes a lie.

## Browser setup

`playwright-core` is installed once, outside the project, into `~/.cache/website-kit`:

```
./scripts/setup-checker.sh              # playwright-core
./scripts/setup-checker.sh --browsers   # plus headless Chromium
```

Override the location with `WEBSITE_KIT_CACHE`, or point at an existing install with `WEBSITE_KIT_PLAYWRIGHT=/path/to/node_modules/playwright-core`. If the installed playwright version does not match a cached Chromium build, the launcher picks the newest cached headless shell instead of failing.

Nothing is added to `package.json`, so the site keeps building on any host without a toolchain.

## In CI

Run all four checks from the release branch. This project keeps its local workflow settings outside the release. Check GitHub and the Vercel preview before merging.
