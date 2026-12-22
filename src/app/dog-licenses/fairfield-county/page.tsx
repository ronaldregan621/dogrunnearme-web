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

const towns = licensesByCounty('Fairfield');

export const metadata: Metadata = pageMeta({
  title: fitTitle(['Dog License Fairfield County CT']),
  description: fitDescriptionVariants([
    [
      [
        `Dog license fees by town in Fairfield County CT. Spayed or neutered and intact fees, July 1 renewals, rabies proof, and town clerk links for Stamford, Greenwich, and more.`,
      ],
      [`Covers ${towns.map((t) => t.name).join(', ')}.`],
    ],
  ]),
  path: '/dog-licenses/fairfield-county',
});

export default function FairfieldLicensesHubPage() {
  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <JsonLd
          data={itemListJsonLd(
            'Dog licenses in Fairfield County CT',
            towns.map((t) => ({ name: `Dog license ${t.name}`, path: licensePath(t.slug) })),
          )}
        />
        <Breadcrumbs
          path="/dog-licenses/fairfield-county"
          className="mb-6"
          items={[
            { name: 'Home', href: '/' },
            { name: 'Dog licenses', href: '/dog-licenses' },
            { name: 'Fairfield County' },
          ]}
        />

        <h1 className="font-display text-4xl font-bold tracking-tight text-pine-950 sm:text-5xl">
          Dog license Fairfield County CT
        </h1>
        <p className="mt-4 text-lg text-ink-700">{statewideLicenseNotes.CT}</p>
        <p className="mt-3 text-sm text-ink-700">
          Each listing links to its official clerk source. Confirm fees before you pay.
        </p>

        <ul className="mt-8 space-y-6">
          {towns.map((t) => (
            <li key={t.slug} className="border-b border-ink-100 pb-6">
              <h2 className="text-xl font-bold text-pine-950">
                <Link href={licensePath(t.slug)} className="hover:underline">
                  Dog license {t.name} CT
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
          <Link href="/dog-licenses/westchester" className="font-semibold text-pine-800 hover:underline">
            Westchester dog licenses
          </Link>
          , the{' '}
          <Link href="/fairfield-county" className="font-semibold text-pine-800 hover:underline">
            Fairfield County parks guide
          </Link>
          , and{' '}
          <Link href="/swimming/fairfield-county" className="font-semibold text-pine-800 hover:underline">
            Fairfield dog beaches
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
