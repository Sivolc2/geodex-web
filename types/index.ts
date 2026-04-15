export interface TenantTheme {
  primary: string;
  accent: string;
  background: string;
  foreground: string;
}

export interface TenantConfig {
  id: string;
  name: string;
  tagline: string;
  domain: string;
  theme: TenantTheme;
  productIds: string[];
  pricingTier: 'direct-buyer' | 'enterprise';
  heroHeadline: string;
  heroSubheadline: string;
  heroPrimaryCtaText: string;
  heroPrimaryCtaHref: string;
  heroSecondaryCtaText: string;
  heroSecondaryCtaHref: string;
  trustBar: string[];
  catalogTitle: string;
  catalogSubtitle: string;
  siteVersion: 'A' | 'B' | 'marketplace';
}

export type ProductCategory =
  | 'phase1'
  | 'zoning'
  | 'flood'
  | 'bundle'
  | 'agriculture'
  | 'environmental'
  | 'infrastructure'
  | 'mining'
  | 'maritime'
  | 'forestry'
  | 'energy'
  | 'real-estate'
  | 'general';

export interface Product {
  id: string;
  slug: string;
  label: string;
  name: string;
  description: string;
  deliveryTime: string;
  format?: string;
  tags: string[];
  priceCents?: number; // null for Version A (API pricing)
  fromPriceCents?: number; // marketplace "From $X" pricing
  ctaText: string;
  category: ProductCategory;
  thumbnailGradient?: string; // CSS gradient for placeholder thumbnail
}

export interface Order {
  id: string;
  tenantId: string;
  productId: string;
  address: string;
  apn?: string;
  email: string;
  status: 'pending' | 'paid' | 'processing' | 'delivered' | 'failed';
  stripePaymentId?: string;
  stripeSessionId?: string;
  reportUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateOrderInput {
  tenantId: string;
  productId: string;
  address: string;
  apn?: string;
  email: string;
}
