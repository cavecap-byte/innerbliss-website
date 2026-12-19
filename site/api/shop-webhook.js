const { api, checkoutReady, error, owners, deliveryLabels, stripe, transaction } = require('../server/shop.cjs');

async function sendEmail(key, to, subject, content, replyTo) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + process.env.RESEND_API_KEY,
      'Content-Type': 'application/json',
      'Idempotency-Key': key
    },
    body: JSON.stringify({ from: process.env.ORDER_EMAIL_FROM, to, subject, text: content, reply_to: replyTo }),
    signal: AbortSignal.timeout(8000)
  });
  if (!response.ok) throw new Error('Order email failed');
}

module.exports = api(async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  if (!checkoutReady()) throw error('Order processing is temporarily unavailable.', 503);
  const chunks = [];
  let length = 0;
  for await (const chunk of req) {
    length += chunk.length;
    if (length > 1024 * 1024) throw error('Webhook too large.', 413);
    chunks.push(chunk);
  }
  let event;
  try {
    event = stripe().webhooks.constructEvent(Buffer.concat(chunks), req.headers['stripe-signature'], process.env.STRIPE_WEBHOOK_SECRET);
  } catch {
    throw error('Invalid Stripe signature.', 400);
  }
  const paidEvent = ['checkout.session.completed', 'checkout.session.async_payment_succeeded'].includes(event.type);
  const releaseEvent = ['checkout.session.expired', 'checkout.session.async_payment_failed'].includes(event.type);
  if (!paidEvent && !releaseEvent) return res.status(200).end();

  const session = event.data.object;
  await transaction(async db => {
    const order = (await db.query('SELECT * FROM shop_orders WHERE stripe_session = $1 FOR UPDATE', [session.id])).rows[0];
    if (!order) return;
    if (releaseEvent && order.status === 'pending') {
      for (const item of order.items) {
        await db.query('UPDATE inventory SET quantity = quantity + $2 WHERE sku = $1', [item.sku, item.quantity]);
      }
      await db.query("UPDATE shop_orders SET status = 'expired' WHERE id = $1", [order.id]);
      return;
    }
    if (session.payment_status !== 'paid' || session.amount_total !== order.total || session.currency !== 'hkd' ||
        order.status !== 'pending') return;
    const customer = {
      name: session.customer_details?.name,
      email: session.customer_details?.email,
      shipping: session.collected_information?.shipping_details
    };
    await db.query("UPDATE shop_orders SET status = 'paid', customer = $2 WHERE id = $1", [order.id, JSON.stringify(customer)]);
  });

  // Commit payment before sending email so a mail outage never hides a paid order.
  if (paidEvent) await transaction(async db => {
    const order = (await db.query(
      "SELECT * FROM shop_orders WHERE stripe_session = $1 AND status = 'paid' AND notified_at IS NULL FOR UPDATE",
      [session.id]
    )).rows[0];
    if (!order) return;
    const subject = 'Inner Bliss order ' + order.id;
    const details = [
      ...order.items.map(item => item.quantity + ' × ' + item.name),
      'Total paid: HK$' + (order.total / 100).toFixed(2),
      'Order type: ' + deliveryLabels[order.delivery]
    ].join('\n');
    await Promise.all([
      sendEmail(order.id + '/customer', [order.customer.email], subject,
        'Thank you for your order. We received your payment.\n\n' + details, owners[0]),
      sendEmail(order.id + '/owners', owners, subject,
        'A paid order is ready to fulfill.\n\n' + details + '\n\nCustomer: ' + order.customer.email +
        '\n' + process.env.SHOP_ORIGIN + '/api/shop-admin', order.customer.email)
    ]);
    await db.query('UPDATE shop_orders SET notified_at = now() WHERE id = $1', [order.id]);
  });
  res.status(200).end();
});
