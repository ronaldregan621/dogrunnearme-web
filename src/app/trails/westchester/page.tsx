import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import { fitDescriptionVariants, fitTitle, itemListJsonLd, pageMeta } from '@/lib/seo';
import {
  formatCheckedDate,
  trailCountyPolicyNotes,
  trailCountyPolicyUrls,
  trailPath,
  trailsByRegion,
} from '@/lib/trails';

const trails = trailsByRegion('westchester');

export const metadata: Metadata = pageMeta({
  title: fitTitle(['Dog Friendly Trails Westchester NY']),
  description: fitDescriptionVariants([
    [
      [
        `Dog friendly trails and hikes in Westchester County NY. ${trails.length} parks and trailways with leash rules, parking notes, and links to official county sources.`,
      ],
      ['Dogs must stay leashed in most county parks.'],
    ],
  ]),
  path: '/trails/westchester',
});

export default function WestchesterTrailsHubPage() {
  const policy = trailCountyPolicyNotes.westchester;
  const policyUrl = trailCountyPolicyUrls.westchester;

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <JsonLd
          data={itemListJsonLd(
            'Dog friendly trails in Westchester County NY',
            trails.map((t) => ({ name: t.name, path: trailPath(t.slug) })),
          )}
        />
        <Breadcrumbs
          path="/trails/westchester"
          className="mb-6"
          items={[
            { name: 'Home', href: '/' },
            { name: 'Trails', href: '/trails' },
            { name: 'Westchester' },
          ]}
        />

        <h1 className="font-display text-4xl font-bold tracking-tight text-pine-950 sm:text-5xl">
          Dog friendly trails in Westchester NY
        </h1>
        <p className="mt-4 text-lg text-ink-700">
          {trails.length} places for dog friendly hikes and walks in Westchester County. Each listing
          links to its official source. Confirm details before you go.
        </p>

        {policy ? (
          <div className="mt-8 rounded-md border border-pine-200 bg-white p-5 text-ink-800">
            <h2 className="font-semibold text-pine-950">County leash policy</h2>
            <p className="mt-2 text-sm leading-relaxed">{policy}</p>
            {policyUrl ? (
              <p className="mt-3 text-sm">
                <a href={policyUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-pine-800 hover:underline">
                  Westchester County Parks overview
                </a>
              </p>
            ) : null}
          </div>
        ) : null}

        <ul className="mt-10 space-y-6">
          {trails.map((t) => (
            <li key={t.id} className="border-b border-ink-100 pb-6">
              <h2 className="text-xl font-bold text-pine-950">
                <Link href={trailPath(t.slug)} className="hover:underline">
                  {t.name}
                </Link>
              </h2>
              <p className="mt-1 text-sm text-ink-600">
                {t.town}
                {t.length ? ` · ${t.length}` : ''}
                {t.difficulty ? ` · ${t.difficulty}` : ''}
              </p>
              <p className="mt-2 text-ink-700">{t.summary}</p>
              <p className="mt-2 text-sm text-ink-600">Leash: {t.leash_rule}</p>
              {t.parking ? <p className="mt-1 text-sm text-ink-600">Parking: {t.parking}</p> : null}
              {t.checked_date ? (
                <p className="mt-2 text-xs text-ink-500">Checked {formatCheckedDate(t.checked_date)}</p>
              ) : null}
            </li>
          ))}
        </ul>

        <div className="mt-12 space-y-2 text-sm text-ink-700">
          <p>
            Also see{' '}
            <Link href="/trails/fairfield-county" className="font-semibold text-pine-800 hover:underline">
              dog friendly trails in Fairfield County
            </Link>
            ,{' '}
            <Link href="/swimming/westchester" className="font-semibold text-pine-800 hover:underline">
              Westchester dog beaches
            </Link>
            , and{' '}
            <Link href="/westchester" className="font-semibold text-pine-800 hover:underline">
              Westchester dog runs
            </Link>
            , and{' '}
            <Link href="/emergency-vets/westchester" className="font-semibold text-pine-800 hover:underline">
              emergency vets in Westchester
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
