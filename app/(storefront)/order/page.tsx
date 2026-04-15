import { redirect, notFound } from 'next/navigation';
import { getCurrentTenant } from '@/lib/tenant';
import { getProductById } from '@/config/products';
import { OrderForm } from '@/components/order/OrderForm';

interface OrderPageProps {
  searchParams: Promise<{ productId?: string }>;
}

export default async function OrderPage({ searchParams }: OrderPageProps) {
  const { productId } = await searchParams;

  if (!productId) {
    redirect('/reports');
  }

  const tenant = await getCurrentTenant();
  const product = getProductById(productId);

  if (!product || !tenant.productIds.includes(productId)) {
    notFound();
  }

  // Version A doesn't have a direct order flow
  if (tenant.siteVersion === 'A') {
    redirect('/contact');
  }

  return (
    <div className="py-16 px-4">
      <div className="max-w-xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2" style={{ color: tenant.theme.primary }}>
            Order Report
          </h1>
          <p className="text-gray-600">
            Fill in the property details below and proceed to secure checkout.
          </p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <OrderForm product={product} tenant={tenant} />
        </div>

        <div className="mt-6 flex flex-wrap gap-4 justify-center text-sm text-gray-500">
          <span className="flex items-center gap-1"><span>🔒</span> SSL Encrypted</span>
          <span className="flex items-center gap-1"><span>✓</span> ASTM E1527-21</span>
          <span className="flex items-center gap-1"><span>👩‍🏫</span> Licensed EP Review</span>
          <span className="flex items-center gap-1"><span>📧</span> Email Delivery</span>
        </div>
      </div>
    </div>
  );
}
