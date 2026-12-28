import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { RibbonCanvas } from '@/components/ribbon-canvas';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { site } from '@/lib/site';
import { themeScript } from '@/lib/theme';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(`${site.url}/`),
  title: { default: 'Weaveguys, web design and development studio', template: '%s | Weaveguys' },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

const organization = { '@context': 'https://schema.org', '@type': 'Organization', name: site.name, url: `${site.url}/`, description: 'Independent web design and development studio.' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The theme script may set data-mode before React starts, hence suppressHydrationWarning.
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <div className="air" />
        <RibbonCanvas />
        <SiteHeader />
        <main id="main" tabIndex={-1} style={{ outline: 0 }}>{children}</main>
        <SiteFooter />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      </body>
    </html>
  );
}
