import type { MetadataRoute } from 'next';
import { projects } from '@/lib/projects';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['/', '/services/', '/work/', ...projects.map((p) => `/work/${p.slug}/`), '/contact/', '/privacy/', '/terms/', '/cookies/', '/accessibility/'];
  return pages.map((path) => ({ url: site.url + path }));
}
