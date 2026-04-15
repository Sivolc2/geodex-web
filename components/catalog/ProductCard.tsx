'use client';

import Link from 'next/link';
import { Product, TenantConfig } from '@/types';
import { formatPrice } from '@/config/products';

interface ProductCardProps {
  product: Product;
  tenant: TenantConfig;
}

const CATEGORY_ICONS: Record<string, string> = {
  phase1: '🏗️',
  zoning: '📋',
  flood: '🌊',
  bundle: '📦',
};

export function ProductCard({ product, tenant }: ProductCardProps) {
  const isOrderable = tenant.siteVersion === 'B' && product.priceCents != null;
  const href = isOrderable
    ? `/order?productId=${product.id}`
    : `/reports/${product.slug}`;

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow flex flex-col overflow-hidden">
      {/* Category header */}
      <div style={{ background: tenant.theme.primary }} className="px-5 py-3 flex items-center justify-between">
        <span className="text-xs font-bold tracking-widest text-white/80 uppercase">
          {product.label}
        </span>
        <span className="text-lg">{CATEGORY_ICONS[product.category] ?? '📄'}</span>
      </div>

      {/* Card body */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-lg mb-2 leading-snug" style={{ color: tenant.theme.primary }}>
          {product.name}
        </h3>

        <p className="text-gray-600 text-sm leading-relaxed flex-1 mb-4">
          {product.description}
        </p>

        {/* Metadata row */}
        <div className="flex items-center justify-between text-sm mb-4">
          <div className="flex items-center gap-1 text-gray-500">
            <span>⏱</span>
            <span>{product.deliveryTime}</span>
          </div>
          {product.priceCents != null ? (
            <span className="font-bold text-lg" style={{ color: tenant.theme.accent }}>
              {formatPrice(product.priceCents)}
            </span>
          ) : product.format ? (
            <span className="text-xs text-gray-400">{product.format}</span>
          ) : null}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {product.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-600 font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTA */}
        <Link
          href={href}
          style={isOrderable ? { background: tenant.theme.accent } : { borderColor: tenant.theme.primary, color: tenant.theme.primary }}
          className={`block text-center py-3 px-4 rounded-lg font-semibold text-sm transition-opacity hover:opacity-85 ${
            isOrderable ? 'text-white' : 'border-2'
          }`}
        >
          {product.ctaText}
        </Link>
      </div>
    </div>
  );
}
