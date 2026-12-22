import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import SponsorBlock from '@/components/westchester/SponsorBlock';
import DaycareExplorer from '@/components/directory/DaycareExplorer';
import { fitDescriptionVariants, fitTitle, itemListJsonLd, pageMeta } from '@/lib/seo';
import {
  daycareSearchCenters,
  dogDaycareByRegion,
  dogDaycareItemPath,
  dogDaycareVerifiedDate,
  formatDaycareDate,
  toExplorerPlace,
} from '@/lib/dogDaycare';

const businesses = dogDaycareByRegion('fairfield');
const places = businesses.map(toExplorerPlace);
const centers = daycareSearchCenters.filter((c) => c.state === 'CT');

export const metadata: Metadata = pageMeta({
  title: fitTitle(['Dog Daycare in Fairfield County CT', 'Fairfield County Dog Daycare and Boarding']),
  description: fitDescriptionVariants([
    [
      [
        'Dog daycare, boarding, and training in Fairfield County CT.',
      ],
      [
        'Phone numbers, hours, and vaccine rules from each business.',
        'Search Stamford, Norwalk, Danbury, and nearby towns.',
        'Call ahead to book daycare or boarding.',
      ],
    ],
  ]),
  path: '/dog-daycare/fairfield-county',
});

export default function FairfieldDogDaycarePage() {
  const checked = formatDaycareDate(dogDaycareVerifiedDate);

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <JsonLd
          data={itemListJsonLd(
            'Dog daycare, boarding, and training in Fairfield County CT',
            businesses.map((b) => ({ name: b.name, path: dogDaycareItemPath(b) })),
          )}
        />
        <Breadcrumbs
          path="/dog-daycare/fairfield-county"
          className="mb-6"
          items={[
            { name: 'Home', href: '/' },
            { name: 'Dog daycare', href: '/dog-daycare' },
            { name: 'Fairfield County' },
          ]}
        />

        <h1 className="font-display text-4xl font-bold tracking-tight text-pine-950 sm:text-5xl">
          Dog daycare in Fairfield County CT
        </h1>
        <p className="mt-4 text-lg text-ink-700">
          {businesses.length} daycare, boarding, and training listings serving Fairfield County towns. Checked{' '}
          {checked}.
        </p>

        <div className="mt-10">
          <DaycareExplorer
            places={places}
            centers={centers}
            mapLabel="Dog daycare, boarding, and training in Fairfield County"
            nearMeTitle="Find Fairfield County dog daycare near me"
          />
        </div>

        <div className="mt-14">
          <SponsorBlock layout="wide" audience="local" category="daycare" />
        </div>

        <p className="mt-12 text-sm text-ink-700">
          Also see{' '}
          <Link href="/dog-daycare/westchester" className="font-semibold text-pine-800 hover:underline">
            dog daycare in Westchester
          </Link>
          ,{' '}
          <Link href="/dog-boarding" className="font-semibold text-pine-800 hover:underline">
            dog boarding
          </Link>
          ,{' '}
          <Link href="/dog-training" className="font-semibold text-pine-800 hover:underline">
            dog training
          </Link>
          ,{' '}
          <Link href="/fairfield-county" className="font-semibold text-pine-800 hover:underline">
            Fairfield County dog parks
          </Link>
          , and{' '}
          <Link href="/emergency-vets/fairfield-county" className="font-semibold text-pine-800 hover:underline">
            Fairfield emergency vets
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
