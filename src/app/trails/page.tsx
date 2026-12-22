import { dogFriendlyTrails } from '@/data/dogFriendlyTrails';
import type { Metadata } from 'next';
import Link from 'next/link';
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
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Paws on the Path: Dog Friendly Trails Near NYC
          </h1>
          <p className="mt-4 text-xl text-gray-600">
            Explore the best dog-friendly hiking and walking trails in and around NYC.
          </p>
        </div>

        <section className="max-w-3xl mx-auto mb-12 text-left text-gray-700 space-y-4">
          <p>
            This page covers {dogFriendlyTrails.length} dog friendly trails from our directory.
            Each trail entry includes the area, length, difficulty, leash rules, and a short description from our trails data.
            Use a trail page for the map pin and the full rule text before you go.
          </p>
          <ul className="list-disc list-inside space-y-3">
            {dogFriendlyTrails.map((trail) => (
              <li key={trail.id}>
                <Link href={`/trails/${trail.slug}`} className="font-semibold text-pine-700 hover:underline">
                  {trail.name}
                </Link>
                {' '}in {trail.location.area}
                {trail.location.address ? ` at ${trail.location.address}` : ''}.
                Length {trail.length}. Difficulty {trail.difficulty}. Leash rules: {trail.leash_rules}
              </li>
            ))}
          </ul>
          <p>
            Prefer a fenced run after a hike? Open the{' '}
            <Link href="/parks" className="text-pine-700 font-semibold hover:underline">
              NYC dog parks directory
            </Link>
            . For county parks and the 6 foot leash rule outside the city, see{' '}
            <Link href="/westchester/dog-park-rules" className="text-pine-700 font-semibold hover:underline">
              Westchester dog park rules
            </Link>
            {' '}and the{' '}
            <Link href="/westchester" className="text-pine-700 font-semibold hover:underline">
              Westchester dog runs
            </Link>
            {' '}map. Seasonal water access is covered under{' '}
            <Link href="/swimming" className="text-pine-700 font-semibold hover:underline">
              dog swimming spots
            </Link>
            .
          </p>
        </section>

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
