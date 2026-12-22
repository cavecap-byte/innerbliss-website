# Launching Inner Bliss checkout

The site now has a Stripe embedded payment form for one-time HKD orders. Card checkout covers Hong Kong delivery and Mui Wo pickup. Overseas delivery and quote-only products use WhatsApp. The server calculates prices from the existing catalog and uses the database to reserve stock. Confirmed payments appear at `/api/shop-admin` and generate separate customer and owner confirmation emails. The owner recipients are namaste@innerblissdesigns.com and josh.hyder@gmail.com.

## Set up a preview

1. Provision PostgreSQL for the Vercel project and run [the schema](../../site/server/schema.sql). Use a separate database for preview and production. Use the provider's pooled connection string.
2. Rotate the test Stripe secret key shared in the notes. In Vercel, set the following in Preview for a stable preview hostname. Enter secrets directly in Vercel.

   | Variable | Value |
   |---|---|
   | `DATABASE_URL` | Pooled PostgreSQL URL |
   | `STRIPE_SECRET_KEY` | Replacement Stripe test secret key |
   | `STRIPE_PUBLISHABLE_KEY` | Matching Stripe test publishable key |
   | `STRIPE_WEBHOOK_SECRET` | Signing secret for this environment's Stripe webhook |
   | `SHOP_ORIGIN` | Exact HTTPS origin without a trailing slash |
   | `RESEND_API_KEY` | Send-only Resend API key |
   | `ORDER_EMAIL_FROM` | Sender on a domain verified in Resend |
   | `SHOP_ADMIN_PASSWORD` | Strong randomly generated password for username `orders` |
3. Add a Stripe webhook for `/api/shop-webhook` on the preview hostname. Stripe must be able to reach it without Vercel preview authentication. Subscribe to `checkout.session.completed`, `checkout.session.expired`, `checkout.session.async_payment_succeeded`, and `checkout.session.async_payment_failed`. Use the signing secret for this specific endpoint.
4. Open `/api/shop-admin` and enter test quantities. Each product option can have its own count. Unentered options show as sold out once checkout is enabled. Quantities represent currently available units, excluding units already reserved at checkout.
5. Before running a test that sends email, coordinate with the owner recipients. Place a test order with Stripe's `4242 4242 4242 4242` card, a future expiry and any valid test CVC. Verify the paid order, stock, shipping or pickup details and both confirmation emails. Test a declined payment, session expiry and a replay of the same webhook. Stripe retries webhook failures. The email provider's idempotency keys protect against duplicate sends within its retry window.

## Launch

Set the production equivalents of those variables, using the live Stripe credentials, live webhook and production database. Enter the real available stock counts before opening card checkout. Deploy the same code after the preview test passes. The production origin should be the canonical storefront hostname.

Checkout Studio settings used in [the session endpoint](../../site/api/shop-checkout.js) include form mode, required billing address, individual name collection, no phone collection, no automatic tax, and the supplied integration identifier. The [Stripe form](../../site/js/checkout.js) uses the supplied appearance. One-time card payment and Hong Kong-only shipping reflect the storefront's current delivery flow. Stripe Price IDs are optional because the endpoint creates line items from the catalog.

[Stripe test cards](https://docs.stripe.com/testing) · [Stripe webhook setup](https://docs.stripe.com/webhooks) · [Resend sender domains](https://resend.com/docs/dashboard/domains/introduction)

## Workshop payments

Enter available seat counts for each Candle Making date in the order dashboard. Stripe chooses available methods from the account's payment method settings and the customer's eligibility. Enable and test Alipay and WeChat Pay in Stripe to verify whether each appears for this Hong Kong checkout. FPS receipt links go to the site's configured WhatsApp number. Verify FPS payments manually and account for those seats in the dashboard. The checkout includes the supplied PayMe payment link. Verify PayMe receipts manually and account for those seats in the dashboard, as with FPS.
