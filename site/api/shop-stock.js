const { api, checkoutReady, pool } = require('../server/shop.cjs');

module.exports = api(async (req, res) => {
  if (req.method !== 'GET') return res.status(405).end();
  if (!checkoutReady()) return res.json({ enabled: false });
  const { rows } = await pool.query('SELECT sku, quantity FROM inventory');
  res.json({ enabled: true, quantities: Object.fromEntries(rows.map(row => [row.sku, row.quantity])) });
});
