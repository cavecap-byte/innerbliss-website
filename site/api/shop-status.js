const { api, checkoutReady, pool } = require('../server/shop.cjs');

module.exports = api(async (req, res) => {
  if (req.method !== 'GET') return res.status(405).end();
  if (!checkoutReady()) return res.status(503).end();
  const session = req.query.session;
  if (typeof session !== 'string' || !/^cs_(test|live)_[A-Za-z0-9]+$/.test(session)) return res.status(400).end();
  const order = (await pool.query('SELECT id, status FROM shop_orders WHERE stripe_session = $1', [session])).rows[0];
  if (!order) return res.status(404).end();
  res.json({ status: order.status, number: order.status === 'paid' ? order.id : undefined });
});
