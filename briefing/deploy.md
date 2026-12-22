# Inner Bliss release procedure

## Current deployment

The public GitHub repository is `cavecap-byte/innerbliss-website`. A push to `main` triggers Vercel project `inner-bliss` on the `imike` team. The root directory is `site/`. The customer addresses are [innerblissdesigns.com](https://innerblissdesigns.com/) and [www.innerblissdesigns.com](https://www.innerblissdesigns.com/). The Vercel hostname is the review address.

The storefront uses static files and optional Vercel functions. `site/vercel.json` owns the legacy redirects, review-host indexing rule and checkout file inclusion. Keep `site.config.json` in sync with the deployment. Hostinger manages DNS and Zoho handles email. Website releases do not require mail, ownership or access changes.

## Before a release

1. Review the existing working changes. The owner guide, source photos and handover notes stay on the local computer. Preserve unrelated work and check the repository visibility.
2. Run the [verification procedure](verification.md). Check the proposed changes locally, including the WhatsApp booking and cart paths. Never send an order or message during a check.
3. Show the owner the local result, affected files and outstanding issues. Obtain explicit release approval.
4. Review individual paths before staging. Inspect the staged diff. Keep private files, original images, local logs, screenshots and the owner guide off GitHub. Never upload the entire working folder to a host.
5. Publish only the approved changes through the Git integration. Check the production commit and wait for Vercel to report Ready. Verify both customer addresses, the changed pages, legacy redirects and booking links.

## Payments and recovery

Follow the [checkout checklist](../active/payments/STRIPE_INTEGRATION_TODO.md) in an isolated preview. A production settings change can enable checkout without a storefront code change. Keep payments inactive until separately approved after testing. Keep secret values out of project notes, code, screenshots, messages and Git.

A rollback also needs approval. Identify the last verified deployment and the affected changes before acting. Preserve the working WhatsApp booking fallback and verify the result on the business domains. Never force push.
