import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import { fitDescriptionVariants, fitTitle, itemListJsonLd, pageMeta } from '@/lib/seo';
import {
  allTrails,
  formatCheckedDate,
  trailHubPath,
  trailPath,
  trailsByRegion,
  trailsVerifiedDate,
} from '@/lib/trails';

export const metadata: Metadata = pageMeta({
  title: fitTitle(['Dog Friendly Trails Near Westchester and NYC']),
  description: fitDescriptionVariants([
    [
      [
        `Dog friendly trails and hikes in Westchester County, Fairfield County, and NYC. Length, leash rules, parking, and official sources for ${allTrails.length} verified places.`,
      ],
      ['Open a county hub for local walks near you.'],
    ],
  ]),
  path: '/trails',
});

function TrailList({ trails }: { trails: typeof allTrails }) {
  return (
    <ul className="mt-4 space-y-3">
      {trails.map((t) => (
        <li key={t.id} className="border-b border-ink-100 pb-3 last:border-0">
          <Link href={trailPath(t.slug)} className="font-semibold text-pine-800 hover:underline">
            {t.name}
          </Link>
          <p className="mt-1 text-sm text-ink-700">
            {t.town}
            {t.state ? `, ${t.state}` : ''}
            {t.length ? ` · ${t.length}` : ''}
            {t.difficulty ? ` · ${t.difficulty}` : ''}
          </p>
          <p className="mt-1 text-sm text-ink-600 line-clamp-2">{t.summary || t.leash_rule}</p>
        </li>
      ))}
    </ul>
  );
}

export default function TrailsPage() {
  const westchester = trailsByRegion('westchester');
  const fairfield = trailsByRegion('fairfield');
  const nyc = trailsByRegion('nyc');

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <JsonLd
          data={itemListJsonLd(
            'Dog friendly trails in Westchester, Fairfield, and NYC',
            allTrails.map((t) => ({ name: t.name, path: trailPath(t.slug) })),
          )}
        />
        <Breadcrumbs
          path="/trails"
          className="mb-6"
          items={[{ name: 'Home', href: '/' }, { name: 'Trails' }]}
        />

        <h1 className="font-display text-4xl font-bold tracking-tight text-pine-950 sm:text-5xl">
          Dog friendly trails near Westchester and NYC
        </h1>
        <p className="mt-4 text-lg text-ink-700">
          Walks and hikes where dogs are welcome under posted leash rules. We list Westchester and
          Fairfield County first, then a few NYC paths. Facts come from county, state, town, and land
          trust pages. Last checked {formatCheckedDate(trailsVerifiedDate)}.
        </p>

        <div className="mt-8 flex flex-wrap gap-3 text-sm">
          <Link
            href={trailHubPath('westchester')}
            className="rounded-md bg-pine-800 px-4 py-2 font-semibold text-cream hover:bg-pine-700"
          >
            Westchester trails
          </Link>
          <Link
            href={trailHubPath('fairfield')}
            className="rounded-md border border-pine-800 px-4 py-2 font-semibold text-pine-900 hover:bg-pine-50"
          >
            Fairfield County trails
          </Link>
          <Link
            href="/swimming"
            className="rounded-md border border-pine-800 px-4 py-2 font-semibold text-pine-900 hover:bg-pine-50"
          >
            Dog beaches and swimming
          </Link>
          <Link
            href="/dog-licenses"
            className="rounded-md border border-pine-800 px-4 py-2 font-semibold text-pine-900 hover:bg-pine-50"
          >
            Dog licenses by town
          </Link>
        </div>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-pine-950">
            Dog friendly trails in Westchester NY
          </h2>
          <p className="mt-2 text-ink-700">
            {westchester.length} county parks, trailways, and preserves where leashed dogs are allowed
            under Westchester County Parks rules. See the{' '}
            <Link href={trailHubPath('westchester')} className="font-semibold text-pine-800 hover:underline">
              Westchester trails hub
            </Link>{' '}
            for the full list and county leash policy.
          </p>
          <TrailList trails={westchester} />
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-pine-950">
            Dog friendly trails in Fairfield County CT
          </h2>
          <p className="mt-2 text-ink-700">
            {fairfield.length} state parks, town parks, and land trust preserves with confirmed dog
            policies. Open the{' '}
            <Link href={trailHubPath('fairfield')} className="font-semibold text-pine-800 hover:underline">
              Fairfield County trails hub
            </Link>{' '}
            for CT DEEP leash rules and each official source.
          </p>
          <TrailList trails={fairfield} />
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-pine-950">Dog friendly trails in NYC</h2>
          <p className="mt-2 text-ink-700">
            {nyc.length} city trails we already cover. Pair a hike with a fenced run from the{' '}
            <Link href="/parks" className="font-semibold text-pine-800 hover:underline">
              NYC dog parks directory
            </Link>
            .
          </p>
          <TrailList trails={nyc} />
        </section>

        <p className="mt-12 text-sm text-ink-600">
          Looking for a fenced run instead? See{' '}
          <Link href="/westchester" className="font-semibold text-pine-800 hover:underline">
            Westchester dog runs
          </Link>{' '}
          and the{' '}
          <Link href="/fairfield-county" className="font-semibold text-pine-800 hover:underline">
            Fairfield County guide
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
