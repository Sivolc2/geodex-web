import { getCurrentTenant } from '@/lib/tenant';
import { getProductsByIds } from '@/config/products';
import { ProductCard } from '@/components/catalog/ProductCard';

export default async function ReportsPage() {
  const tenant = await getCurrentTenant();
  const products = getProductsByIds(tenant.productIds);

  return (
    <div className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4" style={{ color: tenant.theme.primary }}>
            {tenant.catalogTitle}
          </h1>
          <p className="text-gray-600 text-xl max-w-2xl mx-auto">
            {tenant.catalogSubtitle}
          </p>
        </div>

        {/* Trust bar */}
        {tenant.siteVersion === 'B' && (
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500 mb-12">
            {tenant.trustBar.map((item) => (
              <span key={item} className="flex items-center gap-2">
                <span style={{ color: tenant.theme.accent }}>✓</span>
                {item}
              </span>
            ))}
          </div>
        )}

        {/* Product grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} tenant={tenant} />
          ))}
        </div>

        {/* Bottom note */}
        {tenant.siteVersion === 'B' && (
          <div className="text-center mt-12 text-gray-500 text-sm">
            <p>All reports reviewed by licensed Environmental Professionals.</p>
            <p className="mt-1">Questions? <a href="mailto:support@terradexcompliance.com" style={{ color: tenant.theme.accent }} className="font-medium hover:opacity-80">Contact us</a></p>
          </div>
        )}
      </div>
    </div>
  );
}
