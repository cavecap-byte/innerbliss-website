# Inner Bliss Designs

The [live website](https://innerblissdesigns.com/) supports the Mui Wo shop, services and workshops. Customers currently send orders and booking requests on WhatsApp. The shop confirms availability and payment. Stripe checkout is inactive.

Start with [current links and the local owner guide](output/README.md), [project instructions](AGENTS.md) and the [working procedure](briefing/workflow.md).

## Working folders

| Folder | Purpose |
| --- | --- |
| `briefing/` | Requirements, writing style, verification and release instructions |
| `input/` | New owner feedback, files and requests awaiting review |
| `active/` | Original photos, payment setup, handover and Search Console work |
| `output/` | Current website links and the local guide |
| `archive/` | Previous prototype, Shopify research, private evidence and recovery copies |
| `site/` | Vercel production root, including storefront, checkout code and web images |
| `tools/` | Catalogue snapshots, photo preparation and product generation |
| `scripts/` | Local site checks |
| `logs/` | Decisions, checks and outstanding work |

## Local review

From this folder, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory site` and visit [the local homepage](http://127.0.0.1:8000/). Serve only `site/`. This preview uses the WhatsApp fallback. Run `node scripts/verify.mjs` for the [local checks](briefing/verification.md).

GitHub is public. Original photos, owner correspondence, payment material and backups stay on this computer. The owner guide, local automation settings and private session records stay outside the repository. A push to `main` triggers a Vercel production release. Obtain separate approval before publishing. See the [release instructions](briefing/deploy.md).
