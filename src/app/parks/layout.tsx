import type { Metadata } from 'next';
import Link from 'next/link';
import { dogParks } from '@/data/dogParks';
import { itemListJsonLd, pageMeta } from '@/lib/seo';
import { NYC_STATIC } from '@/lib/nycSeo';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import type { DogPark } from '@/types/dogPark';

// The page itself is a client component, so its metadata, breadcrumbs and ItemList JSON-LD live here (server rendered).
export const metadata: Metadata = pageMeta({ ...NYC_STATIC['/parks'], path: '/parks' });

const FEATURE_LABELS: { key: keyof DogPark['features']; label: string }[] = [
  { key: 'separateAreas', label: 'separate areas' },
  { key: 'waterFountain', label: 'a water fountain' },
  { key: 'shade', label: 'shade' },
  { key: 'seating', label: 'seating' },
  { key: 'agilityEquipment', label: 'agility equipment' },
  { key: 'doubleGates', label: 'double gates' },
  { key: 'wasteBags', label: 'waste bags' },
  { key: 'lighting', label: 'night lighting' },
];

function trueFeatures(park: DogPark): string {
  const labels = FEATURE_LABELS.filter(({ key }) => park.features[key]).map(({ label }) => label);
  if (labels.length === 0) return 'amenities are not listed in our directory data';
  if (labels.length === 1) return labels[0];
  if (labels.length === 2) return `${labels[0]} and ${labels[1]}`;
  return `${labels.slice(0, -1).join(', ')}, and ${labels[labels.length - 1]}`;
}

export default function ParksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const byBorough = dogParks.reduce<Record<string, DogPark[]>>((acc, park) => {
    const b = park.location.borough;
    (acc[b] ??= []).push(park);
    return acc;
  }, {});

  return (
    <div className="bg-gray-50">
      <JsonLd data={itemListJsonLd('NYC dog parks', dogParks.map((p) => ({ name: p.name, path: `/park/${p.slug}` })))} />
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <Breadcrumbs path="/parks" items={[{ name: 'Home', href: '/' }, { name: 'NYC Dog Parks' }]} />
        <section className="mt-6 mb-2 max-w-3xl text-gray-700" aria-label="About this NYC dog parks directory">
          <p className="mb-4">
            This directory lists {dogParks.length} public dog parks and dog runs across New York City.
            Each entry below uses the park name, borough, street address, and posted open hours from our NYC park data.
            Filter the interactive list for amenities such as separate areas, water fountains, shade, seating, agility equipment, double gates, waste bags, and night lighting when those features are marked true for a park.
          </p>
          <p className="mb-4">
            Looking beyond the five boroughs? Browse verified{' '}
            <Link href="/westchester" className="text-pine-700 font-semibold hover:underline">
              Westchester County dog runs
            </Link>
            {' '}and read the{' '}
            <Link href="/westchester/dog-park-rules" className="text-pine-700 font-semibold hover:underline">
              Westchester dog park rules guide
            </Link>
            {' '}for permit, leash, and access notes drawn from town and county sources.
          </p>
          <p className="text-xl font-semibold text-gray-900 mb-3">Parks in this directory</p>
          <ul className="space-y-4 mb-6">
            {dogParks.map((park) => (
              <li key={park.id}>
                <Link href={`/park/${park.slug}`} className="font-semibold text-gray-900 hover:underline">
                  {park.name}
                </Link>
                {' '}in {park.location.borough} at {park.location.address}. Open {park.hours.open} to {park.hours.close}
                {park.hours.extendedHours ? ' with extended hours noted in our data' : ''}. Status: {park.status}. Features include {trueFeatures(park)}.
              </li>
            ))}
          </ul>
          <p className="text-xl font-semibold text-gray-900 mb-3">By borough</p>
          <ul className="space-y-2 mb-4">
            {Object.entries(byBorough).map(([borough, parks]) => (
              <li key={borough}>
                <span className="font-medium text-gray-900">{borough}</span>
                {': '}
                {parks.map((p, i) => (
                  <span key={p.id}>
                    {i > 0 ? ', ' : ''}
                    <Link href={`/park/${p.slug}`} className="text-pine-700 hover:underline">
                      {p.name}
                    </Link>
                  </span>
                ))}
                .
              </li>
            ))}
          </ul>
          <p>
            Use the filters and map style cards below to sort by amenities, or open a park page for hours, accessibility notes, and directions.
            Hours and features shown here match what is stored in our directory for each park and are not invented visitor reviews.
            Related guides on this site include{' '}
            <Link href="/dog-rules" className="text-pine-700 font-semibold hover:underline">
              NYC dog rules
            </Link>
            ,{' '}
            <Link href="/swimming" className="text-pine-700 font-semibold hover:underline">
              swimming spots
            </Link>
            ,{' '}
            <Link href="/trails" className="text-pine-700 font-semibold hover:underline">
              dog friendly trails
            </Link>
            ,{' '}
            <Link href="/emergency-vets" className="text-pine-700 font-semibold hover:underline">
              emergency vets
            </Link>
            ,{' '}
            <Link href="/dog-groomers" className="text-pine-700 font-semibold hover:underline">
              dog groomers
            </Link>
            ,{' '}
            <Link href="/dog-daycare" className="text-pine-700 font-semibold hover:underline">
              dog daycare
            </Link>
            ,{' '}
            <Link href="/dog-friendly-restaurants" className="text-pine-700 font-semibold hover:underline">
              dog friendly restaurants
            </Link>
            , and{' '}
            <Link href="/questions" className="text-pine-700 font-semibold hover:underline">
              dog park questions
            </Link>
            .
          </p>
        </section>
      </div>
      {children}
    </div>
  );
}
