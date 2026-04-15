-- Terradex multi-tenant database schema
-- Run this against your Supabase PostgreSQL instance

-- ============================================================
-- Tenants
-- ============================================================
CREATE TABLE IF NOT EXISTS tenants (
  id TEXT PRIMARY KEY,           -- e.g. 'version-b', 'version-a'
  name TEXT NOT NULL,
  domain TEXT UNIQUE NOT NULL,
  config_json JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- Products
-- ============================================================
CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,           -- e.g. 'phase1-esa'
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  delivery_days INTEGER,
  delivery_label TEXT,           -- e.g. '48 hours', '2–4 hours'
  format TEXT,                   -- e.g. 'Structured JSON + DOCX'
  base_price_cents INTEGER,      -- NULL for API/enterprise tier
  category TEXT NOT NULL,        -- 'phase1' | 'zoning' | 'flood' | 'bundle'
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- Tenant ↔ Product mapping (per-tenant pricing + visibility)
-- ============================================================
CREATE TABLE IF NOT EXISTS tenant_products (
  tenant_id TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  price_cents INTEGER,           -- overrides base_price_cents if set
  visible BOOLEAN NOT NULL DEFAULT TRUE,
  display_order INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (tenant_id, product_id)
);

-- ============================================================
-- Orders
-- ============================================================
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  product_id TEXT NOT NULL REFERENCES products(id),
  address TEXT NOT NULL,
  apn TEXT,                      -- Assessor Parcel Number
  email TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
    -- 'pending' | 'paid' | 'processing' | 'delivered' | 'failed'
  stripe_payment_id TEXT,
  stripe_session_id TEXT,
  report_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS orders_email_idx ON orders(email);
CREATE INDEX IF NOT EXISTS orders_tenant_id_idx ON orders(tenant_id);
CREATE INDEX IF NOT EXISTS orders_status_idx ON orders(status);

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS orders_updated_at ON orders;
CREATE TRIGGER orders_updated_at
  BEFORE UPDATE ON orders
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================================
-- Seed data — Version B tenant
-- ============================================================
INSERT INTO tenants (id, name, domain) VALUES
  ('version-b', 'Terradex Compliance', 'terradexcompliance.com'),
  ('version-a', 'Terradex', 'terradex.io')
ON CONFLICT (id) DO NOTHING;

INSERT INTO products (id, slug, name, description, delivery_label, base_price_cents, category) VALUES
  ('phase1-esa',     'phase-i-esa',            'Phase I Environmental Site Assessment',        'Full Phase I ESA meeting ASTM E1527-21. Reviewed by licensed EP.', '48 hours',     120000, 'phase1'),
  ('phase1-rush',    'phase-i-esa-rush',       'Phase I ESA — Expedited Delivery',             'Same ASTM E1527-21 compliant Phase I ESA, delivered in 24 hours.', '24 hours',    190000, 'phase1'),
  ('zoning-report',  'zoning-compliance',      'Zoning Compliance Report (PZR)',               'Zoning designation, permitted use, non-conforming flags, overlays.', '24 hours',    59900,  'zoning'),
  ('combined-bundle','combined-phase-i-zoning','Combined Phase I ESA + Zoning Report',         'Full Phase I ESA plus Zoning Compliance in one order.', '48–72 hours',              159900, 'bundle'),
  ('phase1-prefill', 'phase-i-prefill',        'Phase I ESA Pre-Fill',                         'AI-generated site history, regulatory pull, LiDAR recon, draft findings.', '2–4 hours', NULL, 'phase1'),
  ('pzr-api',        'pzr-zoning',             'Property Zoning Report (PZR)',                 'Pre-populated zoning data formatted for lender submission.', '1–2 hours',            NULL, 'zoning'),
  ('flood-wetlands', 'flood-wetlands',         'Flood Zone & Wetlands Pre-Screen',             'FEMA flood zone, NWI wetland mapping, 100-year floodplain overlay.', '30 minutes',  NULL, 'flood'),
  ('full-bundle',    'full-compliance-bundle', 'Full Compliance Bundle',                        'Phase I ESA + PZR + Flood screen in a single API call.', '4–6 hours',              NULL, 'bundle')
ON CONFLICT (id) DO NOTHING;

INSERT INTO tenant_products (tenant_id, product_id, display_order) VALUES
  ('version-b', 'phase1-esa',      1),
  ('version-b', 'phase1-rush',     2),
  ('version-b', 'zoning-report',   3),
  ('version-b', 'combined-bundle', 4),
  ('version-a', 'phase1-prefill',  1),
  ('version-a', 'pzr-api',         2),
  ('version-a', 'flood-wetlands',  3),
  ('version-a', 'full-bundle',     4)
ON CONFLICT (tenant_id, product_id) DO NOTHING;
