# Geodex — Website (Version B MVP)

Direct-buyer storefront for Phase I ESA and Zoning Reports at **geodex.space**. Built with Next.js 14 (App Router), Tailwind CSS, and a multi-tenant config system.

## Local Setup

```bash
cd web/geodex
npm install
npm run dev
```

Open **http://localhost:3000** in your browser.

The site defaults to **Version B** (Geodex, direct buyer at geodex.space). With Stripe test keys set in `.env.local`, the order flow uses real Stripe Checkout (test mode). Without keys, it uses a mock checkout that redirects to the success page.

## Pages

| Route | Description |
|---|---|
| `/` | Home page — hero, trust bar, product cards, How It Works |
| `/reports` | Full product catalog (4 report cards) |
| `/reports/phase-i-esa` | Phase I ESA detail page (full description, FAQ, order CTA) |
| `/reports/phase-i-esa-rush` | Phase I ESA Rush detail page |
| `/reports/zoning-compliance` | Zoning Report detail page |
| `/reports/combined-phase-i-zoning` | Combined Bundle detail page |
| `/order?productId=<id>` | Order form — address, APN, email |
| `/order-success` | Post-checkout confirmation page |

## Switching to Version A (Data Platform)

Edit `.env.local` and set `TENANT_ID=version-a`, then restart the dev server. The site will render the Terradex data platform site with API-focused copy and enterprise product cards.

## Enabling Real Stripe Checkout

The `.env.local` already includes Stripe test keys. The `/api/orders` route automatically uses real Stripe Checkout when `STRIPE_SECRET_KEY` is set (Supabase not required — orders stored in-memory for local dev).

To also persist orders to Supabase:

```
SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_SERVICE_KEY=eyJ...
```

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS v4
- **Fonts**: Geist Sans / Geist Mono (via `next/font`)
- **Payments**: Stripe (test mode / mocked for local)
- **DB**: Supabase (mocked for local with in-memory store)
- **Email**: Resend (optional)
- **Multi-tenant**: Host-header routing + `TENANT_ID` env override

## Brand

- **Name**: Geodex
- **Domain**: geodex.space
- **Colors**: Navy `#1a365d` (primary), Forest Green `#38a169` (accent)
- **Tagline**: Phase I ESAs & Zoning Reports. Delivered in 24–72 Hours.
