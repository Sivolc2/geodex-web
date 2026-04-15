import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Multi-domain: each Vercel project sets TENANT_ID env var
  // to point to the correct storefront config.
  // Custom domains are configured in Vercel project settings.

  // Allow images from trusted sources (property images, logos)
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '*.supabase.co' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },

};

export default nextConfig;
