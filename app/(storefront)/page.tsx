import Link from 'next/link';
import { getCurrentTenant } from '@/lib/tenant';
import { getProductsByIds } from '@/config/products';
import { ProductCard } from '@/components/catalog/ProductCard';
import { MarketplaceCard } from '@/components/catalog/MarketplaceCard';

// Category nav configuration
const MARKETPLACE_CATEGORIES = [
  { key: 'all', label: 'All', icon: '◈' },
  { key: 'agriculture', label: 'Agriculture', icon: '🌾' },
  { key: 'environmental', label: 'Environmental', icon: '🌿' },
  { key: 'infrastructure', label: 'Infrastructure', icon: '🏗' },
  { key: 'mining', label: 'Mining', icon: '⛏' },
  { key: 'maritime', label: 'Maritime', icon: '⚓' },
  { key: 'forestry', label: 'Forestry', icon: '🌲' },
  { key: 'energy', label: 'Energy', icon: '⚡' },
  { key: 'general', label: 'General', icon: '📊' },
] as const;

export default async function HomePage() {
  const tenant = await getCurrentTenant();

  if (tenant.siteVersion === 'marketplace') {
    const products = getProductsByIds(tenant.productIds);

    return (
      <div className="bg-white min-h-screen">
        {/* Category Navigation Bar */}
        <div className="border-b border-gray-200 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-1 overflow-x-auto py-3 scrollbar-hide">
              {MARKETPLACE_CATEGORIES.map((cat) => (
                <button
                  key={cat.key}
                  className="flex flex-col items-center gap-1 px-4 py-2 rounded-lg text-xs font-medium text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors whitespace-nowrap flex-shrink-0 group"
                >
                  <span className="text-lg leading-none">{cat.icon}</span>
                  <span className="text-[11px] font-semibold tracking-wide uppercase group-hover:text-gray-900">
                    {cat.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Search + Count Bar */}
        <div className="border-b border-gray-100 bg-gray-50/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-start sm:items-center gap-3 justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md w-full">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <svg
                  className="w-4 h-4 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"
                  />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search products..."
                className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-gray-400"
              />
            </div>

            {/* Product Count */}
            <p className="text-sm text-gray-500 flex-shrink-0">
              <span className="font-semibold text-gray-900">{products.length}</span>
              {' '}of{' '}
              <span className="font-semibold text-gray-900">{products.length}</span>
              {' '}Products
            </p>
          </div>
        </div>

        {/* Product Grid */}
        <div id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {products.map((product) => (
              <MarketplaceCard
                key={product.id}
                product={product}
                accentColor={tenant.theme.accent}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ── Legacy layout (Version A / B) ──────────────────────────────────────────
  const featuredProducts = getProductsByIds(tenant.productIds.slice(0, 3));

  return (
    <>
      {/* Hero */}
      <section style={{ background: tenant.theme.primary }} className="text-white py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight whitespace-pre-line mb-6">
            {tenant.heroHeadline}
          </h1>
          <p className="text-lg sm:text-xl opacity-85 max-w-2xl mx-auto mb-10">
            {tenant.heroSubheadline}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={tenant.heroPrimaryCtaHref}
              style={{ background: tenant.theme.accent }}
              className="px-8 py-4 rounded-lg font-bold text-lg text-white hover:opacity-90 transition-opacity"
            >
              {tenant.heroPrimaryCtaText}
            </Link>
            <Link
              href={tenant.heroSecondaryCtaHref}
              className="px-8 py-4 rounded-lg font-bold text-lg border-2 border-white/50 hover:border-white transition-colors"
            >
              {tenant.heroSecondaryCtaText}
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="border-b border-gray-200 py-4 bg-white">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-gray-600">
          {tenant.trustBar.map((item) => (
            <span key={item} className="flex items-center gap-2">
              <span style={{ color: tenant.theme.accent }}>✓</span>
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3" style={{ color: tenant.theme.primary }}>
              {tenant.catalogTitle}
            </h2>
            <p className="text-gray-600 text-lg">{tenant.catalogSubtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} tenant={tenant} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/reports"
              style={{ color: tenant.theme.accent }}
              className="font-semibold text-lg hover:opacity-80 transition-opacity"
            >
              View All {tenant.siteVersion === 'B' ? 'Reports' : 'Products'} →
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12" style={{ color: tenant.theme.primary }}>
            How It Works
          </h2>
          {tenant.siteVersion === 'B' ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {[
                { step: '1', title: 'Select Your Report', desc: 'Choose from Phase I ESA, Zoning, or bundle options' },
                { step: '2', title: 'Enter Property Details', desc: 'Provide address or APN — takes 2 minutes' },
                { step: '3', title: 'Receive Your Report', desc: 'Delivered to your inbox in 24–72 hours, certified by a licensed EP' },
              ].map(({ step, title, desc }) => (
                <div key={step} className="text-center">
                  <div style={{ background: tenant.theme.primary }} className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                    {step}
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{title}</h3>
                  <p className="text-gray-600">{desc}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {[
                { step: '1', title: 'Submit Property Data', desc: 'Send address or APN via API or portal' },
                { step: '2', title: 'AI + LiDAR Processing', desc: 'Our pipeline pre-populates 60–75% of the report in hours' },
                { step: '3', title: 'Review & Certify', desc: 'Your licensed EP reviews pre-filled data and certifies' },
              ].map(({ step, title, desc }) => (
                <div key={step} className="text-center">
                  <div style={{ background: tenant.theme.primary }} className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                    {step}
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{title}</h3>
                  <p className="text-gray-600">{desc}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{ background: tenant.theme.accent }} className="py-16 px-4 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to get started?</h2>
        <p className="text-lg opacity-90 mb-8">
          {tenant.siteVersion === 'B'
            ? 'Order your report online in minutes. Results delivered in 24–72 hours.'
            : 'Request API access and integrate compliance data into your workflow.'}
        </p>
        <Link
          href={tenant.heroPrimaryCtaHref}
          className="inline-block px-8 py-4 bg-white font-bold text-lg rounded-lg hover:opacity-90 transition-opacity"
          style={{ color: tenant.theme.primary }}
        >
          {tenant.heroPrimaryCtaText}
        </Link>
      </section>
    </>
  );
}
