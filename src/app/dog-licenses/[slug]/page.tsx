import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import { fitDescriptionVariants, fitTitle, pageMeta } from '@/lib/seo';
import {
  allLicenseTowns,
  formatLicenseDate,
  getLicenseTown,
  licenseHubPath,
  licensePath,
  statewideLicenseRules,
  statewideLicenseSources,
} from '@/lib/dogLicenses';

type PageParams = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): PageParams[] {
  return allLicenseTowns.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const { slug } = await params;
  const town = getLicenseTown(slug);
  if (!town) return {};
  const stateLabel = town.state === 'NY' ? 'NY' : 'CT';
  const cores =
    town.slug === 'white-plains'
      ? ['Dog License White Plains NY', `Dog License Fees in ${town.name}`]
      : town.slug === 'stamford'
        ? ['Dog License Stamford CT', `Dog License Fees in ${town.name}`]
        : town.slug === 'greenwich'
          ? ['Dog License Greenwich CT', `Dog License Fees in ${town.name}`]
          : [`Dog License ${town.name} ${stateLabel}`, `${town.name} Dog License Fees`];
  return pageMeta({
    title: fitTitle(cores),
    description: fitDescriptionVariants([
      [
        [
          `Dog license in ${town.name}, ${stateLabel}. Spayed or neutered fee, intact fee, renewal timing, rabies proof, and the town clerk link.`,
        ],
        [town.fee_altered.slice(0, 70), 'Confirm current fees on the clerk page before you pay.'],
      ],
    ]),
    path: licensePath(town.slug),
  });
}

export default async function DogLicenseTownPage({ params }: { params: Promise<PageParams> }) {
  const { slug } = await params;
  const town = getLicenseTown(slug);
  if (!town) return notFound();

  const hub = licenseHubPath(town.county);
  const rules = town.state === 'NY' ? statewideLicenseRules.NY : statewideLicenseRules.CT;
  const sources = town.state === 'NY' ? statewideLicenseSources.NY : statewideLicenseSources.CT;
  const others = allLicenseTowns.filter((t) => t.slug !== town.slug && t.county === town.county).slice(0, 4);

  return (
    <div className="bg-cream py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          path={licensePath(town.slug)}
          className="mb-6"
          items={[
            { name: 'Home', href: '/' },
            { name: 'Dog licenses', href: '/dog-licenses' },
            { name: town.county, href: hub },
            { name: town.name },
          ]}
        />

        <h1 className="font-display text-4xl font-bold tracking-tight text-pine-950">
          Dog license {town.name} {town.state}
        </h1>
        <p className="mt-2 text-lg text-ink-700">
          {town.county} County · Fees and rules from {town.source_name}
        </p>

        <dl className="mt-8 space-y-6">
          <div>
            <dt className="text-sm font-semibold uppercase tracking-wide text-ink-500">
              Spayed or neutered fee
            </dt>
            <dd className="mt-1 text-ink-900">{town.fee_altered}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold uppercase tracking-wide text-ink-500">Intact fee</dt>
            <dd className="mt-1 text-ink-900">{town.fee_intact}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold uppercase tracking-wide text-ink-500">Renewal timing</dt>
            <dd className="mt-1 text-ink-900">{town.renewal_timing}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold uppercase tracking-wide text-ink-500">How to apply or renew</dt>
            <dd className="mt-1 text-ink-900">{town.how_to_apply}</dd>
          </div>
        </dl>

        {town.notes ? <p className="mt-6 text-sm text-ink-700">{town.notes}</p> : null}

        <div className="mt-8 border-t border-ink-100 pt-6 text-sm text-ink-700 space-y-2">
          <p>
            Town clerk:{' '}
            <a
              href={town.clerk_url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-pine-800 hover:underline"
            >
              {town.clerk_url.replace(/^https?:\/\//, '')}
            </a>
          </p>
          <p>Last checked {formatLicenseDate(town.checked_date)}. Confirm fees before you pay.</p>
        </div>

        <section className="mt-10">
          <h2 className="font-display text-2xl font-bold text-pine-950">
            {town.state === 'NY' ? 'New York' : 'Connecticut'} state rules
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-ink-800">
            {rules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-ink-700">
            Sources:{' '}
            {sources.map((s, i) => (
              <span key={s.url}>
                {i > 0 ? '; ' : ''}
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-pine-800 hover:underline"
                >
                  {s.label}
                </a>
              </span>
            ))}
            .
          </p>
        </section>

        <div className="mt-10 space-y-3 text-ink-800">
          <p>
            More towns on the{' '}
            <Link href={hub} className="font-semibold text-pine-800 hover:underline">
              {town.county} dog licenses hub
            </Link>
            .
          </p>
          {others.length > 0 ? (
            <p>
              Nearby:{' '}
              {others.map((t, i) => (
                <span key={t.slug}>
                  {i > 0 ? '; ' : ''}
                  <Link href={licensePath(t.slug)} className="font-semibold text-pine-800 hover:underline">
                    {t.name}
                  </Link>
                </span>
              ))}
              .
            </p>
          ) : null}
          <p>
            Find a place to walk after you renew:{' '}
            <Link href="/trails" className="font-semibold text-pine-800 hover:underline">
              dog friendly trails
            </Link>{' '}
            or{' '}
            <Link href="/westchester" className="font-semibold text-pine-800 hover:underline">
              Westchester dog runs
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
