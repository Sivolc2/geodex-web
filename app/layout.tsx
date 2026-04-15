import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { getCurrentTenant, tenantThemeToCssVars } from "@/lib/tenant";

// Force dynamic rendering — layout reads request headers for tenant resolution
export const dynamic = 'force-dynamic';

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const tenant = await getCurrentTenant();
  return {
    title: tenant.name,
    description: tenant.tagline,
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const tenant = await getCurrentTenant();
  tenantThemeToCssVars(tenant); // compute for side-effect reference

  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
      style={{ ["--color-primary" as string]: tenant.theme.primary, ["--color-accent" as string]: tenant.theme.accent }}
    >
      <body className="min-h-full flex flex-col" style={{ background: tenant.theme.background, color: tenant.theme.foreground }}>
        {children}
      </body>
    </html>
  );
}
