import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import SponsorBlock from '@/components/westchester/SponsorBlock';
import DaycareGuidance from '@/components/directory/DaycareGuidance';
import GroomerListingCard from '@/components/directory/GroomerListingCard';
import { fitDescriptionVariants, fitTitle, itemListJsonLd, pageMeta } from '@/lib/seo';
import {
  dogDaycareItemPath,
  dogDaycareVerifiedDate,
  formatDaycareDate,
  groupDaycareByTown,
  sortDogDaycare,
  toDirectoryPlace,
  trainingBusinesses,
  typeStatusLabel,
} from '@/lib/dogDaycare';

const training = sortDogDaycare(trainingBusinesses());
const westchester = training.filter((b) => b.region === 'westchester');
const fairfield = training.filter((b) => b.region === 'fairfield');
const byTown = groupDaycareByTown(training);

export const metadata: Metadata = pageMeta({
  title: fitTitle(['Dog Training in Westchester and Fairfield', 'Dog Trainers Westchester and Fairfield County']),
  description: fitDescriptionVariants([
    [
      [
        'Dog training in Westchester County NY and Fairfield County CT.',
      ],
      [
        'Compare in home trainers, facility classes, and board and train options.',
        'Call ahead to ask about methods and packages.',
        'Find a trainer near your town.',
      ],
    ],
  ]),
  path: '/dog-training',
});

export default function DogTrainingPage() {
  const checked = formatDaycareDate(dogDaycareVerifiedDate);

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <JsonLd
          data={itemListJsonLd(
            'Dog training in Westchester and Fairfield County',
            training.map((b) => ({ name: b.name, path: dogDaycareItemPath(b) })),
          )}
        />
        <Breadcrumbs
          path="/dog-training"
          className="mb-6"
          items={[
            { name: 'Home', href: '/' },
            { name: 'Dog daycare', href: '/dog-daycare' },
            { name: 'Dog training' },
          ]}
        />

        <h1 className="font-display text-4xl font-bold tracking-tight text-pine-950 sm:text-5xl">
          Dog training in Westchester and Fairfield County
        </h1>
        <p className="mt-4 text-lg text-ink-700">
          {training.length} trainers and facilities that offer training, from private in home sessions to group classes
          and board and train stays. Checked {checked}. Ask about methods, package length, and whether credentials are
          stated on the trainer site.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-pine-200 bg-white p-5 shadow-1">
            <h2 className="font-semibold text-pine-950">Westchester County, NY</h2>
            <p className="mt-2 text-sm text-ink-700">{westchester.length} training listings.</p>
          </div>
          <div className="rounded-xl border border-pine-200 bg-white p-5 shadow-1">
            <h2 className="font-semibold text-pine-950">Fairfield County, CT</h2>
            <p className="mt-2 text-sm text-ink-700">{fairfield.length} training listings.</p>
          </div>
        </div>

        <div className="mt-12 space-y-10">
          {byTown.map(({ town, businesses }) => (
            <section key={town} aria-labelledby={`training-${town.replace(/\s+/g, '-').toLowerCase()}`}>
              <h2
                id={`training-${town.replace(/\s+/g, '-').toLowerCase()}`}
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
          <DaycareGuidance sections={['training']} />
        </div>

        <div className="mt-14">
          <SponsorBlock layout="wide" audience="local" category="trainer" />
        </div>

        <p className="mt-12 text-sm text-ink-700">
          See the full{' '}
          <Link href="/dog-daycare" className="font-semibold text-pine-800 hover:underline">
            dog daycare directory
          </Link>
          ,{' '}
          <Link href="/dog-boarding" className="font-semibold text-pine-800 hover:underline">
            dog boarding
          </Link>
          , or{' '}
          <Link href="/dog-groomers" className="font-semibold text-pine-800 hover:underline">
            dog groomers
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
