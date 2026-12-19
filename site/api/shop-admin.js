const { createHash, timingSafeEqual } = require('node:crypto');
const { api, pool, inventoryProducts, inventorySkus, error, deliveryLabels } = require('../server/shop.cjs');

const digest = value => createHash('sha256').update(value).digest();
const escape = value => String(value ?? '').replace(/[&<>"']/g, ch => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[ch]);

module.exports = api(async (req, res) => {
  const password = process.env.SHOP_ADMIN_PASSWORD;
  if (!password || !process.env.DATABASE_URL) return res.status(503).end();
  const expected = 'Basic ' + Buffer.from('orders:' + password).toString('base64');
  if (!timingSafeEqual(digest(expected), digest(req.headers.authorization || ''))) {
    res.setHeader('WWW-Authenticate', 'Basic realm="Inner Bliss Orders", charset="UTF-8"');
    return res.status(401).end();
  }
  if (req.method === 'POST') {
    if (req.headers.origin !== process.env.SHOP_ORIGIN) throw error('Invalid request origin.', 403);
    const { sku, quantity, previous } = req.body || {};
    if (!inventorySkus.has(sku) || typeof quantity !== 'string' || !/^\d{1,5}$/.test(quantity) || typeof previous !== 'string' || !/^\d{1,5}$/.test(previous)) {
      throw error('Enter a valid available quantity.', 400);
    }
    const updated = await pool.query(
      `INSERT INTO inventory (sku, quantity)
       SELECT $1::text, $2::integer WHERE $3::integer = 0 OR EXISTS (SELECT 1 FROM inventory WHERE sku = $1)
       ON CONFLICT (sku) DO UPDATE SET quantity = excluded.quantity WHERE inventory.quantity = $3`,
      [sku, Number(quantity), Number(previous)]
    );
    if (!updated.rowCount) throw error('Stock changed while you were editing. Reload the order dashboard and try again.', 409);
    return res.redirect(303, '/api/shop-admin#inventory');
  }
  if (req.method !== 'GET') return res.status(405).end();
  const [{ rows: orders }, { rows: stock }] = await Promise.all([
    pool.query("SELECT * FROM shop_orders WHERE status = 'paid' ORDER BY created_at DESC"),
    pool.query('SELECT sku, quantity FROM inventory')
  ]);
  const quantities = new Map(stock.map(row => [row.sku, row.quantity]));
  res.setHeader('Content-Security-Policy', "default-src 'none'; form-action 'self'; frame-ancestors 'none'; style-src 'unsafe-inline'");
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>Inner Bliss orders</title><style>body{max-width:60rem;margin:2rem auto;padding:0 1rem;font:16px system-ui} article,form{padding:.75rem;border-bottom:1px solid #ccc} pre{white-space:pre-wrap} input{width:6rem}</style>
<h1>Paid orders</h1><a href="#inventory">Manage stock</a>
${orders.map(order => `<article><h2>${escape(order.id)}</h2>
<p>${escape(order.created_at.toISOString())} · HK$${(order.total / 100).toFixed(2)} · ${escape(deliveryLabels[order.delivery])}</p>
<ul>${order.items.map(item => `<li>${item.quantity} × ${escape(item.name)}</li>`).join('')}</ul>
<p>${escape(order.customer?.name)} · ${escape(order.customer?.email)}</p>
<pre>${escape(Object.values(order.customer?.shipping?.address || {}).filter(Boolean).join('\n'))}</pre>
<p>${order.notified_at ? 'Confirmation emails sent' : 'Confirmation emails pending'}</p></article>`).join('') || '<p>No paid orders yet.</p>'}
<h2 id="inventory">Available stock</h2><p>Enter sellable quantities after any units currently reserved at checkout.</p>
${inventoryProducts.map(item => `<form method="post"><input type="hidden" name="sku" value="${escape(item.sku)}">
<input type="hidden" name="previous" value="${quantities.get(item.sku) ?? 0}"><label>${escape(item.label)} <input type="number" name="quantity" min="0" max="99999" required value="${quantities.get(item.sku) ?? 0}"></label>
<button>Save stock</button></form>`).join('')}</html>`);
});
