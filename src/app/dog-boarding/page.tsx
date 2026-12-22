import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import SponsorBlock from '@/components/westchester/SponsorBlock';
import DaycareGuidance from '@/components/directory/DaycareGuidance';
import GroomerListingCard from '@/components/directory/GroomerListingCard';
import { fitDescriptionVariants, fitTitle, itemListJsonLd, pageMeta } from '@/lib/seo';
import {
  boardingBusinesses,
  dogDaycareByRegion,
  dogDaycareItemPath,
  dogDaycareVerifiedDate,
  formatDaycareDate,
  groupDaycareByTown,
  sortDogDaycare,
  toDirectoryPlace,
  typeStatusLabel,
} from '@/lib/dogDaycare';

const boarding = sortDogDaycare(boardingBusinesses());
const westchester = boarding.filter((b) => b.region === 'westchester');
const fairfield = boarding.filter((b) => b.region === 'fairfield');
const byTown = groupDaycareByTown(boarding);

export const metadata: Metadata = pageMeta({
  title: fitTitle(['Dog Boarding in Westchester and Fairfield', 'Dog Boarding Near Westchester and Fairfield']),
  description: fitDescriptionVariants([
    [
      [
        'Dog boarding in Westchester County NY and Fairfield County CT.',
      ],
      [
        'Compare overnight care, hours, and vaccine rules from each business.',
        'Call ahead before holiday travel.',
        'Find boarding near your town.',
      ],
    ],
  ]),
  path: '/dog-boarding',
});

export default function DogBoardingPage() {
  const checked = formatDaycareDate(dogDaycareVerifiedDate);

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <JsonLd
          data={itemListJsonLd(
            'Dog boarding in Westchester and Fairfield County',
            boarding.map((b) => ({ name: b.name, path: dogDaycareItemPath(b) })),
          )}
        />
        <Breadcrumbs
          path="/dog-boarding"
          className="mb-6"
          items={[
            { name: 'Home', href: '/' },
            { name: 'Dog daycare', href: '/dog-daycare' },
            { name: 'Dog boarding' },
          ]}
        />

        <h1 className="font-display text-4xl font-bold tracking-tight text-pine-950 sm:text-5xl">
          Dog boarding in Westchester and Fairfield County
        </h1>
        <p className="mt-4 text-lg text-ink-700">
          {boarding.length} places that offer overnight boarding, with phone numbers and rules from each business.
          Checked {checked}. Many ask for a daycare day or orientation visit before the first overnight stay.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <Link
            href="/dog-daycare/westchester"
            className="rounded-xl border border-pine-200 bg-white p-5 shadow-1 transition-colors hover:border-pine-400"
          >
            <h2 className="font-semibold text-pine-950">Westchester County, NY</h2>
            <p className="mt-2 text-sm text-ink-700">{westchester.length} boarding listings.</p>
          </Link>
          <Link
            href="/dog-daycare/fairfield-county"
            className="rounded-xl border border-pine-200 bg-white p-5 shadow-1 transition-colors hover:border-pine-400"
          >
            <h2 className="font-semibold text-pine-950">Fairfield County, CT</h2>
            <p className="mt-2 text-sm text-ink-700">{fairfield.length} boarding listings.</p>
          </Link>
        </div>

        <div className="mt-12 space-y-10">
          {byTown.map(({ town, businesses }) => (
            <section key={town} aria-labelledby={`boarding-${town.replace(/\s+/g, '-').toLowerCase()}`}>
              <h2
                id={`boarding-${town.replace(/\s+/g, '-').toLowerCase()}`}
                className="font-display text-2xl font-bold text-pine-950"
              >
                {town}
              </h2>
              <ul className="mt-4 grid gap-4 md:grid-cols-2">
                {businesses.map((b) => (
                  <li key={b.id}>
                    <GroomerListingCard
                      place={toDirectoryPlace(b)}
                      hoursLabel={typeStatusLabel(b)}
                      hasDetailPage={b.has_detail_page}
                      officialUrl={b.official_source_url}
                      websiteLabel="Website"
                      callForAddress={!b.address && !b.is_mobile}
                    />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="mt-14">
          <DaycareGuidance sections={['boarding']} />
        </div>

        <div className="mt-14">
          <SponsorBlock layout="wide" audience="local" category="daycare" />
        </div>

        <p className="mt-12 text-sm text-ink-700">
          See the full{' '}
          <Link href="/dog-daycare" className="font-semibold text-pine-800 hover:underline">
            dog daycare directory
          </Link>
          ,{' '}
          <Link href="/dog-training" className="font-semibold text-pine-800 hover:underline">
            dog training
          </Link>
          , or browse{' '}
          <Link href="/dog-daycare/westchester" className="font-semibold text-pine-800 hover:underline">
            Westchester
          </Link>{' '}
          and{' '}
          <Link href="/dog-daycare/fairfield-county" className="font-semibold text-pine-800 hover:underline">
            Fairfield County
          </Link>{' '}
          ({dogDaycareByRegion('westchester').length + dogDaycareByRegion('fairfield').length} total listings).
        </p>
      </div>
    </div>
  );
}
