import { dogParks } from '@/data/dogParks';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { itemListJsonLd, pageMeta } from '@/lib/seo';
import { BOROUGHS, boroughDescription, boroughTitle } from '@/lib/nycSeo';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import type { DogPark } from '@/types/dogPark';

export const dynamicParams = false;

export async function generateStaticParams() {
  return BOROUGHS.map((b) => ({ borough: b.slug }));
}

function parksIn(label: string) {
  return dogParks.filter((p) => p.location.borough.toLowerCase() === label.toLowerCase());
}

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

function featureSentence(park: DogPark): string {
  const labels = FEATURE_LABELS.filter(({ key }) => park.features[key]).map(({ label }) => label);
  if (labels.length === 0) return 'No amenity flags are marked true in our data for this park.';
  if (labels.length === 1) return `It includes ${labels[0]}.`;
  if (labels.length === 2) return `It includes ${labels[0]} and ${labels[1]}.`;
  return `It includes ${labels.slice(0, -1).join(', ')}, and ${labels[labels.length - 1]}.`;
}

export async function generateMetadata({ params }: { params: Promise<{ borough: string }> }): Promise<Metadata> {
  const { borough } = await params;
  const b = BOROUGHS.find((x) => x.slug === borough);
  if (!b) return {};
  return pageMeta({
    title: boroughTitle(b.name),
    description: boroughDescription(b.name, parksIn(b.name).map((p) => p.name)),
    path: `/nyc/${b.slug}`,
  });
}

export default async function BoroughParksPage({ params }: { params: Promise<{ borough: string }> }) {
  const { borough } = await params;
  const b = BOROUGHS.find((x) => x.slug === borough);
  if (!b) return notFound();
  const label = b.name;
  const parks = parksIn(label);
  const path = `/nyc/${b.slug}`;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <JsonLd data={itemListJsonLd(`Dog parks in ${label}`, parks.map((p) => ({ name: p.name, path: `/park/${p.slug}` })))} />
      <Breadcrumbs
        path={path}
        className="mb-6"
        items={[
          { name: 'Home', href: '/' },
          { name: 'NYC Dog Parks', href: '/nyc' },
          { name: label },
        ]}
      />
      <h1 className="mb-2 text-3xl font-bold text-gray-900">Dog Parks in {label}</h1>
      <div data-page-unique className="mb-6 max-w-3xl space-y-4 text-gray-700">
        <p>
          This page lists the dog parks and dog runs we currently carry for {label}.
          {parks.length === 0
            ? ` We do not have a park entry for ${label} in the directory yet.`
            : ` There ${parks.length === 1 ? 'is 1 park' : `are ${parks.length} parks`} in our ${label} set.`}
          {' '}Open any park for directions, amenity flags, accessibility notes, and the hours stored in our data.
        </p>
        {parks.length > 0 && (
          <div className="space-y-3">
            {parks.map((park) => (
              <p key={park.id}>
                <Link href={`/park/${park.slug}`} className="font-semibold text-pine-700 hover:underline">
                  {park.name}
                </Link>
                {' '}at {park.location.address} is open {park.hours.open} to {park.hours.close}. {featureSentence(park)}
                {' '}Coordinates: {park.location.coordinates.lat}, {park.location.coordinates.lng}. Crowd level in our data: {park.crowdLevel}.
              </p>
            ))}
          </div>
        )}
      </div>
      <p className="mb-6 max-w-3xl text-gray-700">
        For runs outside the city, see{' '}
        <Link href="/westchester" className="font-semibold text-pine-700 hover:underline">
          Westchester County dog runs
        </Link>
        , the{' '}
        <Link href="/westchester/dog-park-rules" className="font-semibold text-pine-700 hover:underline">
          Westchester dog park rules
        </Link>
        {' '}guide, and{' '}
        <Link href="/westchester/seasonal-conditions" className="font-semibold text-pine-700 hover:underline">
          seasonal conditions
        </Link>
        {' '}for beaches and hours that change with the season. The citywide hub is{' '}
        <Link href="/nyc" className="font-semibold text-pine-700 hover:underline">
          NYC dog parks
        </Link>
        .
      </p>
      <h2 className="sr-only">Dog parks and dog runs in {label}</h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {parks.map((park) => (
          <Link key={park.id} href={`/park/${park.slug}`} className="block rounded bg-white p-4 shadow transition hover:shadow-md">
            <div className="text-sm text-gray-500">{park.location.address}</div>
            <div className="text-lg font-semibold text-gray-900">{park.name}</div>
            <div className="mt-1 text-sm text-gray-600">{park.features.separateAreas ? 'Separate areas' : 'Single area'}</div>
          </Link>
        ))}
      </div>
      {parks.length === 0 && (
        <p className="text-gray-600">No parks found in {label} yet.</p>
      )}

      {parks.length > 0 && (
        <section className="mt-10 max-w-3xl">
          <h2 className="text-xl font-semibold text-gray-900 mb-3">Hours and amenities</h2>
          <p className="text-gray-700 mb-4">
            The definition list below repeats each {label} park with the open hours and true feature flags from our directory.
            Crowd level and status are taken from the same source and are not visitor reviews.
            Safety ratings shown on the cards above also come from the NYC park records in this site, not from quoted comments.
          </p>
          <dl className="space-y-6">
            {parks.map((park) => {
              const amenities = FEATURE_LABELS.filter(({ key }) => park.features[key]).map(({ label }) => label);
              const access = [
                park.accessibility.wheelchairAccessible ? 'wheelchair accessible' : null,
                park.accessibility.pavedPaths ? 'paved paths' : null,
                park.accessibility.easyEntry ? 'easy entry' : null,
              ].filter((x): x is string => Boolean(x));
              return (
                <div key={park.id} className="border-b border-gray-200 pb-4 last:border-0">
                  <dt className="font-semibold text-gray-900">
                    <Link href={`/park/${park.slug}`} className="hover:underline">
                      {park.name}
                    </Link>
                  </dt>
                  <dd className="mt-2 text-gray-700 space-y-1">
                    <p>Address: {park.location.address}</p>
                    <p>Hours: {park.hours.open} to {park.hours.close}{park.hours.extendedHours ? ' (extended hours flagged)' : ''}</p>
                    <p>Status: {park.status}. Crowd level: {park.crowdLevel}. Safety rating: {park.safety.rating.toFixed(1)} out of 5.</p>
                    <p>
                      Amenities:{' '}
                      {amenities.length > 0 ? amenities.join(', ') : 'none marked true in our data'}.
                    </p>
                    <p>
                      Accessibility:{' '}
                      {access.length > 0 ? access.join(', ') : 'none marked true in our data'}.
                    </p>
                  </dd>
                </div>
              );
            })}
          </dl>
          <p className="text-gray-700 mt-6">
            Across all five boroughs this site currently lists {dogParks.length} NYC dog parks.
            {label} accounts for {parks.length} of them.
            If you need swimming or trail options after a run visit, see the{' '}
            <Link href="/swimming" className="text-pine-700 font-semibold hover:underline">
              swimming spots
            </Link>
            {' '}and{' '}
            <Link href="/trails" className="text-pine-700 font-semibold hover:underline">
              dog friendly trails
            </Link>
            {' '}pages. Citywide leash hours are summarized on{' '}
            <Link href="/dog-rules" className="text-pine-700 font-semibold hover:underline">
              NYC dog rules
            </Link>
            .
          </p>
        </section>
      )}

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-gray-900 mb-3">Other boroughs</h2>
        <p className="text-gray-700 mb-3 max-w-3xl">
          Jump to another borough page for its own park list, hours, and amenity definition lists, or leave the city for Westchester county runs.
        </p>
        <ul className="flex flex-wrap gap-3">
          {BOROUGHS.filter((x) => x.slug !== b.slug).map((x) => (
            <li key={x.slug}>
              <Link href={`/nyc/${x.slug}`} className="text-pine-700 font-semibold hover:underline">
                Dog parks in {x.name}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/westchester" className="text-pine-700 font-semibold hover:underline">
              Westchester dog runs
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
