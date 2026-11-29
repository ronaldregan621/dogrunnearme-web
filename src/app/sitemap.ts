import { MetadataRoute } from 'next';
import { dogParks } from '@/data/dogParks';
import { allRuns, towns } from '@/lib/westchester';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.dogrunnearme.com';

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/parks`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/dog-rules`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/questions`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/trails`, changeFrequency: 'weekly', priority: 0.6 },
    { url: `${baseUrl}/swimming`, changeFrequency: 'weekly', priority: 0.6 },
    { url: `${baseUrl}/advertise`, changeFrequency: 'monthly', priority: 0.4 },
  ];

  const parkRoutes: MetadataRoute.Sitemap = dogParks.map((p) => ({
    url: `${baseUrl}/park/${p.slug}`,
    changeFrequency: 'weekly',
    priority: 0.8,
    lastModified: new Date().toISOString(),
  }));

  const westchesterRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/westchester`, changeFrequency: 'weekly', priority: 0.9 },
    ...towns.map((t) => ({ url: `${baseUrl}/westchester/${t.slug}`, changeFrequency: 'weekly' as const, priority: 0.7 })),
    ...allRuns.map((r) => ({ url: `${baseUrl}${r.path}`, changeFrequency: 'weekly' as const, priority: 0.8, lastModified: r.verified_date })),
  ];

  return [...staticRoutes, ...parkRoutes, ...westchesterRoutes];
} 