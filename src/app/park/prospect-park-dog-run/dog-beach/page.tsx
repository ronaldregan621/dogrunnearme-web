import { dogParks } from '@/data/dogParks';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Icon from '@/components/ui/Icon';
import ParkPhotoGallery from '@/components/ParkPhotoGallery';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import SimplePlaceMap from '@/components/westchester/SimplePlaceMap';
import { pageMeta } from '@/lib/seo';
import { NYC_STATIC } from '@/lib/nycSeo';

const prospectPark = dogParks.find((p) => p.slug === 'prospect-park-dog-run');

const PATH = '/park/prospect-park-dog-run/dog-beach';

export const metadata: Metadata = pageMeta({ ...NYC_STATIC[PATH], path: PATH });

export default function ProspectParkDogBeachPage() {
  const lat = prospectPark?.location.coordinates.lat ?? 40.6602;
  const lng = prospectPark?.location.coordinates.lng ?? -73.9690;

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

        <ParkPhotoGallery photoKey="prospect-park-dog-beach" placeName="Prospect Park Dog Beach in Brooklyn" />

        <SimplePlaceMap lat={lat} lng={lng} label="Map of Prospect Park Dog Beach in Brooklyn" className="mb-8 mt-6" zoom={14} />

        <section className="mb-10">
          <h2 className="mb-3 text-2xl font-semibold text-gray-900">What to Know</h2>
          <ul className="list-inside list-disc space-y-2 text-gray-700">
            <li>Popular cool down spot for dogs inside Prospect Park.</li>
            <li>Follow posted off leash hours and seasonal guidance from NYC Parks.</li>
            <li>Bring fresh water and a towel; rinse and dry your dog after swimming.</li>
            <li>Watch for posted advisories and avoid after heavy rain when water quality may be lower.</li>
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
            <Link
              href={`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-blue-600 hover:underline"
            >
              Open in Google Maps
              <Icon icon={ArrowRight} size={20} />
            </Link>
          </div>
        </section>

        <section className="rounded-lg bg-green-50 p-6">
          <h2 className="mb-2 text-xl font-bold">Safety and etiquette</h2>
          <p className="text-gray-700">
            Keep your dog under voice control, be courteous to others, and clean up after your pet. For the latest rules and
            advisories, see NYC Parks guidance.
          </p>
        </section>
      </div>
    </div>
  );
}
