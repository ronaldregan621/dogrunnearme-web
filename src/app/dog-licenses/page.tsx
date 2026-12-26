import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import { fitDescriptionVariants, fitTitle, itemListJsonLd, pageMeta } from '@/lib/seo';
import {
  allLicenseTowns,
  formatLicenseDate,
  licenseHubPath,
  licensePath,
  licensesByCounty,
  licensesVerifiedDate,
  statewideLicenseNotes,
} from '@/lib/dogLicenses';

export const metadata: Metadata = pageMeta({
  title: fitTitle(['Dog License Westchester and Fairfield']),
  description: fitDescriptionVariants([
    [
      [
        `Dog license fees and renewal rules by town for Westchester County NY and Fairfield County CT. Spayed or neutered vs intact fees, rabies proof, and town clerk links.`,
      ],
      [`${allLicenseTowns.length} towns verified from official clerk pages.`],
    ],
  ]),
  path: '/dog-licenses',
});

export default function DogLicensesHubPage() {
  const westchester = licensesByCounty('Westchester');
  const fairfield = licensesByCounty('Fairfield');

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <JsonLd
          data={itemListJsonLd(
            'Dog licenses by town in Westchester and Fairfield',
            allLicenseTowns.map((t) => ({ name: `Dog license in ${t.name}`, path: licensePath(t.slug) })),
          )}
        />
        <Breadcrumbs
          path="/dog-licenses"
          className="mb-6"
          items={[{ name: 'Home', href: '/' }, { name: 'Dog licenses' }]}
        />

        <h1 className="font-display text-4xl font-bold tracking-tight text-pine-950 sm:text-5xl">
          Dog licenses in Westchester and Fairfield County
        </h1>
        <p className="mt-4 text-lg text-ink-700">
          Fees for spayed or neutered and intact dogs, renewal timing, how to apply, and the town
          clerk link. Last checked {formatLicenseDate(licensesVerifiedDate)}. Each listing links to
          its official source. Confirm fees before you pay.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <div className="rounded-md border border-pine-200 bg-white p-5">
            <h2 className="font-semibold text-pine-950">New York statewide note</h2>
            <p className="mt-2 text-sm text-ink-700">{statewideLicenseNotes.NY}</p>
            <Link
              href={licenseHubPath('Westchester')}
              className="mt-3 inline-block text-sm font-semibold text-pine-800 hover:underline"
            >
              Westchester town licenses
            </Link>
          </div>
          <div className="rounded-md border border-pine-200 bg-white p-5">
            <h2 className="font-semibold text-pine-950">Connecticut statewide note</h2>
            <p className="mt-2 text-sm text-ink-700">{statewideLicenseNotes.CT}</p>
            <Link
              href={licenseHubPath('Fairfield')}
              className="mt-3 inline-block text-sm font-semibold text-pine-800 hover:underline"
            >
              Fairfield County town licenses
            </Link>
          </div>
        </div>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-pine-950">
            Dog license Westchester County NY
          </h2>
          <ul className="mt-4 space-y-3">
            {westchester.map((t) => (
              <li key={t.slug}>
                <Link href={licensePath(t.slug)} className="font-semibold text-pine-800 hover:underline">
                  Dog license {t.name} NY
                </Link>
                <p className="text-sm text-ink-600">
                  Spayed or neutered: {t.fee_altered} Intact: {t.fee_intact}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-pine-950">
            Dog license Fairfield County CT
          </h2>
          <ul className="mt-4 space-y-3">
            {fairfield.map((t) => (
              <li key={t.slug}>
                <Link href={licensePath(t.slug)} className="font-semibold text-pine-800 hover:underline">
                  Dog license {t.name} CT
                </Link>
                <p className="text-sm text-ink-600">
                  Spayed or neutered: {t.fee_altered} Intact: {t.fee_intact}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-12 text-sm text-ink-700">
          Need a rabies certificate before you license? See{' '}
          <Link href="/low-cost-vets" className="font-semibold text-pine-800 hover:underline">
            low cost rabies and vaccine clinics
          </Link>
          . After you license, find a run on{' '}
          <Link href="/westchester" className="font-semibold text-pine-800 hover:underline">
            Westchester dog runs
          </Link>{' '}
          or a walk on{' '}
          <Link href="/trails" className="font-semibold text-pine-800 hover:underline">
            dog friendly trails
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
