'use client';

import { useState } from 'react';
import { Product, TenantConfig } from '@/types';
import { formatPrice } from '@/config/products';

interface OrderFormProps {
  product: Product;
  tenant: TenantConfig;
}

export function OrderForm({ product, tenant }: OrderFormProps) {
  const [address, setAddress] = useState('');
  const [apn, setApn] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tenantId: tenant.id,
          productId: product.id,
          address,
          apn: apn || undefined,
          email,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error ?? 'Failed to create order');
      }

      // Redirect to Stripe Checkout
      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Product summary */}
      <div
        style={{ borderLeftColor: tenant.theme.accent, borderLeftWidth: '4px' }}
        className="bg-gray-50 rounded-lg p-5 border border-gray-200"
      >
        <div className="flex justify-between items-start">
          <div>
            <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-1">
              {product.label}
            </p>
            <h3 className="font-bold text-lg" style={{ color: tenant.theme.primary }}>
              {product.name}
            </h3>
            <p className="text-gray-500 text-sm mt-1">Delivery: {product.deliveryTime}</p>
          </div>
          {product.priceCents != null && (
            <span className="text-2xl font-bold" style={{ color: tenant.theme.accent }}>
              {formatPrice(product.priceCents)}
            </span>
          )}
        </div>
      </div>

      {/* Property address */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Property Address <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          required
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="123 Main St, City, State ZIP"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 text-gray-900"
          style={{ ['--tw-ring-color' as string]: tenant.theme.accent } as React.CSSProperties}
        />
        <p className="mt-1 text-xs text-gray-400">Street address, city, state, and ZIP code</p>
      </div>

      {/* APN (optional) */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Assessor Parcel Number (APN) <span className="text-gray-400 font-normal">— optional</span>
        </label>
        <input
          type="text"
          value={apn}
          onChange={(e) => setApn(e.target.value)}
          placeholder="e.g. 123-456-789"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none text-gray-900"
        />
        <p className="mt-1 text-xs text-gray-400">Helps us verify the correct parcel — speeds up delivery</p>
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Email Address <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none text-gray-900"
        />
        <p className="mt-1 text-xs text-gray-400">Your completed report will be delivered here</p>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-red-700 text-sm">
          {error}
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        style={{ background: tenant.theme.accent }}
        className="w-full py-4 px-6 text-white font-bold text-lg rounded-lg hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? 'Redirecting to checkout…' : `Continue to Payment — ${product.priceCents != null ? formatPrice(product.priceCents) : 'Contact us'}`}
      </button>

      <p className="text-center text-xs text-gray-400">
        Secured by Stripe · Your report will be emailed within {product.deliveryTime}
      </p>
    </form>
  );
}
