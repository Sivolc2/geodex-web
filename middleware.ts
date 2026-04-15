import { NextRequest, NextResponse } from 'next/server';
import { getTenantByDomain } from '@/config/tenants';

/**
 * Tenant resolution middleware.
 * Reads Host header → resolves tenantId → injects as x-tenant-id header
 * downstream (available to Server Components via headers()).
 */
export function middleware(request: NextRequest) {
  const host = request.headers.get('host') ?? '';
  const domain = host.replace(/:\d+$/, '');

  // Env override for local dev / Vercel per-project env
  const tenantId = process.env.TENANT_ID ?? getTenantByDomain(domain).id;

  const response = NextResponse.next();
  response.headers.set('x-tenant-id', tenantId);
  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
