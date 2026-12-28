import type { Metadata } from 'next';
import { site } from './site';

/** Title, description, canonical address and sharing tags for one page. `path` starts and ends with a slash. */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = site.url + path;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: site.name, type: 'website', images: [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: 'We weave ideas into digital experiences.' }] },
    twitter: { card: 'summary_large_image' },
  };
}
