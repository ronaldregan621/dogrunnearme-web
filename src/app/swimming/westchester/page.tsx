import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import { fitDescriptionVariants, fitTitle, itemListJsonLd, pageMeta } from '@/lib/seo';
import { formatSwimCheckedDate, swimByRegion, swimPath } from '@/lib/swimming';

const spots = swimByRegion('westchester');

export const metadata: Metadata = pageMeta({
  title: fitTitle(['Dog Friendly Beaches Westchester NY']),
  description: fitDescriptionVariants([
    [
      [
        `Dog friendly beaches in Westchester County NY. Seasonal dates, leash rules, parking notes, and official sources. We say when sand is allowed but swimming is not confirmed.`,
      ],
      [`${spots.length} verified listing${spots.length === 1 ? '' : 's'} in this first batch.`],
    ],
  ]),
  path: '/swimming/westchester',
});

export default function WestchesterSwimmingHubPage() {
  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <JsonLd
          data={itemListJsonLd(
            'Dog friendly beaches in Westchester County NY',
            spots.map((s) => ({ name: s.name, path: swimPath(s.slug) })),
          )}
        />
        <Breadcrumbs
          path="/swimming/westchester"
          className="mb-6"
          items={[
            { name: 'Home', href: '/' },
            { name: 'Swimming', href: '/swimming' },
            { name: 'Westchester' },
          ]}
        />

        <h1 className="font-display text-4xl font-bold tracking-tight text-pine-950 sm:text-5xl">
          Dog friendly beaches in Westchester
        </h1>
        <p className="mt-4 rounded-md border border-sun-300 bg-sun-50 px-4 py-3 text-ink-800">
          Sand access only on these Westchester listings. Official pages do not confirm that dogs can
          swim here.
        </p>
        <p className="mt-4 text-lg text-ink-700">
          Verified dog beach and shoreline listings in Westchester County. Places without a clear
          official dog on beach policy stay off this list. Larchmont Manor Park requires dogs on
          leash and is not shown as an off leash beach.
        </p>

        <ul className="mt-10 space-y-6">
          {spots.map((s) => (
            <li key={s.id} className="border-b border-ink-100 pb-6">
              <h2 className="text-xl font-bold text-pine-950">
                <Link href={swimPath(s.slug)} className="hover:underline">
                  {s.name}
                </Link>
              </h2>
              <p className="mt-1 text-sm text-ink-600">
                {s.town}, NY
                {s.seasonal_dates ? ` · ${s.seasonal_dates}` : ''}
              </p>
              <p className="mt-2 text-ink-700">{s.summary}</p>
              {s.water_access ? <p className="mt-2 text-sm text-ink-600">{s.water_access}</p> : null}
              {s.checked_date ? (
                <p className="mt-2 text-xs text-ink-500">Checked {formatSwimCheckedDate(s.checked_date)}</p>
              ) : null}
            </li>
          ))}
        </ul>

        <p className="mt-12 text-sm text-ink-700">
          More options in{' '}
          <Link href="/swimming/fairfield-county" className="font-semibold text-pine-800 hover:underline">
            Fairfield County dog beaches
          </Link>
          , plus{' '}
          <Link href="/trails/westchester" className="font-semibold text-pine-800 hover:underline">
            Westchester trails
          </Link>{' '}
          and{' '}
          <Link href="/westchester/seasonal-conditions" className="font-semibold text-pine-800 hover:underline">
            seasonal conditions
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
