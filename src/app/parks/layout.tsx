import type { Metadata } from 'next';
import { dogParks } from '@/data/dogParks';
import { itemListJsonLd, pageMeta } from '@/lib/seo';
import { NYC_STATIC } from '@/lib/nycSeo';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';

// The page itself is a client component, so its metadata, breadcrumbs and ItemList JSON-LD live here (server rendered).
export const metadata: Metadata = pageMeta({ ...NYC_STATIC['/parks'], path: '/parks' });

export default function ParksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-gray-50">
      <JsonLd data={itemListJsonLd('NYC dog parks', dogParks.map((p) => ({ name: p.name, path: `/park/${p.slug}` })))} />
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <Breadcrumbs path="/parks" items={[{ name: 'Home', href: '/' }, { name: 'NYC Dog Parks' }]} />
      </div>
      {children}
    </div>
  );
}
