import { dogSwimmingSpots } from '@/data/dogSwimmingSpots';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import { SWIM_SEO } from '@/lib/nycSeo';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import SimplePlaceMap from '@/components/westchester/SimplePlaceMap';

type PageParams = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): PageParams[] {
  return dogSwimmingSpots.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const { slug } = await params;
  const spot = dogSwimmingSpots.find((s) => s.slug === slug);
  if (!spot) return {};
  const seo = SWIM_SEO[spot.slug] ?? { title: spot.seo.title, description: spot.seo.description };
  return pageMeta({ ...seo, path: `/swimming/${spot.slug}` });
}

export default async function SwimmingSpotDetailsPage({ params }: { params: Promise<PageParams> }) {
  const { slug } = await params;
  const spot = dogSwimmingSpots.find((s) => s.slug === slug);
  if (!spot) return notFound();

  const { lat, lng } = spot.location.coordinates;
  const isProspectBeach = spot.slug === 'prospect-park-dog-beach';
  const h1 = isProspectBeach ? 'Swim at Prospect Park Dog Beach' : spot.name;

  return (
    <div className="bg-gray-50 py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          path={`/swimming/${spot.slug}`}
          className="mb-6"
          items={[{ name: 'Home', href: '/' }, { name: 'Swimming', href: '/swimming' }, { name: spot.name }]}
        />
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">{h1}</h1>
          <p className="mt-2 text-lg text-gray-600">{spot.location.area}</p>
        </div>

        {Number.isFinite(lat) && Number.isFinite(lng) ? (
          <SimplePlaceMap lat={lat} lng={lng} label={`Map of ${spot.name}`} className="mb-8" />
        ) : null}

        <div className="rounded-lg bg-white p-8 shadow-md">
          <div className="mb-8 grid grid-cols-1 gap-8 text-center md:grid-cols-3">
            <div>
              <div className="text-sm font-semibold uppercase text-gray-500">Spot Type</div>
              <div className="text-2xl font-bold text-gray-900">{spot.type}</div>
            </div>
            <div>
              <div className="text-sm font-semibold uppercase text-gray-500">Water Quality</div>
              <div className="text-2xl font-bold text-gray-900">{spot.water_quality}</div>
            </div>
            <div>
              <div className="text-sm font-semibold uppercase text-gray-500">Primary Rule</div>
              <div className="text-lg text-gray-900">{spot.rules}</div>
            </div>
          </div>

          <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
            <h2 className="text-2xl font-semibold text-gray-900">About this Spot</h2>
            <p>{spot.description}</p>
            <p>
              {spot.name} is listed in our swimming directory for {spot.location.area}
              {spot.location.address ? ` at ${spot.location.address}` : ''}.
              The spot type in our data is {spot.type}. Water quality is recorded as {spot.water_quality}.
              The primary rule we store for this location is: {spot.rules}
              Read that rule together with any posted signs at the shoreline before you let a dog enter the water.
            </p>
            <p>
              Map pin for {spot.name}: latitude {spot.location.coordinates.lat}, longitude {spot.location.coordinates.lng}.
              Field summary for {spot.name}: area {spot.location.area}; address {spot.location.address || 'not listed'}; type {spot.type}; water quality {spot.water_quality}; rules text as stored above.
              Use those coordinates only as a starting point for directions; confirm the public access point on site.
              This swimming entry is one of {dogSwimmingSpots.length} spots on the{' '}
              <Link href="/swimming" className="text-pine-700 font-semibold hover:underline">
                swimming spots hub
              </Link>
              . Other listings there are{' '}
              {dogSwimmingSpots
                .filter((s) => s.slug !== spot.slug)
                .map((s, i, arr) => (
                  <span key={s.id}>
                    {i > 0 ? (i === arr.length - 1 ? ', and ' : ', ') : ''}
                    <Link href={`/swimming/${s.slug}`} className="text-pine-700 hover:underline">
                      {s.name}
                    </Link>
                    {' '}({s.location.area}, {s.type}, water quality {s.water_quality})
                  </span>
                ))}
              .
            </p>
            <p>
              For seasonal dog beaches and county hour changes north of the city, see{' '}
              <Link href="/westchester/seasonal-conditions" className="text-pine-700 font-semibold hover:underline">
                Westchester seasonal conditions
              </Link>
              {' '}and the{' '}
              <Link href="/westchester" className="text-pine-700 font-semibold hover:underline">
                Westchester dog runs
              </Link>
              {' '}map. Always confirm current access on site. Seasonal windows and leash rules in our data can change when a town or parks agency updates posted signs.
            </p>
            {isProspectBeach && (
              <p>
                Prospect Park also has a fenced dog run page at{' '}
                <Link href="/park/prospect-park-dog-run" className="text-pine-700 font-semibold hover:underline">
                  Prospect Park dog run
                </Link>
                , and a dedicated beach overview at{' '}
                <Link href="/park/prospect-park-dog-run/dog-beach" className="text-pine-700 font-semibold hover:underline">
                  Prospect Park Dog Beach
                </Link>
                . Use those pages for park amenities and the swimming page here for water type, quality, and the off leash hour rule stored for this beach.
                Brooklyn land based parks are collected on{' '}
                <Link href="/nyc/brooklyn" className="text-pine-700 font-semibold hover:underline">
                  dog parks in Brooklyn
                </Link>
                .
              </p>
            )}
            {!isProspectBeach && (
              <p>
                Pair this spot with a nearby land based option from the{' '}
                <Link href="/parks" className="text-pine-700 font-semibold hover:underline">
                  NYC dog parks directory
                </Link>
                {' '}or{' '}
                <Link href="/trails" className="text-pine-700 font-semibold hover:underline">
                  dog friendly trails
                </Link>
                {' '}when water access is closed for the season. Leash hour basics for city parks are on{' '}
                <Link href="/dog-rules" className="text-pine-700 font-semibold hover:underline">
                  NYC dog rules
                </Link>
                .
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
