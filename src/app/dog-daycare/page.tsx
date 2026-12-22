import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import SponsorBlock from '@/components/westchester/SponsorBlock';
import DaycareGuidance from '@/components/directory/DaycareGuidance';
import DaycareExplorer from '@/components/directory/DaycareExplorer';
import { fitDescriptionVariants, fitTitle, itemListJsonLd, pageMeta } from '@/lib/seo';
import {
  allDogDaycare,
  boardingBusinesses,
  daycareBusinesses,
  daycareExplorerPlaces,
  daycareSearchCenters,
  dogDaycareByRegion,
  dogDaycareHubPath,
  dogDaycareItemPath,
  dogDaycareVerifiedDate,
  formatDaycareDate,
  sortDogDaycare,
  trainingBusinesses,
} from '@/lib/dogDaycare';

const listed = sortDogDaycare(allDogDaycare);
const westchester = dogDaycareByRegion('westchester');
const fairfield = dogDaycareByRegion('fairfield');
const daycare = daycareBusinesses();
const boarding = boardingBusinesses();
const training = trainingBusinesses();

export const metadata: Metadata = pageMeta({
  title: fitTitle([
    'Dog Daycare in Westchester and Fairfield',
    'Dog Daycare Westchester and Fairfield County',
  ]),
  description: fitDescriptionVariants([
    [
      [
        'Find dog daycare, boarding, and training in Westchester County NY and Fairfield County CT.',
      ],
      [
        'Compare services, hours, and vaccine rules from each business.',
        'Search by town or ZIP, or use near me.',
        'Call ahead to book.',
      ],
    ],
  ]),
  path: '/dog-daycare',
});

export default function DogDaycareHubPage() {
  const checked = formatDaycareDate(dogDaycareVerifiedDate);

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <JsonLd
          data={itemListJsonLd(
            'Dog daycare, boarding, and training in Westchester and Fairfield County',
            listed.map((b) => ({ name: b.name, path: dogDaycareItemPath(b) })),
          )}
        />
        <Breadcrumbs
          path="/dog-daycare"
          className="mb-6"
          items={[{ name: 'Home', href: '/' }, { name: 'Dog daycare' }]}
        />

        <h1 className="font-display text-4xl font-bold tracking-tight text-pine-950 sm:text-5xl">
          Dog daycare in Westchester and Fairfield County
        </h1>
        <p className="mt-4 text-lg text-ink-700">
          Phone numbers, hours, services, and booking details for {listed.length} daycare, boarding, and training
          businesses. Checked {checked}.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Link
            href={dogDaycareHubPath('westchester')}
            className="rounded-xl border border-pine-200 bg-white p-5 shadow-1 transition-colors hover:border-pine-400"
          >
            <h2 className="font-semibold text-pine-950">Westchester County, NY</h2>
            <p className="mt-2 text-sm text-ink-700">
              {westchester.length} listings across daycare, boarding, and training.
            </p>
          </Link>
          <Link
            href={dogDaycareHubPath('fairfield')}
            className="rounded-xl border border-pine-200 bg-white p-5 shadow-1 transition-colors hover:border-pine-400"
          >
            <h2 className="font-semibold text-pine-950">Fairfield County, CT</h2>
            <p className="mt-2 text-sm text-ink-700">
              {fairfield.length} listings in Stamford, Norwalk, Danbury, and nearby towns.
            </p>
          </Link>
        </div>

        <ul className="mt-6 flex flex-wrap gap-3 text-sm text-ink-700">
          <li>
            {daycare.length} daycare listing{daycare.length === 1 ? '' : 's'}
          </li>
          <li aria-hidden="true">·</li>
          <li>
            <Link href="/dog-boarding" className="font-semibold text-pine-800 hover:underline">
              {boarding.length} boarding
            </Link>
          </li>
          <li aria-hidden="true">·</li>
          <li>
            <Link href="/dog-training" className="font-semibold text-pine-800 hover:underline">
              {training.length} training
            </Link>
          </li>
        </ul>

        <div className="mt-12">
          <DaycareExplorer
            places={daycareExplorerPlaces}
            centers={daycareSearchCenters}
            mapLabel="Dog daycare, boarding, and training in Westchester and Fairfield County"
          />
        </div>

        <div className="mt-14">
          <DaycareGuidance />
        </div>

        <div className="mt-14">
          <SponsorBlock layout="wide" audience="local" category="daycare" />
        </div>

        <p className="mt-12 text-sm text-ink-700">
          Looking for a place to play after daycare? See{' '}
          <Link href="/westchester" className="font-semibold text-pine-800 hover:underline">
            Westchester dog runs
          </Link>
          ,{' '}
          <Link href="/fairfield-county" className="font-semibold text-pine-800 hover:underline">
            Fairfield County dog parks
          </Link>
          ,{' '}
          <Link href="/dog-groomers" className="font-semibold text-pine-800 hover:underline">
            dog groomers
          </Link>
          , or{' '}
          <Link href="/dog-friendly-restaurants" className="font-semibold text-pine-800 hover:underline">
            dog friendly restaurants
          </Link>
          , or{' '}
          <Link href="/emergency-vets" className="font-semibold text-pine-800 hover:underline">
            emergency vets
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
