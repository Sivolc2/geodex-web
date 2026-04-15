'use client';

import Link from 'next/link';
import { Product } from '@/types';
import { formatPrice } from '@/config/products';

interface MarketplaceCardProps {
  product: Product;
  accentColor: string;
}

const DEFAULT_GRADIENT = 'linear-gradient(135deg, #1e3a5f 0%, #2d6a4f 100%)';

const DELIVERY_BADGE_COLORS: Record<string, string> = {
  'Near real time': '#16a34a',
  '24 hours': '#2563eb',
  '72 hours': '#7c3aed',
  '7 days': '#d97706',
  'By agreement': '#6b7280',
};

function DeliveryBadge({ time }: { time: string }) {
  const color = DELIVERY_BADGE_COLORS[time] ?? '#6b7280';
  return (
    <span
      className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full text-white"
      style={{ background: color }}
    >
      <svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor">
        <circle cx="4" cy="4" r="3" />
      </svg>
      {time}
    </span>
  );
}

export function MarketplaceCard({ product, accentColor }: MarketplaceCardProps) {
  const href = `/reports/${product.slug}`;
  const gradient = product.thumbnailGradient ?? DEFAULT_GRADIENT;
  const displayPrice = product.fromPriceCents ?? product.priceCents;

  return (
    <Link href={href} className="group block bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-200">
      {/* Thumbnail */}
      <div
        className="h-36 relative overflow-hidden"
        style={{ background: gradient }}
      >
        {/* Category label overlay */}
        <div className="absolute top-3 left-3">
          <span className="text-xs font-bold tracking-widest text-white/80 uppercase bg-black/20 px-2 py-1 rounded">
            {product.label}
          </span>
        </div>
        {/* Subtle grid pattern overlay for depth */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 20px, rgba(255,255,255,0.3) 20px, rgba(255,255,255,0.3) 21px), repeating-linear-gradient(90deg, transparent, transparent 20px, rgba(255,255,255,0.3) 20px, rgba(255,255,255,0.3) 21px)',
          }}
        />
      </div>

      {/* Card body */}
      <div className="p-4">
        <h3 className="font-semibold text-sm leading-snug text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
          {product.name}
        </h3>

        <div className="flex items-center justify-between">
          <DeliveryBadge time={product.deliveryTime} />
          {displayPrice != null && (
            <span className="text-sm font-bold text-gray-900">
              From {formatPrice(displayPrice)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
