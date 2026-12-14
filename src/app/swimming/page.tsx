import { dogSwimmingSpots } from '@/data/dogSwimmingSpots';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Icon from '@/components/ui/Icon';
import { itemListJsonLd, pageMeta } from '@/lib/seo';
import { NYC_STATIC } from '@/lib/nycSeo';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';

export const metadata: Metadata = pageMeta({ ...NYC_STATIC['/swimming'], path: '/swimming' });

export default function SwimmingPage() {
  const getWaterQualityColor = (quality: string) => {
    switch (quality) {
      case 'Good': return 'bg-green-100 text-green-800';
      case 'Fair': return 'bg-yellow-100 text-yellow-800';
      case 'Check Before Visiting': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <JsonLd data={itemListJsonLd('Dog swimming spots in and around NYC', dogSwimmingSpots.map((s) => ({ name: s.name, path: `/swimming/${s.slug}` })))} />
        <Breadcrumbs path="/swimming" className="mb-6" items={[{ name: 'Home', href: '/' }, { name: 'NYC Dog Parks', href: '/parks' }, { name: 'Swimming' }]} />
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Doggie Paddles: Where Dogs Can Swim Near NYC
          </h1>
          <p className="mt-4 text-xl text-gray-600">
            Dive into the best dog-friendly swimming spots in and around NYC.
          </p>
        </div>

        <section className="max-w-3xl mx-auto mb-12 text-gray-700 space-y-4 text-left">
          <p>
            This hub lists {dogSwimmingSpots.length} dog swimming spots from our directory: lakes, ocean beaches, and other water access where dogs are allowed under the rules we store for each place.
            Every card below shows the area, water quality label, and a short description taken from the same swimming data file. Open a spot page for the full rule text and map.
          </p>
          <ul className="list-disc list-inside space-y-2">
            {dogSwimmingSpots.map((spot) => (
              <li key={spot.id}>
                <Link href={`/swimming/${spot.slug}`} className="font-semibold text-pine-700 hover:underline">
                  {spot.name}
                </Link>
                {' '}in {spot.location.area}
                {spot.location.address ? ` (${spot.location.address})` : ''}: type {spot.type}, water quality {spot.water_quality}. Rule: {spot.rules}
              </li>
            ))}
          </ul>
          <p>
            Seasonal ocean access often uses windows such as October 1 to May 1 when that is what the source data records.
            For Westchester beaches and seasonal dog runs, read{' '}
            <Link href="/westchester/seasonal-conditions" className="text-pine-700 font-semibold hover:underline">
              seasonal conditions
            </Link>
            {' '}and the{' '}
            <Link href="/westchester" className="text-pine-700 font-semibold hover:underline">
              Westchester dog runs
            </Link>
            {' '}hub. Pair a swim with a fenced run from the{' '}
            <Link href="/parks" className="text-pine-700 font-semibold hover:underline">
              NYC dog parks directory
            </Link>
            {' '}when you need dry land play after the water.
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dogSwimmingSpots.map((spot) => (
            <div key={spot.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 w-full bg-blue-200 flex items-center justify-center">
                <span className="text-blue-500">Image Coming Soon</span>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center text-sm">
                  <p className="font-semibold text-blue-600 uppercase tracking-wide">{spot.location.area}</p>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getWaterQualityColor(spot.water_quality)}`}>
                    {spot.water_quality}
                  </span>
                </div>
                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  <Link href={`/swimming/${spot.slug}`} className="hover:text-blue-700">
                    {spot.name}
                  </Link>
                </h2>
                <p className="mt-3 text-gray-600 h-24 overflow-hidden">
                  {spot.description}
                </p>
                <div className="mt-6">
                  <Link href={`/swimming/${spot.slug}`} className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-700 font-semibold">
                    View Swimming Rules
                    <Icon icon={ArrowRight} size={20} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
