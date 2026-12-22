import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import SponsorBlock from '@/components/westchester/SponsorBlock';
import EmergencyGuidance from '@/components/directory/EmergencyGuidance';
import EmergencyVetExplorer from '@/components/directory/EmergencyVetExplorer';
import { fitDescriptionVariants, fitTitle, itemListJsonLd, pageMeta } from '@/lib/seo';
import {
  allEmergencyVets,
  callBeforeDrivingNotice,
  emergencyMapPlaces,
  emergencySearchCenters,
  emergencyVetHubPath,
  emergencyVetPath,
  emergencyVetsByRegion,
  emergencyVetsInWestchesterCounty,
  emergencyVetsNearWestchester,
  emergencyVetsVerifiedDate,
  formatEmergencyDate,
  sortEmergencyVets,
} from '@/lib/emergencyVets';

const westchesterInCounty = emergencyVetsInWestchesterCounty();
const westchesterNearby = emergencyVetsNearWestchester();
const fairfield = emergencyVetsByRegion('fairfield');
const listed = sortEmergencyVets(allEmergencyVets);

export const metadata: Metadata = pageMeta({
  title: fitTitle([
    'Emergency Vets in Westchester and Fairfield',
    'Emergency Vets Westchester and Fairfield County',
  ]),
  description: fitDescriptionVariants([
    [
      [
        'Find emergency and 24 hour vet hospitals in Westchester County NY and Fairfield County CT. Call, get directions, and sort by town or ZIP.',
      ],
      [`${listed.length} hospitals with phone numbers and hours.`],
    ],
  ]),
  path: '/emergency-vets',
});

export default function EmergencyVetsHubPage() {
  const checked = formatEmergencyDate(emergencyVetsVerifiedDate);

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <JsonLd
          data={itemListJsonLd(
            'Emergency veterinary hospitals in Westchester and Fairfield County',
            listed.map((h) => ({ name: h.name, path: emergencyVetPath(h.slug) })),
          )}
        />
        <Breadcrumbs
          path="/emergency-vets"
          className="mb-6"
          items={[{ name: 'Home', href: '/' }, { name: 'Emergency vets' }]}
        />

        <p className="rounded-md border border-sun-300 bg-sun-100 px-4 py-3 text-sm font-semibold text-pine-950">
          {callBeforeDrivingNotice}
        </p>

        <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-pine-950 sm:text-5xl">
          Emergency vets in Westchester and Fairfield County
        </h1>
        <p className="mt-4 text-lg text-ink-700">
          Phone numbers, hours, and directions for {listed.length} emergency veterinary hospitals. Checked {checked}.
          This site does not partner with these hospitals and does not give veterinary advice.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Link
            href={emergencyVetHubPath('westchester')}
            className="rounded-xl border border-pine-200 bg-white p-5 shadow-1 transition-colors hover:border-pine-400"
          >
            <h2 className="font-semibold text-pine-950">Westchester County, NY</h2>
            <p className="mt-2 text-sm text-ink-700">
              {westchesterInCounty.length} hospitals in White Plains, Mamaroneck, and Yonkers, plus{' '}
              {westchesterNearby.length} just over the line in Brewster.
            </p>
          </Link>
          <Link
            href={emergencyVetHubPath('fairfield')}
            className="rounded-xl border border-pine-200 bg-white p-5 shadow-1 transition-colors hover:border-pine-400"
          >
            <h2 className="font-semibold text-pine-950">Fairfield County, CT</h2>
            <p className="mt-2 text-sm text-ink-700">
              {fairfield.length} hospitals in Norwalk, Stamford, Greenwich, Newtown, and Shelton.
            </p>
          </Link>
        </div>

        <div className="mt-12">
          <EmergencyVetExplorer
            places={emergencyMapPlaces}
            centers={emergencySearchCenters}
            mapLabel="Emergency veterinary hospitals in Westchester and Fairfield County"
          />
        </div>

        <div className="mt-14">
          <EmergencyGuidance />
        </div>

        <div className="mt-14">
          <SponsorBlock layout="wide" audience="local" />
        </div>

        <p className="mt-12 text-sm text-ink-700">
          Looking for affordable wellness care, vaccines, or help with bills? See{' '}
          <Link href="/low-cost-vets" className="font-semibold text-pine-800 hover:underline">
            low cost vet care
          </Link>
          . Looking for a dog run after your pet is home and well? See{' '}
          <Link href="/westchester" className="font-semibold text-pine-800 hover:underline">
            Westchester dog runs
          </Link>
          ,{' '}
          <Link href="/trails" className="font-semibold text-pine-800 hover:underline">
            dog friendly trails
          </Link>
          , or{' '}
          <Link href="/parks" className="font-semibold text-pine-800 hover:underline">
            NYC dog parks
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
