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

const hospitals = emergencyVetsByRegion('westchester');
const places = hospitals.map(toMapPlace);
const centers = emergencySearchCenters.filter((c) => c.state === 'NY');

export const metadata: Metadata = pageMeta({
  title: fitTitle(['Emergency Vet Westchester NY']),
  description: fitDescriptionVariants([
    [
      [
        `Emergency vet hospitals in Westchester County NY, including White Plains and Mamaroneck. Call numbers, hours, directions, and a near me sort.`,
      ],
      [`${hospitals.length} hospitals checked from hospital websites.`],
    ],
  ]),
  path: '/emergency-vets/westchester',
});

export default function WestchesterEmergencyVetsPage() {
  const checked = formatEmergencyDate(emergencyVetsVerifiedDate);
  const open24 = hospitals.filter((h) => h.open_24_hours).length;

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
          Emergency vet Westchester NY
        </h1>
        <p className="mt-4 text-lg text-ink-700">
          {hospitals.length} emergency veterinary hospitals for Westchester County dog owners. {open24} are labeled open
          24 hours because the hospital website says so. Last checked {checked}. Brewster is in Putnam County and is
          labeled as outside Westchester.
        </p>

        <div className="mt-10">
          <EmergencyVetExplorer
            places={places}
            centers={centers}
            mapLabel="Emergency veterinary hospitals serving Westchester County"
          />
        </div>

        <div className="mt-14">
          <SponsorBlock layout="wide" />
          <p className="mt-3 text-xs text-ink-600">
            Sponsors are labeled and never change hospital order or emergency details.
          </p>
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
