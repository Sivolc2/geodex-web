import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getCurrentTenant } from '@/lib/tenant';
import { ALL_PRODUCTS, formatPrice } from '@/config/products';

interface ReportDetailPageProps {
  params: Promise<{ slug: string }>;
}

const PHASE1_ESA_DETAILS = {
  whatIsIncluded: [
    'Site reconnaissance and historical records review',
    'Federal, state, and tribal database searches (ASTM-required regulatory agency review)',
    'Aerial photograph review — historical and current',
    'Topographic and geologic map review',
    'Fire insurance maps (Sanborn Maps) review where available',
    'Interviews with current property owners and occupants',
    'Written findings and conclusions by a licensed Environmental Professional (EP)',
    'ASTM E1527-21 compliant report, accepted by commercial lenders and SBA',
  ],
  whatIsNotIncluded: [
    'Phase II sampling or laboratory analysis',
    'Soil or groundwater testing',
    'Radon, asbestos, mold, or lead-based paint screening (available as add-ons)',
  ],
  whoOrdersThis: [
    'Commercial real estate buyers and investors',
    'Lenders requiring ASTM-compliant due diligence',
    'SBA 7(a) and 504 loan applicants',
    'Title companies and closing attorneys',
    'Property developers conducting pre-acquisition due diligence',
  ],
  faq: [
    {
      q: 'How is this delivered?',
      a: 'Your completed Phase I ESA report is delivered as a PDF to your email within the estimated timeframe. You will also receive a confirmation email immediately after ordering.',
    },
    {
      q: 'Is this accepted by my lender?',
      a: 'Yes. Our Phase I ESAs comply with ASTM E1527-21, the standard accepted by virtually all commercial lenders, the SBA, Fannie Mae, Freddie Mac, and HUD.',
    },
    {
      q: 'Who signs the report?',
      a: 'All reports are reviewed and certified by a licensed Environmental Professional (EP) as required by ASTM E1527-21. The EP signature and credentials are included in the final report.',
    },
    {
      q: 'What if my property has known contamination?',
      a: 'If site reconnaissance or records review identifies a Recognized Environmental Condition (REC), it will be documented in the report. We can recommend a Phase II ESA for additional investigation.',
    },
    {
      q: 'What information do I need to provide?',
      a: 'Just the property address and optionally the Assessor Parcel Number (APN). We handle the rest — records research, site visit coordination, and report writing.',
    },
  ],
};

export default async function ReportDetailPage({ params }: ReportDetailPageProps) {
  const { slug } = await params;
  const tenant = await getCurrentTenant();

  const product = ALL_PRODUCTS.find((p) => p.slug === slug);
  if (!product || !tenant.productIds.includes(product.id)) {
    notFound();
  }

  const isPhase1ESA = product.id === 'phase1-esa';

  return (
    <div className="py-12 px-4">
      <div className="max-w-4xl mx-auto">

        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:underline">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/reports" className="hover:underline">Reports</Link>
          <span className="mx-2">/</span>
          <span style={{ color: tenant.theme.primary }} className="font-medium">{product.name}</span>
        </nav>

        {/* Hero section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">
            <div className="mb-2">
              <span
                className="text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full"
                style={{ background: tenant.theme.primary + '15', color: tenant.theme.primary }}
              >
                {product.label}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight" style={{ color: tenant.theme.primary }}>
              {product.name}
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">{product.description}</p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {product.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 text-sm rounded-full bg-gray-100 text-gray-600 font-medium">
                  {tag}
                </span>
              ))}
            </div>

            {/* Trust signals */}
            <div className="flex flex-wrap gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <span style={{ color: tenant.theme.accent }}>✓</span> ASTM E1527-21 Compliant
              </span>
              <span className="flex items-center gap-1">
                <span style={{ color: tenant.theme.accent }}>✓</span> Licensed EP Review
              </span>
              <span className="flex items-center gap-1">
                <span style={{ color: tenant.theme.accent }}>✓</span> Lender-Accepted
              </span>
            </div>
          </div>

          {/* Order panel */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 sticky top-6">
              <div className="text-center mb-4">
                <div className="text-sm text-gray-500 mb-1">Report Price</div>
                {product.priceCents != null ? (
                  <div className="text-4xl font-bold" style={{ color: tenant.theme.accent }}>
                    {formatPrice(product.priceCents)}
                  </div>
                ) : (
                  <div className="text-lg font-semibold text-gray-700">Contact for pricing</div>
                )}
                <div className="text-sm text-gray-500 mt-1">Delivery: {product.deliveryTime}</div>
              </div>

              {product.priceCents != null ? (
                <Link
                  href={`/order?productId=${product.id}`}
                  style={{ background: tenant.theme.accent }}
                  className="block w-full text-center py-4 px-6 text-white font-bold text-lg rounded-lg hover:opacity-90 transition-opacity mb-4"
                >
                  {product.ctaText}
                </Link>
              ) : (
                <Link
                  href="/contact"
                  style={{ background: tenant.theme.primary }}
                  className="block w-full text-center py-4 px-6 text-white font-bold text-lg rounded-lg hover:opacity-90 transition-opacity mb-4"
                >
                  Request Access
                </Link>
              )}

              <div className="space-y-2 text-xs text-gray-500 text-center">
                <div className="flex items-center justify-center gap-1">🔒 SSL Encrypted Checkout</div>
                <div className="flex items-center justify-center gap-1">📧 Delivered to your inbox</div>
                <div className="flex items-center justify-center gap-1">👩‍🏫 Licensed EP certified</div>
              </div>
            </div>
          </div>
        </div>

        {/* What's included */}
        {isPhase1ESA && (
          <>
            <section className="mb-10">
              <h2 className="text-2xl font-bold mb-6" style={{ color: tenant.theme.primary }}>
                What&apos;s Included
              </h2>
              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <ul className="space-y-3">
                  {PHASE1_ESA_DETAILS.whatIsIncluded.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-gray-700">
                      <span style={{ color: tenant.theme.accent }} className="mt-0.5 flex-shrink-0">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold mb-6" style={{ color: tenant.theme.primary }}>
                Who Orders This Report
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PHASE1_ESA_DETAILS.whoOrdersThis.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 bg-gray-50 rounded-lg px-4 py-3 text-gray-700 text-sm"
                  >
                    <span style={{ color: tenant.theme.primary }}>→</span>
                    {item}
                  </div>
                ))}
              </div>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold mb-6" style={{ color: tenant.theme.primary }}>
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {PHASE1_ESA_DETAILS.faq.map(({ q, a }) => (
                  <div key={q} className="bg-white border border-gray-200 rounded-xl p-5">
                    <h3 className="font-semibold text-gray-900 mb-2">{q}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{a}</p>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {/* Bottom CTA */}
        <div
          className="rounded-xl p-8 text-center text-white"
          style={{ background: tenant.theme.primary }}
        >
          <h2 className="text-2xl font-bold mb-3">Ready to order?</h2>
          <p className="opacity-85 mb-6">
            Delivered in {product.deliveryTime}. ASTM E1527-21 compliant. Licensed EP certified.
          </p>
          {product.priceCents != null ? (
            <Link
              href={`/order?productId=${product.id}`}
              style={{ background: tenant.theme.accent }}
              className="inline-block px-8 py-4 font-bold text-lg rounded-lg text-white hover:opacity-90 transition-opacity"
            >
              Order Now — {formatPrice(product.priceCents)}
            </Link>
          ) : (
            <Link
              href="/contact"
              className="inline-block px-8 py-4 font-bold text-lg rounded-lg bg-white hover:opacity-90 transition-opacity"
              style={{ color: tenant.theme.primary }}
            >
              Request Access
            </Link>
          )}
        </div>

      </div>
    </div>
  );
}
