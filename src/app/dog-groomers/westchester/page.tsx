import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import SponsorBlock from '@/components/westchester/SponsorBlock';
import GroomerExplorer from '@/components/directory/GroomerExplorer';
import { fitDescriptionVariants, fitTitle, itemListJsonLd, pageMeta } from '@/lib/seo';
import {
  dogGroomerPath,
  dogGroomersByRegion,
  dogGroomersNotice,
  dogGroomersVerifiedDate,
  formatGroomerDate,
  groomerSearchCenters,
  toExplorerPlace,
} from '@/lib/dogGroomers';

const businesses = dogGroomersByRegion('westchester');
const places = businesses.map(toExplorerPlace);
const centers = groomerSearchCenters.filter((c) => c.state === 'NY');

export const metadata: Metadata = pageMeta({
  title: fitTitle(['Dog Groomers Westchester County NY', 'Dog Groomers in Westchester NY']),
  description: fitDescriptionVariants([
    [
      [
        'Dog groomers, self serve dog washes, and mobile groomers in Westchester County NY. Phone numbers, hours, and town lists.',
      ],
      [`${businesses.length} listings from White Plains to Mount Kisco and the Sound Shore.`],
    ],
  ]),
  path: '/dog-groomers/westchester',
});

export default function WestchesterDogGroomersPage() {
  const checked = formatGroomerDate(dogGroomersVerifiedDate);

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <JsonLd
          data={itemListJsonLd(
            'Dog groomers and self serve washes in Westchester County NY',
            businesses.map((b) => ({ name: b.name, path: dogGroomerPath(b) })),
          )}
        />
        <Breadcrumbs
          path="/dog-groomers/westchester"
          className="mb-6"
          items={[
            { name: 'Home', href: '/' },
            { name: 'Dog groomers', href: '/dog-groomers' },
            { name: 'Westchester' },
          ]}
        />

        <p className="rounded-md border border-sun-300 bg-sun-100 px-4 py-3 text-sm font-semibold text-pine-950">
          {dogGroomersNotice}
        </p>

        <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-pine-950 sm:text-5xl">
          Dog groomers in Westchester NY
        </h1>
        <p className="mt-4 text-lg text-ink-700">
          {businesses.length} groomers, self serve washes, and mobile vans serving Westchester County towns. Checked{' '}
          {checked}.
        </p>

        <div className="mt-10">
          <GroomerExplorer
            places={places}
            centers={centers}
            mapLabel="Dog groomers and self serve washes in Westchester County"
            nearMeTitle="Find a Westchester dog groomer near me"
          />
        </div>

        <div className="mt-14">
          <SponsorBlock layout="wide" audience="local" category="groomer" />
        </div>

        <p className="mt-12 text-sm text-ink-700">
          Also see{' '}
          <Link href="/dog-groomers/fairfield-county" className="font-semibold text-pine-800 hover:underline">
            dog groomers in Fairfield County
          </Link>
          ,{' '}
          <Link href="/self-serve-dog-wash" className="font-semibold text-pine-800 hover:underline">
            self serve dog washes
          </Link>
          ,{' '}
          <Link href="/westchester" className="font-semibold text-pine-800 hover:underline">
            Westchester dog runs
          </Link>
          , and{' '}
          <Link href="/emergency-vets/westchester" className="font-semibold text-pine-800 hover:underline">
            Westchester emergency vets
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
