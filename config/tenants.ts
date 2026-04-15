import { TenantConfig } from '@/types';

export const TENANTS: Record<string, TenantConfig> = {
  'version-b': {
    id: 'version-b',
    name: 'Geodex',
    tagline: 'Geospatial Data Products — Satellite Intelligence at Scale',
    domain: 'geodex.space',
    siteVersion: 'marketplace',
    theme: {
      primary: '#0a0f1e',
      accent: '#2563eb',
      background: '#ffffff',
      foreground: '#0a0f1e',
    },
    productIds: [
      'oil-inventory',
      'mineral-detection',
      'maritime-ais',
      'iron-ore-stockpile',
      'vessel-detection',
      'forest-carbon',
      'custom-datasets',
      'digital-surface-model',
      'land-use-bundle',
      'infrastructure-resilience',
    ],
    pricingTier: 'direct-buyer',
    heroHeadline: 'Geospatial Data Products',
    heroSubheadline:
      'Satellite intelligence, AI-derived analytics, and geospatial data layers for energy, mining, maritime, agriculture, and infrastructure.',
    heroPrimaryCtaText: 'Browse Products',
    heroPrimaryCtaHref: '#products',
    heroSecondaryCtaText: 'Contact Sales',
    heroSecondaryCtaHref: '/contact',
    trustBar: [
      'Near Real-Time Data',
      'Global Coverage',
      'AI-Powered Analytics',
      'API Access Available',
    ],
    catalogTitle: 'Geospatial Data Products',
    catalogSubtitle: 'Satellite-derived intelligence and analytics.',
  },
  'version-a': {
    id: 'version-a',
    name: 'Terradex',
    tagline: 'Geospatial Compliance Intelligence. Pre-populated. Lender-Ready.',
    domain: 'terradex.io',
    siteVersion: 'A',
    theme: {
      primary: '#0d2137',
      accent: '#4299e1',
      background: '#f0f4f8',
      foreground: '#1a202c',
    },
    productIds: ['phase1-prefill', 'pzr-api', 'flood-wetlands', 'full-bundle'],
    pricingTier: 'enterprise',
    heroHeadline: 'Geospatial Compliance Intelligence.\nPre-populated. Lender-Ready.',
    heroSubheadline:
      'Terradex pre-fills 60–75% of Phase I ESA and Zoning Compliance reports using AI and LiDAR data — so your licensed professionals spend hours on review, not days on data collection.',
    heroPrimaryCtaText: 'Request API Access',
    heroPrimaryCtaHref: '/contact',
    heroSecondaryCtaText: 'View Product Catalog',
    heroSecondaryCtaHref: '/reports',
    trustBar: [
      'ASTM E1527-21 Aligned',
      'Fannie Mae',
      'HUD',
      'CMBS',
    ],
    catalogTitle: 'Data Products & API',
    catalogSubtitle: 'Pre-populated reports and structured data for compliance professionals.',
  },
};

export const DEFAULT_TENANT_ID = 'version-b';

export function getTenantByDomain(domain: string): TenantConfig {
  const tenant = Object.values(TENANTS).find((t) => t.domain === domain);
  return tenant ?? TENANTS[DEFAULT_TENANT_ID];
}

export function getTenantById(id: string): TenantConfig {
  return TENANTS[id] ?? TENANTS[DEFAULT_TENANT_ID];
}
