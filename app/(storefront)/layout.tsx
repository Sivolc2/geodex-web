import Link from 'next/link';
import { getCurrentTenant } from '@/lib/tenant';

export default async function StorefrontLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const tenant = await getCurrentTenant();
  const isMarketplace = tenant.siteVersion === 'marketplace';

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      {isMarketplace ? (
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <span
                className="text-lg font-bold tracking-tight"
                style={{ color: tenant.theme.primary }}
              >
                {tenant.name.toUpperCase()}
              </span>
            </Link>
            <div className="flex items-center gap-4 text-sm font-medium">
              <Link
                href="/reports"
                className="text-gray-500 hover:text-gray-900 transition-colors hidden sm:block"
              >
                Products
              </Link>
              <Link
                href="/contact"
                className="text-gray-500 hover:text-gray-900 transition-colors hidden sm:block"
              >
                Contact
              </Link>
              <Link
                href="/account"
                style={{ background: tenant.theme.primary, color: '#fff' }}
                className="px-4 py-2 rounded text-xs font-bold tracking-widest hover:opacity-90 transition-opacity"
              >
                MY ANALYTICS
              </Link>
            </div>
          </nav>
        </header>
      ) : (
        <header style={{ background: tenant.theme.primary }} className="text-white">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold tracking-tight">
              {tenant.name}
            </Link>
            <div className="flex items-center gap-6 text-sm font-medium">
              <Link href="/reports" className="opacity-90 hover:opacity-100 transition-opacity">
                {tenant.siteVersion === 'B' ? 'Reports' : 'Products'}
              </Link>
              <Link href="/how-it-works" className="opacity-90 hover:opacity-100 transition-opacity">
                How It Works
              </Link>
              {tenant.siteVersion === 'B' ? (
                <Link
                  href="/reports"
                  style={{ background: tenant.theme.accent }}
                  className="px-4 py-2 rounded-md font-semibold text-white hover:opacity-90 transition-opacity"
                >
                  Order a Report
                </Link>
              ) : (
                <Link
                  href="/contact"
                  style={{ background: tenant.theme.accent }}
                  className="px-4 py-2 rounded-md font-semibold text-white hover:opacity-90 transition-opacity"
                >
                  Request API Access
                </Link>
              )}
            </div>
          </nav>
        </header>
      )}

      {/* Page Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer
        style={{ background: isMarketplace ? tenant.theme.primary : tenant.theme.primary }}
        className="text-white/70 text-sm"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row justify-between gap-4">
          <div>
            <p className="font-semibold text-white">{tenant.name}</p>
            <p className="mt-1">{tenant.tagline}</p>
          </div>
          <div className="text-right">
            <p>© {new Date().getFullYear()} {tenant.name}</p>
            {!isMarketplace && tenant.siteVersion === 'B' && (
              <p className="mt-1">ASTM E1527-21 Compliant · Licensed EP Oversight</p>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
