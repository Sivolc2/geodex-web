import { getTenantByDomain, getTenantById, DEFAULT_TENANT_ID, TENANTS } from '@/config/tenants';
import { TenantConfig } from '@/types';

/**
 * Resolves the current tenant from the request Host header.
 * Falls back to TENANT_ID env var, then the default tenant.
 * Call this in Server Components and Route Handlers.
 */
export async function getCurrentTenant(): Promise<TenantConfig> {
  // Env override (for Vercel per-project env or local dev)
  const envTenantId = process.env.TENANT_ID;
  if (envTenantId) {
    return getTenantById(envTenantId);
  }

  // Resolve from Host header (not available during static prerender — fall back gracefully)
  try {
    const { headers } = await import('next/headers');
    const headersList = await headers();
    const host = headersList.get('host') ?? '';
    const domain = host.replace(/:\d+$/, ''); // strip port
    return getTenantByDomain(domain);
  } catch {
    // During static prerender (e.g. _global-error), headers() is unavailable
    return TENANTS[DEFAULT_TENANT_ID];
  }
}

/**
 * Returns CSS custom properties string for a tenant theme.
 * Injected into <html> style tag.
 */
export function tenantThemeToCssVars(tenant: TenantConfig): string {
  const { theme } = tenant;
  return [
    `--color-primary: ${theme.primary};`,
    `--color-accent: ${theme.accent};`,
    `--color-background: ${theme.background};`,
    `--color-foreground: ${theme.foreground};`,
  ].join(' ');
}
