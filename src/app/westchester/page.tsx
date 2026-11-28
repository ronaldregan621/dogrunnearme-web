import type { Metadata } from 'next';
import Link from 'next/link';
import {
  SITE_URL,
  allRuns,
  countsByStatus,
  formatDate,
  listedRuns,
  marketVerifiedDate,
  runsInTown,
  townPath,
  towns,
} from '@/lib/westchester';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import RunCard from '@/components/westchester/RunCard';
import RunIllustration from '@/components/westchester/RunIllustration';

const counts = countsByStatus(listedRuns);
const listedTownNames = Array.from(new Set(listedRuns.map((r) => r.town)));
const fencedCount = listedRuns.filter((r) => /^yes/i.test(r.fenced) && r.status !== 'closed').length;
const smallDogCount = listedRuns.filter((r) => /^yes/i.test(r.small_dog_section) && r.status !== 'closed').length;
const uncertainRuns = allRuns.filter((r) => r.status === 'uncertain');

export const metadata: Metadata = {
  title: 'Dog Runs in Westchester County, NY: Map, Hours and Permits',
  description: `Every public dog run and dog park we have verified in Westchester County, NY, with hours, permit costs, small dog areas and directions. Last checked ${formatDate(marketVerifiedDate)}.`,
  alternates: { canonical: `${SITE_URL}/westchester` },
};

export default function WestchesterHubPage() {
  const openNow = listedRuns.filter((r) => r.status !== 'closed');
  const closed = listedRuns.filter((r) => r.status === 'closed');
  const withRuns = towns.filter((t) => t.has_runs);
  const withoutRuns = towns.filter((t) => !t.has_runs);

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Westchester' }]} />

        <header className="mt-6 grid items-center gap-6 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h1 className="font-display text-4xl leading-tight text-[var(--wc-ink)] sm:text-5xl">
              Dog Runs in Westchester County, NY
            </h1>
            <p className="mt-4 text-lg text-[var(--wc-body)]">
              We list {listedRuns.length} dog runs, dog parks and dog areas across {listedTownNames.length} Westchester
              towns. {counts.open} are open, {counts.seasonal_currently_open} is a seasonal dog beach that is open now,
              and {counts.closed} is closed for construction. {fencedCount} of the open places are listed as fenced, and{' '}
              {smallDogCount} have a separate small dog area. Each listing shows hours, permit rules and costs as the
              town or park operator publishes them, and we link to that source.
            </p>
            <p className="mt-3 text-sm text-[var(--wc-muted)]">Last verified {formatDate(marketVerifiedDate)}.</p>
          </div>
          <RunIllustration className="h-48 w-full rounded-2xl md:h-56" />
        </header>

        <section aria-labelledby="open-heading" className="mt-12">
          <h2 id="open-heading" className="font-display text-2xl text-[var(--wc-ink)] sm:text-3xl">
            Open dog runs in Westchester
          </h2>
          <p className="mt-2 text-[var(--wc-body)]">
            Many runs need a permit or a dog license, and some are open to residents only, so check the permit line before
            you drive over.
          </p>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {openNow.map((r) => (
              <li key={r.id}>
                <RunCard run={r} />
              </li>
            ))}
          </ul>
        </section>

        {closed.length > 0 ? (
          <section aria-labelledby="closed-heading" className="mt-12">
            <h2 id="closed-heading" className="font-display text-2xl text-[var(--wc-ink)]">
              Closed right now
            </h2>
            <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {closed.map((r) => (
                <li key={r.id}>
                  <RunCard run={r} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section aria-labelledby="towns-heading" className="mt-12">
          <h2 id="towns-heading" className="font-display text-2xl text-[var(--wc-ink)] sm:text-3xl">
            Dog parks by town
          </h2>
          <h3 className="mt-6 text-lg font-semibold text-[var(--wc-ink)]">Towns with a dog run</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {withRuns.map((t) => {
              const n = runsInTown(t.name).filter((r) => r.status !== 'uncertain').length;
              return (
                <li key={t.slug}>
                  <Link
                    href={townPath(t.slug)}
                    className="inline-block rounded-full border border-[var(--wc-line)] px-4 py-2 text-sm text-[var(--wc-ink)] transition hover:border-[var(--wc-green)] hover:bg-[var(--wc-green-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wc-green)]"
                  >
                    {t.name}
                    {n > 0 ? <span className="text-[var(--wc-muted)]"> ({n})</span> : null}
                  </Link>
                </li>
              );
            })}
          </ul>
          <h3 className="mt-6 text-lg font-semibold text-[var(--wc-ink)]">Nearest dog runs to towns without one</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {withoutRuns.map((t) => (
              <li key={t.slug}>
                <Link
                  href={townPath(t.slug)}
                  className="inline-block rounded-full border border-[var(--wc-line)] px-4 py-2 text-sm text-[var(--wc-ink)] transition hover:border-[var(--wc-green)] hover:bg-[var(--wc-green-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wc-green)]"
                >
                  Near {t.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {uncertainRuns.length > 0 ? (
          <section aria-labelledby="unconfirmed-heading" className="mt-12 rounded-2xl bg-gray-50 p-5">
            <h2 id="unconfirmed-heading" className="text-lg font-semibold text-[var(--wc-ink)]">
              Not included in this list
            </h2>
            <p className="mt-2 text-sm text-[var(--wc-body)]">
              Some guides mention an off leash dog beach in Larchmont. Official Larchmont Manor Park rules say dogs must be
              leashed, so we do not list it as a dog run.{' '}
              {uncertainRuns.map((r) => (
                <Link key={r.id} href={r.path} className="font-semibold text-[var(--wc-green-dark)] underline underline-offset-4">
                  Read what we found
                </Link>
              ))}
              .
            </p>
          </section>
        ) : null}

        <p className="mt-12 text-sm text-[var(--wc-muted)]">
          Looking for New York City? See our <Link href="/parks" className="font-semibold text-[var(--wc-green-dark)] underline underline-offset-4">NYC dog parks</Link>.
        </p>
      </div>
    </div>
  );
}
