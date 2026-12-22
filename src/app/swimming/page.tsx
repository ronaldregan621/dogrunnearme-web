import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import { fitDescriptionVariants, fitTitle, itemListJsonLd, pageMeta } from '@/lib/seo';
import {
  allSwimSpots,
  formatSwimCheckedDate,
  swimByRegion,
  swimHubPath,
  swimPath,
  swimmingVerifiedDate,
} from '@/lib/swimming';

export const metadata: Metadata = pageMeta({
  title: fitTitle(['Dog Friendly Beaches Near Westchester and CT']),
  description: fitDescriptionVariants([
    [
      [
        `Dog friendly beaches and swimming spots in Westchester NY, Fairfield County CT, and NYC. Seasons, leash rules, permits, and official sources for ${allSwimSpots.length} places.`,
      ],
      ['We say plainly when sand access is allowed but water entry is not confirmed.'],
    ],
  ]),
  path: '/swimming',
});

function SpotList({ spots }: { spots: typeof allSwimSpots }) {
  return (
    <ul className="mt-4 space-y-3">
      {spots.map((s) => (
        <li key={s.id} className="border-b border-ink-100 pb-3 last:border-0">
          <Link href={swimPath(s.slug)} className="font-semibold text-pine-800 hover:underline">
            {s.name}
          </Link>
          <p className="mt-1 text-sm text-ink-700">
            {s.town}
            {s.state ? `, ${s.state}` : ''}
            {s.type ? ` · ${s.type}` : ''}
            {s.seasonal_dates ? ` · ${s.seasonal_dates}` : ''}
          </p>
          <p className="mt-1 text-sm text-ink-600 line-clamp-2">{s.summary || s.water_access}</p>
        </li>
      ))}
    </ul>
  );
}

export default function SwimmingPage() {
  const westchester = swimByRegion('westchester');
  const fairfield = swimByRegion('fairfield');
  const nyc = swimByRegion('nyc');

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <JsonLd
          data={itemListJsonLd(
            'Dog friendly beaches and swimming spots',
            allSwimSpots.map((s) => ({ name: s.name, path: swimPath(s.slug) })),
          )}
        />
        <Breadcrumbs
          path="/swimming"
          className="mb-6"
          items={[{ name: 'Home', href: '/' }, { name: 'Swimming' }]}
        />

        <h1 className="font-display text-4xl font-bold tracking-tight text-pine-950 sm:text-5xl">
          Dog friendly beaches near Westchester and Fairfield
        </h1>
        <p className="mt-4 rounded-md border border-sun-300 bg-sun-50 px-4 py-3 text-ink-800">
          Sand access only on these listings. Official pages do not confirm that dogs can swim at any
          of these beaches.
        </p>
        <p className="mt-4 text-lg text-ink-700">
          Seasonal dog beaches and shoreline access where towns publish clear rules. Last checked{' '}
          {formatSwimCheckedDate(swimmingVerifiedDate)}.
        </p>

        <div className="mt-8 flex flex-wrap gap-3 text-sm">
          <Link
            href={swimHubPath('westchester')}
            className="rounded-md bg-pine-800 px-4 py-2 font-semibold text-cream hover:bg-pine-700"
          >
            Westchester dog beaches
          </Link>
          <Link
            href={swimHubPath('fairfield')}
            className="rounded-md border border-pine-800 px-4 py-2 font-semibold text-pine-900 hover:bg-pine-50"
          >
            Fairfield County dog beaches
          </Link>
          <Link
            href="/trails"
            className="rounded-md border border-pine-800 px-4 py-2 font-semibold text-pine-900 hover:bg-pine-50"
          >
            Dog friendly trails
          </Link>
        </div>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-pine-950">
            Dog friendly beaches in Westchester
          </h2>
          <p className="mt-2 text-ink-700">
            {westchester.length} verified listing
            {westchester.length === 1 ? '' : 's'}. Many county swimming beaches are for people only;
            we only list places with a published dog beach or shoreline window.
          </p>
          <SpotList spots={westchester} />
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-pine-950">
            Dog friendly beaches in Fairfield County
          </h2>
          <p className="mt-2 text-ink-700">
            {fairfield.length} town beaches with confirmed seasonal dog rules. Open the{' '}
            <Link href={swimHubPath('fairfield')} className="font-semibold text-pine-800 hover:underline">
              Fairfield County dog beaches hub
            </Link>{' '}
            for resident passes, leash rules, and sand versus water notes.
          </p>
          <SpotList spots={fairfield} />
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-pine-950">Dog swimming near NYC</h2>
          <p className="mt-2 text-ink-700">
            {nyc.length} spots from our NYC directory, including Prospect Park Dog Beach.
          </p>
          <SpotList spots={nyc} />
        </section>

        <p className="mt-12 text-sm text-ink-600">
          Need a land based run? See{' '}
          <Link href="/westchester" className="font-semibold text-pine-800 hover:underline">
            Westchester dog runs
          </Link>{' '}
          or the{' '}
          <Link href="/fairfield-county" className="font-semibold text-pine-800 hover:underline">
            Fairfield County guide
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
