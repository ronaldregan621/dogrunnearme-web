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

const businesses = dogGroomersByRegion('fairfield');
const places = businesses.map(toExplorerPlace);
const centers = groomerSearchCenters.filter((c) => c.state === 'CT');

export const metadata: Metadata = pageMeta({
  title: fitTitle(['Dog Groomers Fairfield County CT', 'Dog Groomers in Fairfield County']),
  description: fitDescriptionVariants([
    [
      [
        'Dog groomers and self serve dog washes in Fairfield County CT. Phone numbers, hours, and town lists for Stamford, Norwalk, and nearby.',
      ],
      [`${businesses.length} listings with call and booking options.`],
    ],
  ]),
  path: '/dog-groomers/fairfield-county',
});

export default function FairfieldDogGroomersPage() {
  const checked = formatGroomerDate(dogGroomersVerifiedDate);

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <JsonLd
          data={itemListJsonLd(
            'Dog groomers and self serve washes in Fairfield County CT',
            businesses.map((b) => ({ name: b.name, path: dogGroomerPath(b) })),
          )}
        />
        <Breadcrumbs
          path="/dog-groomers/fairfield-county"
          className="mb-6"
          items={[
            { name: 'Home', href: '/' },
            { name: 'Dog groomers', href: '/dog-groomers' },
            { name: 'Fairfield County' },
          ]}
        />

        <p className="rounded-md border border-sun-300 bg-sun-100 px-4 py-3 text-sm font-semibold text-pine-950">
          {dogGroomersNotice}
        </p>

        <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-pine-950 sm:text-5xl">
          Dog groomers in Fairfield County CT
        </h1>
        <p className="mt-4 text-lg text-ink-700">
          {businesses.length} groomers and self serve washes in Stamford, Norwalk, Westport, and nearby towns. Checked{' '}
          {checked}.
        </p>

        <div className="mt-10">
          <GroomerExplorer
            places={places}
            centers={centers}
            mapLabel="Dog groomers and self serve washes in Fairfield County"
            nearMeTitle="Find a Fairfield County dog groomer near me"
          />
        </div>

        <div className="mt-14">
          <SponsorBlock layout="wide" audience="local" category="groomer" />
        </div>

        <p className="mt-12 text-sm text-ink-700">
          Also see{' '}
          <Link href="/dog-groomers/westchester" className="font-semibold text-pine-800 hover:underline">
            dog groomers in Westchester
          </Link>
          ,{' '}
          <Link href="/self-serve-dog-wash" className="font-semibold text-pine-800 hover:underline">
            self serve dog washes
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
