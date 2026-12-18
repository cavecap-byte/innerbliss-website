CREATE TABLE IF NOT EXISTS inventory (
  sku text PRIMARY KEY,
  quantity integer NOT NULL CHECK (quantity >= 0)
);

CREATE TABLE IF NOT EXISTS shop_orders (
  id uuid PRIMARY KEY,
  status text NOT NULL CHECK (status IN ('pending', 'paid', 'expired')),
  delivery text NOT NULL CHECK (delivery IN ('hk', 'pickup', 'workshop')),
  items jsonb NOT NULL,
  total integer NOT NULL,
  stripe_session text UNIQUE,
  customer jsonb,
  notified_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Apply when upgrading a database created before workshop bookings were added.
ALTER TABLE shop_orders DROP CONSTRAINT IF EXISTS shop_orders_delivery_check;
ALTER TABLE shop_orders ADD CONSTRAINT shop_orders_delivery_check CHECK (delivery IN ('hk', 'pickup', 'workshop'));
