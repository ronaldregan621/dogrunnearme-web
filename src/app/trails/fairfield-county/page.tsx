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

const trails = trailsByRegion('fairfield');

export const metadata: Metadata = pageMeta({
  title: fitTitle(['Dog Friendly Trails Fairfield County CT']),
  description: fitDescriptionVariants([
    [
      [
        `Dog friendly trails and hikes in Fairfield County CT. ${trails.length} state parks, town parks, and preserves with leash rules and official source links.`,
      ],
      ['CT DEEP allows leashed pets in most state parks and forests.'],
    ],
  ]),
  path: '/trails/fairfield-county',
});

export default function FairfieldTrailsHubPage() {
  const policy = trailCountyPolicyNotes.connecticut_state_parks;
  const policyUrl = trailCountyPolicyUrls.connecticut_state_parks;

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <JsonLd
          data={itemListJsonLd(
            'Dog friendly trails in Fairfield County CT',
            trails.map((t) => ({ name: t.name, path: trailPath(t.slug) })),
          )}
        />
        <Breadcrumbs
          path="/trails/fairfield-county"
          className="mb-6"
          items={[
            { name: 'Home', href: '/' },
            { name: 'Trails', href: '/trails' },
            { name: 'Fairfield County' },
          ]}
        />

        <h1 className="font-display text-4xl font-bold tracking-tight text-pine-950 sm:text-5xl">
          Dog friendly trails in Fairfield County CT
        </h1>
        <p className="mt-4 text-lg text-ink-700">
          {trails.length} verified walks and hikes where dogs are allowed under posted rules. Fees,
          hours, and leash lengths come from CT DEEP, town parks, and land trust pages only.
        </p>

        {policy ? (
          <div className="mt-8 rounded-md border border-pine-200 bg-white p-5 text-ink-800">
            <h2 className="font-semibold text-pine-950">Connecticut state park pet policy</h2>
            <p className="mt-2 text-sm leading-relaxed">{policy}</p>
            {policyUrl ? (
              <p className="mt-3 text-sm">
                <a href={policyUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-pine-800 hover:underline">
                  CT DEEP state parks pet policy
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
                {t.town}, CT
                {t.length ? ` · ${t.length}` : ''}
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
            <Link href="/trails/westchester" className="font-semibold text-pine-800 hover:underline">
              dog friendly trails in Westchester
            </Link>
            ,{' '}
            <Link href="/swimming/fairfield-county" className="font-semibold text-pine-800 hover:underline">
              Fairfield County dog beaches
            </Link>
            , and the{' '}
            <Link href="/fairfield-county" className="font-semibold text-pine-800 hover:underline">
              Fairfield County dog parks guide
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
