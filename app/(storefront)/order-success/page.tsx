import Link from 'next/link';
import { getCurrentTenant } from '@/lib/tenant';

interface OrderSuccessPageProps {
  searchParams: Promise<{ orderId?: string }>;
}

export default async function OrderSuccessPage({ searchParams }: OrderSuccessPageProps) {
  const { orderId } = await searchParams;
  const tenant = await getCurrentTenant();

  return (
    <div className="py-24 px-4">
      <div className="max-w-lg mx-auto text-center">
        <div
          style={{ background: tenant.theme.accent }}
          className="w-20 h-20 rounded-full flex items-center justify-center text-white text-4xl mx-auto mb-8"
        >
          ✓
        </div>

        <h1 className="text-3xl font-bold mb-4" style={{ color: tenant.theme.primary }}>
          Order Confirmed!
        </h1>

        <p className="text-gray-600 text-lg mb-6">
          Thank you for your order. You&apos;ll receive a confirmation email shortly, and your report
          will be delivered to your inbox within the estimated timeframe.
        </p>

        {orderId && (
          <div className="bg-gray-50 rounded-lg p-4 mb-8 text-sm text-gray-500">
            Order reference: <span className="font-mono font-semibold">{orderId}</span>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/reports"
            style={{ background: tenant.theme.primary }}
            className="px-6 py-3 rounded-lg font-semibold text-white hover:opacity-90 transition-opacity"
          >
            Order Another Report
          </Link>
          <Link
            href="/"
            className="px-6 py-3 rounded-lg font-semibold border-2 border-gray-300 text-gray-700 hover:border-gray-400 transition-colors"
          >
            Back to Home
          </Link>
        </div>

        <p className="mt-8 text-sm text-gray-400">
          Questions? Email us at{' '}
          <a href="mailto:support@terradexcompliance.com" style={{ color: tenant.theme.accent }} className="hover:opacity-80">
            support@terradexcompliance.com
          </a>
        </p>
      </div>
    </div>
  );
}
