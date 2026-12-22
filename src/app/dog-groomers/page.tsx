import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import SponsorBlock from '@/components/westchester/SponsorBlock';
import GroomingGuidance from '@/components/directory/GroomingGuidance';
import GroomerExplorer from '@/components/directory/GroomerExplorer';
import { fitDescriptionVariants, fitTitle, itemListJsonLd, pageMeta } from '@/lib/seo';
import {
  allDogGroomers,
  dogGroomerHubPath,
  dogGroomerItemPath,
  dogGroomersByType,
  dogGroomersInHomeRegion,
  dogGroomersVerifiedDate,
  formatGroomerDate,
  groomerExplorerPlaces,
  groomerSearchCenters,
  selfServeWashes,
  sortDogGroomers,
} from '@/lib/dogGroomers';

const listed = sortDogGroomers(allDogGroomers);
const westchester = dogGroomersInHomeRegion('westchester');
const fairfield = dogGroomersInHomeRegion('fairfield');
const washes = selfServeWashes();
const mobiles = dogGroomersByType('mobile_groomer');
const groomers = dogGroomersByType('groomer');

export const metadata: Metadata = pageMeta({
  title: fitTitle([
    'Dog Groomers in Westchester and Fairfield',
    'Dog Groomers Westchester and Fairfield County',
  ]),
  description: fitDescriptionVariants([
    [
      [
        'Find dog groomers, self serve dog washes, and mobile groomers in Westchester County NY and Fairfield County CT.',
      ],
      [
        'Phone numbers and hours are on each listing.',
        'Call or book a nearby shop.',
        'Search by town or ZIP.',
      ],
    ],
  ]),
  path: '/dog-groomers',
});

export default function DogGroomersHubPage() {
  const checked = formatGroomerDate(dogGroomersVerifiedDate);

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <JsonLd
          data={itemListJsonLd(
            'Dog groomers and self serve washes in Westchester and Fairfield County',
            listed.map((b) => ({ name: b.name, path: dogGroomerItemPath(b) })),
          )}
        />
        <Breadcrumbs
          path="/dog-groomers"
          className="mb-6"
          items={[{ name: 'Home', href: '/' }, { name: 'Dog groomers' }]}
        />

        <h1 className="font-display text-4xl font-bold tracking-tight text-pine-950 sm:text-5xl">
          Dog groomers in Westchester and Fairfield County
        </h1>
        <p className="mt-4 text-lg text-ink-700">
          Phone numbers, hours, and booking details for {listed.length} groomers, self serve washes, and mobile vans.
          Checked {checked}.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Link
            href={dogGroomerHubPath('westchester')}
            className="rounded-xl border border-pine-200 bg-white p-5 shadow-1 transition-colors hover:border-pine-400"
          >
            <h2 className="font-semibold text-pine-950">Westchester County, NY</h2>
            <p className="mt-2 text-sm text-ink-700">
              {westchester.length} listings across salons, self serve washes, and mobile groomers.
            </p>
          </Link>
          <Link
            href={dogGroomerHubPath('fairfield')}
            className="rounded-xl border border-pine-200 bg-white p-5 shadow-1 transition-colors hover:border-pine-400"
          >
            <h2 className="font-semibold text-pine-950">Fairfield County, CT</h2>
            <p className="mt-2 text-sm text-ink-700">
              {fairfield.length} listings in Stamford, Norwalk, Westport, and nearby towns.
            </p>
          </Link>
        </div>

        <ul className="mt-6 flex flex-wrap gap-3 text-sm text-ink-700">
          <li>
            {groomers.length} groomer{groomers.length === 1 ? '' : 's'}
          </li>
          <li aria-hidden="true">·</li>
          <li>
            {washes.length} self serve wash{washes.length === 1 ? '' : 'es'}
          </li>
          <li aria-hidden="true">·</li>
          <li>
            {mobiles.length} mobile groomer{mobiles.length === 1 ? '' : 's'}
          </li>
          {washes.length >= 4 ? (
            <>
              <li aria-hidden="true">·</li>
              <li>
                <Link href="/self-serve-dog-wash" className="font-semibold text-pine-800 hover:underline">
                  Self serve dog wash guide
                </Link>
              </li>
            </>
          ) : null}
        </ul>

        <div className="mt-12">
          <GroomerExplorer
            places={groomerExplorerPlaces}
            centers={groomerSearchCenters}
            mapLabel="Dog groomers and self serve washes in Westchester and Fairfield County"
          />
        </div>

        <div className="mt-14">
          <GroomingGuidance />
        </div>

        <div className="mt-14">
          <SponsorBlock layout="wide" audience="local" category="groomer" />
        </div>

        <p className="mt-12 text-sm text-ink-700">
          Looking for a place to play after the bath? See{' '}
          <Link href="/westchester" className="font-semibold text-pine-800 hover:underline">
            Westchester dog runs
          </Link>
          ,{' '}
          <Link href="/fairfield-county" className="font-semibold text-pine-800 hover:underline">
            Fairfield County dog parks
          </Link>
          , or{' '}
          <Link href="/emergency-vets" className="font-semibold text-pine-800 hover:underline">
            emergency vets
          </Link>
          , or{' '}
          <Link href="/dog-daycare" className="font-semibold text-pine-800 hover:underline">
            dog daycare
          </Link>
          , or{' '}
          <Link href="/dog-friendly-restaurants" className="font-semibold text-pine-800 hover:underline">
            dog friendly restaurants
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
