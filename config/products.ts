import { Product } from '@/types';

// Version B products (direct buyer — with prices)
export const VERSION_B_PRODUCTS: Product[] = [
  {
    id: 'phase1-esa',
    slug: 'phase-i-esa',
    label: 'PHASE I ESA',
    name: 'Phase I Environmental Site Assessment',
    description:
      'Full Phase I ESA meeting ASTM E1527-21 standards. Reviewed and certified by a licensed Environmental Professional. Accepted by commercial lenders, SBA, and federal agencies.',
    deliveryTime: '48 hours',
    tags: ['ASTM E1527-21', 'Lender-Approved', 'Licensed EP'],
    priceCents: 120000, // $1,200
    ctaText: 'Order Now →',
    category: 'phase1',
  },
  {
    id: 'phase1-rush',
    slug: 'phase-i-esa-rush',
    label: 'PHASE I ESA · RUSH',
    name: 'Phase I ESA — Expedited Delivery',
    description:
      'Same ASTM E1527-21 compliant Phase I ESA, delivered in 24 hours. Ideal for time-sensitive closings. Licensed EP certified.',
    deliveryTime: '24 hours',
    tags: ['ASTM E1527-21', 'Rush Delivery', 'Licensed EP'],
    priceCents: 190000, // $1,900
    ctaText: 'Order Rush →',
    category: 'phase1',
  },
  {
    id: 'zoning-report',
    slug: 'zoning-compliance',
    label: 'ZONING',
    name: 'Zoning Compliance Report (PZR)',
    description:
      'Zoning designation, permitted use analysis, non-conforming use flags, and municipal overlay data. Formatted for lender and title company submission.',
    deliveryTime: '24 hours',
    tags: ['Fannie Mae', 'HUD', 'CMBS Compatible'],
    priceCents: 59900, // $599
    ctaText: 'Order Now →',
    category: 'zoning',
  },
  {
    id: 'combined-bundle',
    slug: 'combined-phase-i-zoning',
    label: 'BUNDLE',
    name: 'Combined Phase I ESA + Zoning Report',
    description:
      'Full Phase I ESA plus Zoning Compliance Report in one order. Best value for transactions requiring both. Single point of contact, coordinated delivery.',
    deliveryTime: '48–72 hours',
    tags: ['Best Value', 'ASTM E1527-21', 'Licensed EP'],
    priceCents: 159900, // $1,599
    ctaText: 'Order Bundle →',
    category: 'bundle',
  },
];

// Version A products (enterprise / API — no direct price)
export const VERSION_A_PRODUCTS: Product[] = [
  {
    id: 'phase1-prefill',
    slug: 'phase-i-prefill',
    label: 'PHASE I ESA',
    name: 'Phase I Environmental Site Assessment Pre-Fill',
    description:
      'AI-generated site history, regulatory database pull, aerial/LiDAR reconnaissance, and draft findings — ready for your EP to review and certify.',
    deliveryTime: '2–4 hours',
    format: 'Structured JSON + DOCX',
    tags: ['ASTM E1527-21', 'LiDAR-enhanced', 'API Available'],
    ctaText: 'View Specs →',
    category: 'phase1',
  },
  {
    id: 'pzr-api',
    slug: 'pzr-zoning',
    label: 'ZONING',
    name: 'Property Zoning Report (PZR)',
    description:
      'Pre-populated zoning designation, permitted use analysis, non-conforming use flags, and municipal overlay data — formatted for lender submission.',
    deliveryTime: '1–2 hours',
    format: 'Structured JSON + PDF',
    tags: ['Fannie Mae', 'HUD', 'CMBS Compatible'],
    ctaText: 'View Specs →',
    category: 'zoning',
  },
  {
    id: 'flood-wetlands',
    slug: 'flood-wetlands',
    label: 'FLOOD / WETLANDS',
    name: 'Flood Zone & Wetlands Pre-Screen',
    description:
      'FEMA flood zone determination, NWI wetland mapping, 100-year floodplain overlay — pre-filled as a Phase I or standalone screening addendum.',
    deliveryTime: '30 minutes',
    format: 'Structured JSON + PDF',
    tags: ['FEMA NFIP', 'NWI Data', 'Phase I Add-on'],
    ctaText: 'View Specs →',
    category: 'flood',
  },
  {
    id: 'full-bundle',
    slug: 'full-compliance-bundle',
    label: 'BUNDLE',
    name: 'Full Compliance Bundle',
    description:
      'Phase I ESA pre-fill + PZR + Flood/Wetlands screen in a single API call. Designed for lenders and title companies processing multiple properties per transaction cycle.',
    deliveryTime: '4–6 hours',
    format: 'Structured JSON + DOCX/PDF',
    tags: ['Best Value', 'API First', 'Enterprise'],
    ctaText: 'Request Pricing →',
    category: 'bundle',
  },
];

// Marketplace products (geodex.space data marketplace)
export const MARKETPLACE_PRODUCTS: Product[] = [
  {
    id: 'oil-inventory',
    slug: 'oil-inventory-reports',
    label: 'ENERGY',
    name: 'Rapid Signal Global Oil Inventory Reports',
    description:
      'Real-time satellite-derived global oil storage estimates. Track inventory changes across tank farms and refineries worldwide with near-daily updates.',
    deliveryTime: 'Near real time',
    tags: ['Satellite', 'Energy', 'Global'],
    fromPriceCents: 29900,
    ctaText: 'View Details →',
    category: 'energy',
    thumbnailGradient: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
  },
  {
    id: 'mineral-detection',
    slug: 'general-mineral-detection',
    label: 'MINING',
    name: 'General Mineral Detection',
    description:
      'Hyperspectral and multispectral analysis for mineral identification. Detect and classify surface mineral signatures from aerial and satellite imagery.',
    deliveryTime: '72 hours',
    tags: ['Hyperspectral', 'Mining', 'Classification'],
    fromPriceCents: 19900,
    ctaText: 'View Details →',
    category: 'mining',
    thumbnailGradient: 'linear-gradient(135deg, #3d2c2c 0%, #6b4226 50%, #8b6914 100%)',
  },
  {
    id: 'maritime-ais',
    slug: 'maritime-ais',
    label: 'MARITIME',
    name: 'Maritime AIS (Automatic Identification System)',
    description:
      'Global vessel tracking and maritime traffic analytics. AIS signal aggregation with historical voyage reconstruction and port activity monitoring.',
    deliveryTime: 'Near real time',
    tags: ['AIS', 'Maritime', 'Global'],
    fromPriceCents: 14900,
    ctaText: 'View Details →',
    category: 'maritime',
    thumbnailGradient: 'linear-gradient(135deg, #0c3547 0%, #1565a7 50%, #00b4d8 100%)',
  },
  {
    id: 'iron-ore-stockpile',
    slug: 'iron-ore-stockpile',
    label: 'MINING',
    name: 'Iron Ore Stockpile Measurements',
    description:
      'Automated volumetric measurement of iron ore stockpiles at major ports and processing facilities using high-resolution satellite imagery and 3D modeling.',
    deliveryTime: '7 days',
    tags: ['Volumetric', 'Mining', 'Satellite'],
    fromPriceCents: 24900,
    ctaText: 'View Details →',
    category: 'mining',
    thumbnailGradient: 'linear-gradient(135deg, #4a1942 0%, #c77dff 30%, #e63946 100%)',
  },
  {
    id: 'vessel-detection',
    slug: 'vessel-detection-classification',
    label: 'MARITIME',
    name: 'Vessel Detection & Classification',
    description:
      'AI-powered detection and classification of vessels from optical and SAR satellite imagery. Identify ship types, sizes, and activities including dark vessel detection.',
    deliveryTime: '24 hours',
    tags: ['SAR', 'AI', 'Dark Vessels'],
    fromPriceCents: 17900,
    ctaText: 'View Details →',
    category: 'maritime',
    thumbnailGradient: 'linear-gradient(135deg, #023e8a 0%, #0077b6 50%, #90e0ef 100%)',
  },
  {
    id: 'forest-carbon',
    slug: 'forest-carbon-measurements',
    label: 'FORESTRY',
    name: 'Forest Carbon Measurements',
    description:
      'LiDAR-derived forest carbon stock estimates for compliance and voluntary carbon markets. Canopy height models, biomass estimation, and change detection.',
    deliveryTime: '7 days',
    tags: ['LiDAR', 'Carbon', 'VCS Compatible'],
    fromPriceCents: 29900,
    ctaText: 'View Details →',
    category: 'forestry',
    thumbnailGradient: 'linear-gradient(135deg, #1b4332 0%, #2d6a4f 50%, #74c69d 100%)',
  },
  {
    id: 'custom-datasets',
    slug: 'custom-annotated-datasets',
    label: 'GENERAL',
    name: 'Custom Annotated Datasets',
    description:
      'Bespoke geospatial dataset creation with expert human annotation. Training data for ML models, custom feature extraction, and labeled imagery at scale.',
    deliveryTime: 'By agreement',
    tags: ['Custom', 'ML Training', 'Annotation'],
    fromPriceCents: 49900,
    ctaText: 'Get a Quote →',
    category: 'general',
    thumbnailGradient: 'linear-gradient(135deg, #2d2d2d 0%, #4a4a6a 50%, #7c3aed 100%)',
  },
  {
    id: 'digital-surface-model',
    slug: 'digital-surface-model',
    label: 'INFRASTRUCTURE',
    name: 'Digital Surface Model (DSM)',
    description:
      'High-resolution DSM data derived from stereo satellite imagery or aerial LiDAR. Ideal for urban planning, flood modeling, and terrain analysis.',
    deliveryTime: '72 hours',
    tags: ['LiDAR', 'Elevation', 'Urban Planning'],
    fromPriceCents: 9900,
    ctaText: 'View Details →',
    category: 'infrastructure',
    thumbnailGradient: 'linear-gradient(135deg, #2c3e50 0%, #34495e 50%, #5d6d7e 100%)',
  },
  {
    id: 'land-use-bundle',
    slug: 'land-use-map-bundle',
    label: 'AGRICULTURE',
    name: 'Land Use Map Bundle',
    description:
      'Comprehensive land use and land cover classification at multiple resolutions. Crop type mapping, urban extent, and agricultural parcel boundaries.',
    deliveryTime: '72 hours',
    tags: ['LULC', 'Agriculture', 'Crop Mapping'],
    fromPriceCents: 14900,
    ctaText: 'View Details →',
    category: 'agriculture',
    thumbnailGradient: 'linear-gradient(135deg, #1a5276 0%, #196f3d 50%, #b7950b 100%)',
  },
  {
    id: 'infrastructure-resilience',
    slug: 'infrastructure-resilience-mapping',
    label: 'INFRASTRUCTURE',
    name: 'Infrastructure Resilience Mapping',
    description:
      'Change detection and damage assessment for critical infrastructure. Monitor roads, bridges, pipelines, and utilities with pre/post event comparison.',
    deliveryTime: '24 hours',
    tags: ['Change Detection', 'SAR', 'Risk'],
    fromPriceCents: 19900,
    ctaText: 'View Details →',
    category: 'infrastructure',
    thumbnailGradient: 'linear-gradient(135deg, #1c1c1c 0%, #3a3a5c 50%, #e74c3c 100%)',
  },
];

export const ALL_PRODUCTS: Product[] = [...VERSION_B_PRODUCTS, ...VERSION_A_PRODUCTS, ...MARKETPLACE_PRODUCTS];

export function getProductById(id: string): Product | undefined {
  return ALL_PRODUCTS.find((p) => p.id === id);
}

export function getProductsByIds(ids: string[]): Product[] {
  return ids.map((id) => ALL_PRODUCTS.find((p) => p.id === id)).filter(Boolean) as Product[];
}

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(cents / 100);
}
