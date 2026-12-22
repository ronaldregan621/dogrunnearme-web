import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import SponsorBlock from '@/components/westchester/SponsorBlock';
import GroomerListingCard from '@/components/directory/GroomerListingCard';
import GroomingGuidance from '@/components/directory/GroomingGuidance';
import { fitDescriptionVariants, fitTitle, itemListJsonLd, pageMeta } from '@/lib/seo';
import {
  dogGroomerItemPath,
  dogGroomersVerifiedDate,
  formatGroomerDate,
  selfServeWashes,
  sortDogGroomers,
  toDirectoryPlace,
  typeStatusLabel,
} from '@/lib/dogGroomers';


const washes = sortDogGroomers(selfServeWashes());
const westchester = washes.filter((b) => b.region === 'westchester');
const fairfield = washes.filter((b) => b.region === 'fairfield');

export const metadata: Metadata = pageMeta({
  title: fitTitle(['Self Serve Dog Wash Westchester and Fairfield', 'Self Serve Dog Wash Near Me']),
  description: fitDescriptionVariants([
    [
      [
        'Self serve dog wash locations in Westchester County NY and Fairfield County CT.',
      ],
      [
        'Phone numbers, hours, and addresses from each shop.',
        'Call ahead if you want to check wash hours.',
        'Find a wash near your town.',
      ],
    ],
  ]),
  path: '/self-serve-dog-wash',
});

export default function SelfServeDogWashPage() {
  const checked = formatGroomerDate(dogGroomersVerifiedDate);

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <JsonLd
          data={itemListJsonLd(
            'Self serve dog wash locations in Westchester and Fairfield County',
            washes.map((b) => ({ name: b.name, path: dogGroomerItemPath(b) })),
          )}
        />
        <Breadcrumbs
          path="/self-serve-dog-wash"
          className="mb-6"
          items={[
            { name: 'Home', href: '/' },
            { name: 'Dog groomers', href: '/dog-groomers' },
            { name: 'Self serve dog wash' },
          ]}
        />

        <h1 className="font-display text-4xl font-bold tracking-tight text-pine-950 sm:text-5xl">
          Self serve dog wash near Westchester and Fairfield
        </h1>
        <p className="mt-4 text-lg text-ink-700">
          {washes.length} places where you can wash your dog yourself, with phone numbers and hours from each shop.
          Checked {checked}.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <Link
            href="/dog-groomers/westchester"
            className="rounded-xl border border-pine-200 bg-white p-5 shadow-1 transition-colors hover:border-pine-400"
          >
            <h2 className="font-semibold text-pine-950">Westchester County, NY</h2>
            <p className="mt-2 text-sm text-ink-700">{westchester.length} self serve washes listed.</p>
          </Link>
          <Link
            href="/dog-groomers/fairfield-county"
            className="rounded-xl border border-pine-200 bg-white p-5 shadow-1 transition-colors hover:border-pine-400"
          >
            <h2 className="font-semibold text-pine-950">Fairfield County, CT</h2>
            <p className="mt-2 text-sm text-ink-700">{fairfield.length} self serve washes listed.</p>
          </Link>
        </div>

        <div className="mt-12">
          <h2 className="font-display text-2xl font-bold text-pine-950">All self serve washes</h2>
          <ul className="mt-4 grid gap-4 md:grid-cols-2">
            {washes.map((b) => (
              <li key={b.id}>
                <GroomerListingCard
                  place={toDirectoryPlace(b)}
                  hoursLabel={typeStatusLabel(b)}
                  hasDetailPage={b.has_detail_page}
                  officialUrl={b.official_source_url}
                  callForAddress={!b.address && !b.is_mobile}
                />
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14">
          <GroomingGuidance />
        </div>

        <div className="mt-14">
          <SponsorBlock layout="wide" audience="local" category="groomer" />
        </div>

        <p className="mt-12 text-sm text-ink-700">
          Prefer a full groom? See the{' '}
          <Link href="/dog-groomers" className="font-semibold text-pine-800 hover:underline">
            dog groomers directory
          </Link>
          , or find a place to run at{' '}
          <Link href="/westchester" className="font-semibold text-pine-800 hover:underline">
            Westchester dog runs
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
