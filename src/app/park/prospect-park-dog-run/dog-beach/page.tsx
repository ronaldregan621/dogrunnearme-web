import { dogParks } from '@/data/dogParks';
import { dogSwimmingSpots } from '@/data/dogSwimmingSpots';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Icon from '@/components/ui/Icon';
import ParkPhotoGallery from '@/components/ParkPhotoGallery';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import SimplePlaceMap from '@/components/westchester/SimplePlaceMap';
import { pageMeta } from '@/lib/seo';
import { NYC_STATIC } from '@/lib/nycSeo';
import { DirectionsTrackedLink } from '@/components/analytics/TrackedLinks';

const prospectPark = dogParks.find((p) => p.slug === 'prospect-park-dog-run');
const swimSpot = dogSwimmingSpots.find((s) => s.slug === 'prospect-park-dog-beach');

const PATH = '/park/prospect-park-dog-run/dog-beach';

export const metadata: Metadata = pageMeta({ ...NYC_STATIC[PATH], path: PATH });

export default function ProspectParkDogBeachPage() {
  const lat = prospectPark?.location.coordinates.lat ?? 40.6602;
  const lng = prospectPark?.location.coordinates.lng ?? -73.9690;

  const parkFeatures = prospectPark
    ? [
        prospectPark.features.separateAreas ? 'separate areas' : null,
        prospectPark.features.waterFountain ? 'a water fountain' : null,
        prospectPark.features.shade ? 'shade' : null,
        prospectPark.features.seating ? 'seating' : null,
        prospectPark.features.doubleGates ? 'double gates' : null,
        prospectPark.features.wasteBags ? 'waste bags' : null,
      ].filter((x): x is string => Boolean(x))
    : [];

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumbs
          path={PATH}
          className="mb-4"
          items={[
            { name: 'Home', href: '/' },
            { name: 'NYC Dog Parks', href: '/nyc' },
            { name: 'Brooklyn', href: '/nyc/brooklyn' },
            { name: 'Prospect Park', href: '/park/prospect-park-dog-run' },
            { name: 'Dog Beach' },
          ]}
        />
        <nav aria-label="Back" className="mb-6">
          <Link href="/park/prospect-park-dog-run" className="inline-flex items-center gap-1.5 text-blue-600 hover:underline">
            <Icon icon={ArrowLeft} size={20} />
            Back to Prospect Park Dog Run
          </Link>
        </nav>

        <h1 className="mb-2 text-3xl font-bold text-gray-900 md:text-4xl">Prospect Park Dog Beach</h1>
        <p className="mb-6 text-gray-600">Off leash dog friendly water access located within Prospect Park, Brooklyn.</p>

        <div className="prose prose-lg max-w-none text-gray-700 mb-8 space-y-4">
          <p>
            This page is the park oriented overview for Prospect Park Dog Beach inside Prospect Park, Brooklyn.
            It sits next to the{' '}
            <Link href="/park/prospect-park-dog-run" className="text-pine-700 font-semibold hover:underline">
              Prospect Park dog run
            </Link>
            {' '}listing
            {prospectPark
              ? `, which is recorded as open ${prospectPark.hours.open} to ${prospectPark.hours.close} in our NYC park data`
              : ''}
            .
            {parkFeatures.length > 0
              ? ` The nearby dog run page lists ${parkFeatures.join(', ')} among its true amenity flags.`
              : ''}
          </p>
          {swimSpot && (
            <p>
              Our swimming directory lists the same place as a {swimSpot.type} in {swimSpot.location.area}
              {swimSpot.location.address ? ` at ${swimSpot.location.address}` : ''}, with water quality marked {swimSpot.water_quality}.
              The stored swimming rule is: {swimSpot.rules}
              For the swim focused wording and map layout, open{' '}
              <Link href="/swimming/prospect-park-dog-beach" className="text-pine-700 font-semibold hover:underline">
                Swim at Prospect Park Dog Beach
              </Link>
              .
            </p>
          )}
          <p>
            Use this page when you want park context, the photo gallery keyed to the beach, and links back to Brooklyn dog parks.
            Use the swimming page when you are comparing water quality labels and rules across multiple swim spots.
            For seasonal county beaches north of the city, see{' '}
            <Link href="/westchester/seasonal-conditions" className="text-pine-700 font-semibold hover:underline">
              Westchester seasonal conditions
            </Link>
            .
          </p>
        </div>

        <ParkPhotoGallery photoKey="prospect-park-dog-beach" placeName="Prospect Park Dog Beach in Brooklyn" />

        <SimplePlaceMap lat={lat} lng={lng} label="Map of Prospect Park Dog Beach in Brooklyn" className="mb-8 mt-6" zoom={14} />

        <section className="mb-10">
          <h2 className="mb-3 text-2xl font-semibold text-gray-900">What to Know</h2>
          <ul className="list-inside list-disc space-y-2 text-gray-700">
            <li>Popular cool down spot for dogs inside Prospect Park.</li>
            <li>Follow posted off leash hours and seasonal guidance from NYC Parks.</li>
            <li>Bring fresh water and a towel; rinse and dry your dog after swimming.</li>
            <li>Watch for posted advisories and avoid after heavy rain when water quality may be lower.</li>
            <li>
              Brooklyn dog park listings, including Prospect Park, are also on the{' '}
              <Link href="/nyc/brooklyn" className="text-pine-700 hover:underline">
                Brooklyn dog parks
              </Link>
              {' '}page.
            </li>
          </ul>
        </section>

        <section className="mb-12 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="mb-2 text-xl font-semibold text-gray-900">Nearby Dog Run</h3>
            <p className="text-gray-700">
              The{' '}
              <Link href="/park/prospect-park-dog-run" className="text-blue-600 hover:underline">
                Prospect Park Dog Run
              </Link>{' '}
              offers separate areas, water fountains, shade, and seating.
            </p>
          </div>
          <div>
            <h3 className="mb-2 text-xl font-semibold text-gray-900">Getting There</h3>
            <p className="text-gray-700">
              Use the Prospect Park entrances closest to Long Meadow; follow park signage to the dog friendly water access.
            </p>
            <DirectionsTrackedLink
              href={`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`}
              placeName="Prospect Park Dog Beach"
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-blue-600 hover:underline"
            >
              Open in Google Maps
              <Icon icon={ArrowRight} size={20} />
            </DirectionsTrackedLink>
          </div>
        </section>

        <section className="rounded-lg bg-green-50 p-6">
          <h2 className="mb-2 text-xl font-bold">Safety and etiquette</h2>
          <p className="text-gray-700">
            Keep your dog under voice control, be courteous to others, and clean up after your pet. For the latest rules and
            advisories, see NYC Parks guidance. Citywide leash basics are summarized on our{' '}
            <Link href="/dog-rules" className="font-semibold text-pine-700 hover:underline">
              NYC dog rules
            </Link>
            {' '}page.
          </p>
        </section>
      </div>
    </div>
  );
}
