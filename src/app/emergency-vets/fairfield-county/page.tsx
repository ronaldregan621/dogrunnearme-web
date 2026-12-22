import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import SponsorBlock from '@/components/westchester/SponsorBlock';
import EmergencyVetExplorer from '@/components/directory/EmergencyVetExplorer';
import { fitDescriptionVariants, fitTitle, itemListJsonLd, pageMeta } from '@/lib/seo';
import {
  callBeforeDrivingNotice,
  emergencySearchCenters,
  emergencyVetPath,
  emergencyVetsByRegion,
  emergencyVetsVerifiedDate,
  formatEmergencyDate,
  toMapPlace,
} from '@/lib/emergencyVets';

const hospitals = emergencyVetsByRegion('fairfield');
const places = hospitals.map(toMapPlace);
const centers = emergencySearchCenters.filter((c) => c.state === 'CT');

export const metadata: Metadata = pageMeta({
  title: fitTitle(['Emergency Vets in Fairfield County CT', 'Emergency Vet Fairfield County CT']),
  description: fitDescriptionVariants([
    [
      [
        `Emergency and 24 hour vet hospitals in Fairfield County CT, including Norwalk, Stamford, and Greenwich. Phone numbers, hours, and directions.`,
      ],
      [`${hospitals.length} hospitals with call and map links.`],
    ],
  ]),
  path: '/emergency-vets/fairfield-county',
});

export default function FairfieldEmergencyVetsPage() {
  const checked = formatEmergencyDate(emergencyVetsVerifiedDate);

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <JsonLd
          data={itemListJsonLd(
            'Emergency veterinary hospitals in Fairfield County CT',
            hospitals.map((h) => ({ name: h.name, path: emergencyVetPath(h.slug) })),
          )}
        />
        <Breadcrumbs
          path="/emergency-vets/fairfield-county"
          className="mb-6"
          items={[
            { name: 'Home', href: '/' },
            { name: 'Emergency vets', href: '/emergency-vets' },
            { name: 'Fairfield County' },
          ]}
        />

        <p className="rounded-md border border-sun-300 bg-sun-100 px-4 py-3 text-sm font-semibold text-pine-950">
          {callBeforeDrivingNotice}
        </p>

        <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-pine-950 sm:text-5xl">
          Emergency vets in Fairfield County CT
        </h1>
        <p className="mt-4 text-lg text-ink-700">
          {hospitals.length} emergency veterinary hospitals in Fairfield County, including Norwalk, Stamford,
          Greenwich, Newtown, and Shelton. Checked {checked}.
        </p>

        <div className="mt-10">
          <EmergencyVetExplorer
            places={places}
            centers={centers}
            mapLabel="Emergency veterinary hospitals in Fairfield County"
          />
        </div>

        <div className="mt-14">
          <SponsorBlock layout="wide" audience="local" />
        </div>

        <p className="mt-12 text-sm text-ink-700">
          Also see{' '}
          <Link href="/emergency-vets/westchester" className="font-semibold text-pine-800 hover:underline">
            emergency vets in Westchester
          </Link>
          ,{' '}
          <Link href="/fairfield-county" className="font-semibold text-pine-800 hover:underline">
            Fairfield County dog parks
          </Link>
          , and{' '}
          <Link href="/swimming/fairfield-county" className="font-semibold text-pine-800 hover:underline">
            Fairfield dog beaches
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
