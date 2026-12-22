import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import SponsorBlock from '@/components/westchester/SponsorBlock';
import LowCostVetExplorer from '@/components/directory/LowCostVetExplorer';
import LowCostVetGuidance from '@/components/directory/LowCostVetGuidance';
import { fitDescriptionVariants, fitTitle, itemListJsonLd, pageMeta } from '@/lib/seo';
import {
  allLowCostVets,
  formatLowCostVetDate,
  lowCostVetExplorerPlaces,
  lowCostVetHubPath,
  lowCostVetItemPath,
  lowCostVetsByRegion,
  lowCostVetsByService,
  lowCostVetsVerifiedDate,
  lowCostVetSearchCenters,
  sortLowCostVets,
} from '@/lib/lowCostVets';

const listed = sortLowCostVets(allLowCostVets);
const westchester = lowCostVetsByRegion('westchester');
const fairfield = lowCostVetsByRegion('fairfield');
const spay = lowCostVetsByService('low_cost_spay_neuter');
const vaccines = lowCostVetsByService('vaccine_clinic');
const rabies = lowCostVetsByService('rabies_clinic');
const wellness = lowCostVetsByService('wellness_care');
const helpPay = lowCostVetsByService('help_paying_vet_bills');

export const metadata: Metadata = pageMeta({
  title: fitTitle(['Low Cost Vet Care Near Me', 'Low Cost Vets Westchester and Fairfield']),
  description: fitDescriptionVariants([
    [
      [
        'Find low cost spay and neuter, vaccine clinics, rabies clinics, and help paying vet bills in Westchester County NY and Fairfield County CT.',
      ],
      [
        'Nonprofit clinics, county programs, and funds with official sources.',
        'Search by town or ZIP. Confirm fees before you book.',
        'Map and filters for affordable dog care near you.',
      ],
    ],
  ]),
  path: '/low-cost-vets',
});

export default function LowCostVetsHubPage() {
  const checked = formatLowCostVetDate(lowCostVetsVerifiedDate);

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <JsonLd
          data={itemListJsonLd(
            'Low cost vet care in Westchester and Fairfield County',
            listed.map((p) => ({ name: p.name, path: lowCostVetItemPath(p) })),
          )}
        />
        <Breadcrumbs
          path="/low-cost-vets"
          className="mb-6"
          items={[{ name: 'Home', href: '/' }, { name: 'Low cost vet care' }]}
        />

        <h1 className="font-display text-4xl font-bold tracking-tight text-pine-950 sm:text-5xl">
          Low cost vet care near me
        </h1>
        <p className="mt-4 text-lg text-ink-700">
          Nonprofit clinics, county rabies clinics, pop up vaccine clinics, and funds that help with bills in
          Westchester County, NY and Fairfield County, CT. {listed.length} listings. Checked {checked}.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Link
            href={lowCostVetHubPath('westchester')}
            className="rounded-xl border border-pine-200 bg-white p-5 shadow-1 transition-colors hover:border-pine-400"
          >
            <h2 className="font-semibold text-pine-950">Westchester County, NY</h2>
            <p className="mt-2 text-sm text-ink-700">
              {westchester.length} listing{westchester.length === 1 ? '' : 's'} for clinics, rabies programs, and
              funds that serve Westchester dog owners.
            </p>
          </Link>
          <Link
            href={lowCostVetHubPath('fairfield')}
            className="rounded-xl border border-pine-200 bg-white p-5 shadow-1 transition-colors hover:border-pine-400"
          >
            <h2 className="font-semibold text-pine-950">Fairfield County, CT</h2>
            <p className="mt-2 text-sm text-ink-700">
              {fairfield.length} listing{fairfield.length === 1 ? '' : 's'} including state vouchers, Stratford
              clinic care, and town rabies clinics.
            </p>
          </Link>
        </div>

        <ul className="mt-6 flex flex-wrap gap-3 text-sm text-ink-700">
          <li>
            {spay.length} spay and neuter
          </li>
          <li aria-hidden="true">·</li>
          <li>
            {vaccines.length} vaccine clinic{vaccines.length === 1 ? '' : 's'}
          </li>
          <li aria-hidden="true">·</li>
          <li>
            {rabies.length} rabies clinic{rabies.length === 1 ? '' : 's'}
          </li>
          <li aria-hidden="true">·</li>
          <li>
            {wellness.length} wellness
          </li>
          <li aria-hidden="true">·</li>
          <li>
            {helpPay.length} help paying bills
          </li>
        </ul>

        <div className="mt-12">
          <LowCostVetExplorer
            places={lowCostVetExplorerPlaces}
            centers={lowCostVetSearchCenters}
            mapLabel="Low cost vet care in Westchester and Fairfield County"
          />
        </div>

        <div className="mt-14">
          <LowCostVetGuidance />
        </div>

        <div className="mt-14">
          <SponsorBlock layout="wide" audience="local" category="vet" />
        </div>

        <p className="mt-12 text-sm text-ink-700">
          For emergencies see{' '}
          <Link href="/emergency-vets" className="font-semibold text-pine-800 hover:underline">
            emergency vets
          </Link>
          . For licensing after a rabies shot see{' '}
          <Link href="/dog-licenses" className="font-semibold text-pine-800 hover:underline">
            dog licenses by town
          </Link>
          . For a place to play after your dog is well, see{' '}
          <Link href="/westchester" className="font-semibold text-pine-800 hover:underline">
            Westchester dog runs
          </Link>{' '}
          or{' '}
          <Link href="/fairfield-county" className="font-semibold text-pine-800 hover:underline">
            Fairfield County dog parks
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
