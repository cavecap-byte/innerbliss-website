const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { Pool } = require('pg');
const Stripe = require('stripe');

const source = fs.readFileSync(path.join(__dirname, '../js/products-data.js'), 'utf8');
const products = vm.runInNewContext(source + '\n[...PRODUCTS, ...VOUCHERS]');
const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 2 });
const owners = ['namaste@innerblissdesigns.com', 'josh.hyder@gmail.com'];
const skuFor = (id, options) => JSON.stringify([id, options]);
const allowed = product => Number.isFinite(product.price) && product.price > 0 && !product.quote;
const inventoryProducts = products.filter(allowed).flatMap(product => {
  const combinations = product.options.reduce(
    (sets, option) => sets.flatMap(set => option.values.map(value => [...set, value])), [[]]
  );
  return combinations.filter(options => product.variants.find(v => skuFor(product.id, v.o) === skuFor(product.id, options))?.a !== false)
    .map(options => ({ sku: skuFor(product.id, options), label: [product.name, ...options].join(' · ') }));
});
const { WORKSHOPS, EVENTS } = vm.runInNewContext(
  fs.readFileSync(path.join(__dirname, '../js/site-data.js'), 'utf8') + '\n({ WORKSHOPS, EVENTS })'
);
const candle = WORKSHOPS.find(workshop => workshop.slug === 'candle-making');
const workshopSeats = EVENTS.filter(event => event.workshop === candle.slug).map(event => ({
  date: event.date,
  sku: 'workshop:' + event.date,
  name: candle.name + ' · ' + event.date + ' · ' + event.time + ' HKT',
  amount: Math.round(candle.price * 100)
}));
inventoryProducts.push(...workshopSeats.map(seat => ({ sku: seat.sku, label: seat.name })));

function workshopItem(date, quantity) {
  const seat = workshopSeats.find(item => item.date === date);
  if (!seat || !Number.isInteger(quantity) || quantity < 1 || quantity > 99 ||
      Date.now() >= Date.parse(date + 'T15:00:00+08:00')) {
    throw error('Choose an upcoming Candle Making date and the number of seats.', 400);
  }
  return { ...seat, quantity };
}

const deliveryLabels = { hk: 'Hong Kong delivery', pickup: 'Mui Wo pickup', workshop: 'Candle Making workshop in Mui Wo' };
const inventorySkus = new Set(inventoryProducts.map(item => item.sku));

function error(message, status) {
  return Object.assign(new Error(message), { status });
}

function orderItems(lines) {
  if (!Array.isArray(lines) || !lines.length || lines.length > 50) throw error('Check your cart and try again.', 400);
  const items = new Map();
  for (const line of lines) {
    const product = products.find(p => p.id === line?.id);
    if (!product || !allowed(product) || !Array.isArray(line.opts) ||
        !Number.isInteger(line.qty) || line.qty < 1 || line.qty > 99) {
      throw error('An item in your cart requires a quote or has invalid options.', 400);
    }
    const sku = skuFor(line.id, line.opts);
    if (!inventorySkus.has(sku)) throw error('An item or option in your cart is unavailable.', 409);
    const variant = product.variants.find(v => skuFor(line.id, v.o) === sku);
    const name = [product.name, ...line.opts].join(' · ');
    const quantity = line.qty + (items.get(sku)?.quantity || 0);
    if (quantity > 99) throw error('Please reduce the order quantity.', 400);
    items.set(sku, { sku, name, quantity, amount: Math.round((variant?.p ?? product.price) * 100) });
  }
  return [...items.values()].sort((a, b) => a.sku.localeCompare(b.sku));
}

function stripe() {
  return new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2026-03-25.dahlia' });
}

function checkoutReady() {
  return ['DATABASE_URL', 'STRIPE_SECRET_KEY', 'STRIPE_PUBLISHABLE_KEY', 'STRIPE_WEBHOOK_SECRET',
    'SHOP_ORIGIN', 'RESEND_API_KEY', 'ORDER_EMAIL_FROM', 'SHOP_ADMIN_PASSWORD'].every(key => process.env[key]);
}

async function transaction(run) {
  const db = await pool.connect();
  try {
    await db.query('BEGIN');
    const result = await run(db);
    await db.query('COMMIT');
    return result;
  } catch (err) {
    await db.query('ROLLBACK');
    throw err;
  } finally {
    db.release();
  }
}

function api(run) {
  return async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    try {
      await run(req, res);
    } catch (err) {
      if (!err.status) console.error('Shop operation failed', err.code || err.name);
      res.status(err.status || 500).json({ error: err.status ? err.message : 'Something went wrong. Please try again.' });
    }
  };
}

module.exports = { workshopItem, deliveryLabels, pool, owners, products, inventoryProducts, inventorySkus, orderItems, error, stripe, checkoutReady, transaction, api };
