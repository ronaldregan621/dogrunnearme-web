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
  emergencyVetsInWestchesterCounty,
  emergencyVetsNearWestchester,
  emergencyVetsVerifiedDate,
  formatEmergencyDate,
  toMapPlace,
} from '@/lib/emergencyVets';

const hospitals = emergencyVetsByRegion('westchester');
const inCounty = emergencyVetsInWestchesterCounty();
const nearby = emergencyVetsNearWestchester();
const places = hospitals.map(toMapPlace);
const centers = emergencySearchCenters.filter((c) => c.state === 'NY');

export const metadata: Metadata = pageMeta({
  title: fitTitle(['Emergency Vets Westchester County NY', 'Emergency Vets in Westchester NY']),
  description: fitDescriptionVariants([
    [
      [
        `Emergency vet hospitals in Westchester County NY, including White Plains, Mamaroneck, and Yonkers. Phone numbers, hours, and directions.`,
      ],
      [`${inCounty.length} in the county, plus ${nearby.length} in Brewster just over the line.`],
    ],
  ]),
  path: '/emergency-vets/westchester',
});

export default function WestchesterEmergencyVetsPage() {
  const checked = formatEmergencyDate(emergencyVetsVerifiedDate);

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <JsonLd
          data={itemListJsonLd(
            'Emergency veterinary hospitals in Westchester County NY',
            hospitals.map((h) => ({ name: h.name, path: emergencyVetPath(h.slug) })),
          )}
        />
        <Breadcrumbs
          path="/emergency-vets/westchester"
          className="mb-6"
          items={[
            { name: 'Home', href: '/' },
            { name: 'Emergency vets', href: '/emergency-vets' },
            { name: 'Westchester' },
          ]}
        />

        <p className="rounded-md border border-sun-300 bg-sun-100 px-4 py-3 text-sm font-semibold text-pine-950">
          {callBeforeDrivingNotice}
        </p>

        <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-pine-950 sm:text-5xl">
          Emergency vets in Westchester NY
        </h1>
        <p className="mt-4 text-lg text-ink-700">
          {inCounty.length} emergency veterinary hospitals in Westchester County, plus {nearby.length} just over the
          line in Brewster, Putnam County. Checked {checked}.
        </p>

        <div className="mt-10">
          <EmergencyVetExplorer
            places={places}
            centers={centers}
            mapLabel="Emergency veterinary hospitals serving Westchester County"
          />
        </div>

        <div className="mt-14">
          <SponsorBlock layout="wide" audience="local" />
        </div>

        <p className="mt-12 text-sm text-ink-700">
          Also see{' '}
          <Link href="/emergency-vets/fairfield-county" className="font-semibold text-pine-800 hover:underline">
            emergency vets in Fairfield County
          </Link>
          ,{' '}
          <Link href="/westchester" className="font-semibold text-pine-800 hover:underline">
            Westchester dog runs
          </Link>
          , and{' '}
          <Link href="/trails/westchester" className="font-semibold text-pine-800 hover:underline">
            Westchester trails
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
