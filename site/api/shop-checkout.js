const { api, checkoutReady, error, orderItems, workshopItem, stripe, transaction } = require('../server/shop.cjs');

module.exports = api(async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  if (!checkoutReady()) throw error('Online checkout is temporarily unavailable.', 503);
  if (req.headers.origin !== process.env.SHOP_ORIGIN) throw error('Invalid checkout origin.', 403);
  const { delivery, lines, id, date, quantity } = req.body || {};
  if (!['hk', 'pickup', 'workshop'].includes(delivery) || typeof id !== 'string' ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
    throw error('Check your delivery choice and try again.', 400);
  }
  const items = delivery === 'workshop' ? [workshopItem(date, quantity)] : orderItems(lines);
  const total = items.reduce((sum, item) => sum + item.amount * item.quantity, 0);
  const client = stripe();
  const session = await transaction(async db => {
    await db.query('SELECT pg_advisory_xact_lock(hashtext($1))', [id]);
    const existing = (await db.query('SELECT status, stripe_session FROM shop_orders WHERE id = $1', [id])).rows[0];
    if (existing) {
      if (existing.status !== 'pending') throw error('Start a new checkout for this cart.', 409);
      const previous = await client.checkout.sessions.retrieve(existing.stripe_session);
      if (previous.status !== 'open') {
        throw error(previous.status === 'complete'
          ? 'This checkout was already submitted. Check your email for the order confirmation.'
          : 'Start a new checkout for this cart.', 409);
      }
      return previous;
    }
    for (const item of items) {
      const reserved = await db.query(
        'UPDATE inventory SET quantity = quantity - $2 WHERE sku = $1 AND quantity >= $2',
        [item.sku, item.quantity]
      );
      if (!reserved.rowCount) throw error(item.name + ' is unavailable in that quantity.', 409);
    }
    const checkout = await client.checkout.sessions.create({
      mode: 'payment',
      ui_mode: 'form',
      integration_identifier: 'custom_embedded_web_0001',
      billing_address_collection: 'required',
      name_collection: { individual: { enabled: true } },
      phone_number_collection: { enabled: false },
      automatic_tax: { enabled: false },
      submit_type: 'auto',
      ...(delivery === 'hk' ? { shipping_address_collection: { allowed_countries: ['HK'] } } : {}),
      return_url: process.env.SHOP_ORIGIN + '/checkout.html?session_id={CHECKOUT_SESSION_ID}',
      expires_at: Math.floor(Date.now() / 1000) + 31 * 60,
      metadata: { order_id: id },
      line_items: items.map(item => ({
        price_data: { currency: 'hkd', unit_amount: item.amount, product_data: { name: item.name } },
        quantity: item.quantity
      })),
    }, { idempotencyKey: id });
    await db.query(
      'INSERT INTO shop_orders (id, status, delivery, items, total, stripe_session) VALUES ($1, $2, $3, $4, $5, $6)',
      [id, 'pending', delivery, JSON.stringify(items), total, checkout.id]
    );
    return checkout;
  });
  res.json({ session_id: session.id, client_secret: session.client_secret, publishable_key: process.env.STRIPE_PUBLISHABLE_KEY });
});
