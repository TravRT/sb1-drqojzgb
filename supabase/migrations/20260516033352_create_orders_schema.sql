/*
  # Amazon Orders Schema

  1. New Tables
    - `orders`
      - `id` (text, primary key) — Amazon-style order number e.g. "114-1234567-8901234"
      - `date` (text) — Display date string e.g. "May 12, 2026"
      - `status` (text) — 'Delivered' | 'Shipped' | 'Processing' | 'Cancelled'
      - `total` (numeric) — Order grand total
      - `subtotal` (numeric)
      - `shipping` (numeric)
      - `tax` (numeric)
      - `delivered_date` (text, nullable)
      - `estimated_delivery` (text, nullable)
      - `tracking_number` (text, nullable)
      - `payment_method` (text)
      - `ship_to_name` (text)
      - `ship_to_line1` (text)
      - `ship_to_line2` (text, nullable)
      - `ship_to_city` (text)
      - `ship_to_state` (text)
      - `ship_to_zip` (text)
      - `ship_to_country` (text)
      - `cancellation_reason` (text, nullable) — shown for cancelled orders
      - `delivery_note` (text, nullable) — e.g. "Package was left in a secure location"
      - `created_at` (timestamptz)
      - `sort_order` (integer) — controls display order

    - `order_items`
      - `id` (uuid, primary key)
      - `order_id` (text, FK → orders.id)
      - `name` (text) — full product name
      - `price` (numeric)
      - `quantity` (integer)
      - `image` (text) — image URL
      - `seller` (text)
      - `return_deadline` (text, nullable)

  2. Security
    - Enable RLS on both tables
    - Public read-only access policies (no auth required — this is a demo app)

  3. Seed Data
    - 4 sample orders matching the current mock data
*/

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
  id text PRIMARY KEY,
  date text NOT NULL,
  status text NOT NULL DEFAULT 'Processing',
  total numeric(10,2) NOT NULL DEFAULT 0,
  subtotal numeric(10,2) NOT NULL DEFAULT 0,
  shipping numeric(10,2) NOT NULL DEFAULT 0,
  tax numeric(10,2) NOT NULL DEFAULT 0,
  delivered_date text,
  estimated_delivery text,
  tracking_number text,
  payment_method text NOT NULL DEFAULT '',
  ship_to_name text NOT NULL DEFAULT '',
  ship_to_line1 text NOT NULL DEFAULT '',
  ship_to_line2 text,
  ship_to_city text NOT NULL DEFAULT '',
  ship_to_state text NOT NULL DEFAULT '',
  ship_to_zip text NOT NULL DEFAULT '',
  ship_to_country text NOT NULL DEFAULT 'United States',
  cancellation_reason text,
  delivery_note text,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read orders"
  ON orders FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can insert orders"
  ON orders FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can update orders"
  ON orders FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete orders"
  ON orders FOR DELETE
  TO anon, authenticated
  USING (true);

-- Order items table
CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id text NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  name text NOT NULL,
  price numeric(10,2) NOT NULL DEFAULT 0,
  quantity integer NOT NULL DEFAULT 1,
  image text NOT NULL DEFAULT '',
  seller text NOT NULL DEFAULT 'Amazon.com',
  return_deadline text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read order_items"
  ON order_items FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can insert order_items"
  ON order_items FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can update order_items"
  ON order_items FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete order_items"
  ON order_items FOR DELETE
  TO anon, authenticated
  USING (true);

-- Seed: orders
INSERT INTO orders (id, date, status, total, subtotal, shipping, tax, delivered_date, tracking_number, payment_method, ship_to_name, ship_to_line1, ship_to_line2, ship_to_city, ship_to_state, ship_to_zip, delivery_note, sort_order)
VALUES
  ('114-0878251-2683421', 'May 12, 2026', 'Cancelled', 0, 0, 0, 0, null, null, 'Visa ending in 4242', 'Dillon Vujongyia', '123 Main Street', 'Apt 4B', 'Cottage Grove', 'MN', '55016', null, 1),
  ('114-9516303-7335445', 'May 12, 2026', 'Delivered', 29.75, 27.99, 0, 1.76, 'May 13, 2026', '1Z999AA10123456784', 'Visa ending in 4242', 'Dillon Vujongyia', '123 Main Street', 'Apt 4B', 'Cottage Grove', 'MN', '55016', 'Package was left in a secure location', 2),
  ('114-8524396-3407452', 'May 12, 2026', 'Delivered', 0.00, 0, 0, 0, 'May 13, 2026', '1Z999AA10123456785', 'Amazon Store Card ending in 1234', 'Dillon Vujongyia', '123 Main Street', 'Apt 4B', 'Cottage Grove', 'MN', '55016', 'Your package was left near the front door or porch.', 3),
  ('112-3456789-0123456', 'May 10, 2026', 'Delivered', 243.94, 219.94, 0, 24.00, 'May 12, 2026', '1Z999AA10123456786', 'Visa ending in 4242', 'Dillon Vujongyia', '123 Main Street', 'Apt 4B', 'Cottage Grove', 'MN', '55016', 'Package was left in a secure location', 4)
ON CONFLICT (id) DO NOTHING;

-- Seed: order items
INSERT INTO order_items (order_id, name, price, quantity, image, seller, return_deadline)
VALUES
  ('114-0878251-2683421', 'Samsonite Lumbar Support Pillow for Office Chair, Lower Back Support for Car, Back Pillow Desk Chair Cushion with Memory Foam, Improved Posture Backrest', 39.99, 1, 'https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=200', 'Samsonite Direct', null),
  ('114-9516303-7335445', 'HOOBRO End Table, Small Side Table, Nightstand with 2-Layer Storage Shelves, Sofa Table for Small Spaces, Living Room, Bedroom, Stable Frame, Easy Assembly, Black BB09BZ01', 29.75, 1, 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=200', 'HOOBRO Official', 'June 12, 2026'),
  ('114-8524396-3407452', '6 Ft Surge Protector Power Strip - 8 Widely Outlets with 4 USB Ports, 3 Side Outlet Extender with 6 Feet Extension Cord, Flat Plug, Wall Mount, Desk USB Charging Station, ETL,White', 22.99, 1, 'https://images.pexels.com/photos/4792728/pexels-photo-4792728.jpeg?auto=compress&cs=tinysrgb&w=200', 'Superdanny', 'June 12, 2026'),
  ('112-3456789-0123456', 'Apple AirPods Pro (2nd Generation) Wireless Earbuds', 189.99, 1, 'https://images.pexels.com/photos/3780681/pexels-photo-3780681.jpeg?auto=compress&cs=tinysrgb&w=200', 'Amazon.com', 'June 11, 2026'),
  ('112-3456789-0123456', 'Anker USB-C Cable (6ft, 2-Pack)', 14.99, 2, 'https://images.pexels.com/photos/4792728/pexels-photo-4792728.jpeg?auto=compress&cs=tinysrgb&w=200', 'Anker Direct', 'June 11, 2026');
