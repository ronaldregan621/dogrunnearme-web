import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import { fitDescriptionVariants, fitTitle, itemListJsonLd, pageMeta } from '@/lib/seo';
import { formatSwimCheckedDate, swimByRegion, swimPath } from '@/lib/swimming';

const spots = swimByRegion('fairfield');

export const metadata: Metadata = pageMeta({
  title: fitTitle(['Dog Friendly Beaches Fairfield County CT']),
  description: fitDescriptionVariants([
    [
      [
        `Dog friendly beaches in Fairfield County CT. Seasonal windows for Greenwich, Westport, Fairfield and nearby towns, with leash rules, permits, and official sources.`,
      ],
      [`${spots.length} verified beach listings in this guide.`],
    ],
  ]),
  path: '/swimming/fairfield-county',
});

export default function FairfieldSwimmingHubPage() {
  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <JsonLd
          data={itemListJsonLd(
            'Dog friendly beaches in Fairfield County CT',
            spots.map((s) => ({ name: s.name, path: swimPath(s.slug) })),
          )}
        />
        <Breadcrumbs
          path="/swimming/fairfield-county"
          className="mb-6"
          items={[
            { name: 'Home', href: '/' },
            { name: 'Swimming', href: '/swimming' },
            { name: 'Fairfield County' },
          ]}
        />

        <h1 className="font-display text-4xl font-bold tracking-tight text-pine-950 sm:text-5xl">
          Dog friendly beaches in Fairfield County
        </h1>
        <p className="mt-4 rounded-md border border-sun-300 bg-sun-50 px-4 py-3 text-ink-800">
          Sand access only on these Fairfield County listings. Official pages do not confirm that dogs
          can swim here.
        </p>
        <p className="mt-4 text-lg text-ink-700">
          {spots.length} town beaches with published seasonal dog rules. Many spots allow dogs on the
          sand in the off season and ban them in summer.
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
                {s.town}, CT
                {s.seasonal_dates ? ` · ${s.seasonal_dates}` : ''}
              </p>
              <p className="mt-2 text-ink-700">{s.summary}</p>
              {s.resident_or_permit ? (
                <p className="mt-2 text-sm text-ink-600">Access: {s.resident_or_permit}</p>
              ) : null}
              {s.water_access ? <p className="mt-1 text-sm text-ink-600">{s.water_access}</p> : null}
              {s.checked_date ? (
                <p className="mt-2 text-xs text-ink-500">Checked {formatSwimCheckedDate(s.checked_date)}</p>
              ) : null}
            </li>
          ))}
        </ul>

        <p className="mt-12 text-sm text-ink-700">
          Also see{' '}
          <Link href="/swimming/westchester" className="font-semibold text-pine-800 hover:underline">
            Westchester dog beaches
          </Link>
          ,{' '}
          <Link href="/trails/fairfield-county" className="font-semibold text-pine-800 hover:underline">
            Fairfield County trails
          </Link>
          , and{' '}
          <Link href="/dog-licenses/fairfield-county" className="font-semibold text-pine-800 hover:underline">
            Fairfield dog licenses
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
