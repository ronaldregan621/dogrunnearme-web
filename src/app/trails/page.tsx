import { dogFriendlyTrails } from '@/data/dogFriendlyTrails';
import type { Metadata } from 'next';
import TrailCard from '@/components/TrailCard';
import { itemListJsonLd, pageMeta } from '@/lib/seo';
import { NYC_STATIC } from '@/lib/nycSeo';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';

export const metadata: Metadata = pageMeta({ ...NYC_STATIC['/trails'], path: '/trails' });

export default function TrailsPage() {
  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <JsonLd data={itemListJsonLd('Dog friendly trails in and around NYC', dogFriendlyTrails.map((t) => ({ name: t.name, path: `/trails/${t.slug}` })))} />
        <Breadcrumbs path="/trails" className="mb-6" items={[{ name: 'Home', href: '/' }, { name: 'NYC Dog Parks', href: '/parks' }, { name: 'Trails' }]} />
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Paws on the Path: Dog Friendly Trails Near NYC
          </h1>
          <p className="mt-4 text-xl text-gray-600">
            Explore the best dog-friendly hiking and walking trails in and around NYC.
          </p>
        </div>

        <h2 className="sr-only">Dog friendly trails near NYC</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dogFriendlyTrails.map((trail) => (
            <TrailCard key={trail.id} trail={trail} />
          ))}
        </div>
      </div>
    </div>
  );
}
