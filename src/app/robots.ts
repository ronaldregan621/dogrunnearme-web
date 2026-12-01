import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

// Every public page may be crawled, including by AI search crawlers. The site has no private routes.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
