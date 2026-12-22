import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import { fitDescriptionVariants, fitTitle, itemListJsonLd, pageMeta } from '@/lib/seo';
import {
  licensePath,
  licensesByCounty,
  statewideLicenseNotes,
} from '@/lib/dogLicenses';

const towns = licensesByCounty('Westchester');

export const metadata: Metadata = pageMeta({
  title: fitTitle(['Dog License Westchester County NY']),
  description: fitDescriptionVariants([
    [
      [
        `Dog license fees by town in Westchester County NY. Spayed or neutered and intact fees, renewal timing, rabies proof, and city or town clerk links.`,
      ],
      [`Covers ${towns.map((t) => t.name).join(', ')}.`],
    ],
  ]),
  path: '/dog-licenses/westchester',
});

export default function WestchesterLicensesHubPage() {
  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <JsonLd
          data={itemListJsonLd(
            'Dog licenses in Westchester County NY',
            towns.map((t) => ({ name: `Dog license ${t.name}`, path: licensePath(t.slug) })),
          )}
        />
        <Breadcrumbs
          path="/dog-licenses/westchester"
          className="mb-6"
          items={[
            { name: 'Home', href: '/' },
            { name: 'Dog licenses', href: '/dog-licenses' },
            { name: 'Westchester' },
          ]}
        />

        <h1 className="font-display text-4xl font-bold tracking-tight text-pine-950 sm:text-5xl">
          Dog license Westchester County NY
        </h1>
        <p className="mt-4 text-lg text-ink-700">{statewideLicenseNotes.NY}</p>
        <p className="mt-3 text-sm text-ink-700">
          Each listing links to its official clerk source. Confirm fees before you pay.
        </p>

        <ul className="mt-8 space-y-6">
          {towns.map((t) => (
            <li key={t.slug} className="border-b border-ink-100 pb-6">
              <h2 className="text-xl font-bold text-pine-950">
                <Link href={licensePath(t.slug)} className="hover:underline">
                  Dog license {t.name} NY
                </Link>
              </h2>
              <p className="mt-2 text-sm text-ink-700">Spayed or neutered: {t.fee_altered}</p>
              <p className="text-sm text-ink-700">Intact: {t.fee_intact}</p>
              <p className="mt-2 text-sm text-ink-600">{t.renewal_timing}</p>
            </li>
          ))}
        </ul>

        <p className="mt-12 text-sm text-ink-700">
          Also see{' '}
          <Link href="/dog-licenses/fairfield-county" className="font-semibold text-pine-800 hover:underline">
            Fairfield County dog licenses
          </Link>{' '}
          and{' '}
          <Link href="/westchester" className="font-semibold text-pine-800 hover:underline">
            Westchester dog runs
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
