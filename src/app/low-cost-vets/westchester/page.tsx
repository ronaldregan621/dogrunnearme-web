import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import SponsorBlock from '@/components/westchester/SponsorBlock';
import LowCostVetExplorer from '@/components/directory/LowCostVetExplorer';
import LowCostVetGuidance from '@/components/directory/LowCostVetGuidance';
import { fitDescriptionVariants, fitTitle, itemListJsonLd, pageMeta } from '@/lib/seo';
import {
  formatLowCostVetDate,
  lowCostVetItemPath,
  lowCostVetsByRegion,
  lowCostVetsVerifiedDate,
  lowCostVetSearchCenters,
  toExplorerPlace,
} from '@/lib/lowCostVets';

const providers = lowCostVetsByRegion('westchester');
const places = providers.map(toExplorerPlace);
const centers = lowCostVetSearchCenters.filter((c) => c.state === 'NY');

export const metadata: Metadata = pageMeta({
  title: fitTitle(['Low Cost Vets in Westchester NY', 'Westchester Low Cost Vet Care']),
  description: fitDescriptionVariants([
    [
      ['Low cost spay and neuter, vaccines, rabies clinics, and help paying vet bills in Westchester County NY.'],
      [
        'Cody clinic care, county rabies clinics, and funds with official sources.',
        'Search by town or ZIP and confirm fees before you book.',
        'Map and filters for affordable Westchester dog care.',
      ],
    ],
  ]),
  path: '/low-cost-vets/westchester',
});

export default function WestchesterLowCostVetsPage() {
  const checked = formatLowCostVetDate(lowCostVetsVerifiedDate);

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <JsonLd
          data={itemListJsonLd(
            'Low cost vet care in Westchester County NY',
            providers.map((p) => ({ name: p.name, path: lowCostVetItemPath(p) })),
          )}
        />
        <Breadcrumbs
          path="/low-cost-vets/westchester"
          className="mb-6"
          items={[
            { name: 'Home', href: '/' },
            { name: 'Low cost vet care', href: '/low-cost-vets' },
            { name: 'Westchester' },
          ]}
        />

        <h1 className="font-display text-4xl font-bold tracking-tight text-pine-950 sm:text-5xl">
          Low cost vet care in Westchester NY
        </h1>
        <p className="mt-4 text-lg text-ink-700">
          {providers.length} listing{providers.length === 1 ? '' : 's'} for nonprofit clinic care, county rabies
          clinics, pop up vaccines, and funds that serve Westchester dog owners. Checked {checked}.
        </p>

        <div className="mt-10">
          <LowCostVetExplorer
            places={places}
            centers={centers}
            mapLabel="Low cost vet care in Westchester County"
            nearMeTitle="Find Westchester low cost vet care near me"
          />
        </div>

        <div className="mt-14">
          <LowCostVetGuidance />
        </div>

        <div className="mt-14">
          <SponsorBlock layout="wide" audience="local" category="vet" />
        </div>

        <p className="mt-12 text-sm text-ink-700">
          Also see{' '}
          <Link href="/low-cost-vets/fairfield-county" className="font-semibold text-pine-800 hover:underline">
            low cost vet care in Fairfield County
          </Link>
          ,{' '}
          <Link href="/emergency-vets/westchester" className="font-semibold text-pine-800 hover:underline">
            Westchester emergency vets
          </Link>
          , and{' '}
          <Link href="/dog-licenses/westchester" className="font-semibold text-pine-800 hover:underline">
            Westchester dog licenses
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
