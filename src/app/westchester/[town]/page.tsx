import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  SITE_URL,
  cleanBody,
  formatDate,
  formatMiles,
  getTown,
  nearestRuns,
  publicText,
  runsInTown,
  statusLabel,
  towns,
  type RunWithSlugs,
  type Town,
} from '@/lib/westchester';
import { Suspense } from 'react';
import { nearestPlacesFor } from '@/lib/searchData';
import SearchedPlaceNotice from '@/components/westchester/SearchedPlaceNotice';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import RunCard from '@/components/westchester/RunCard';
import SponsorBlock from '@/components/westchester/SponsorBlock';

type Params = { town: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return towns.map((t) => ({ town: t.slug }));
}

function townRunsIn(town: Town) {
  const all = runsInTown(town.name);
  const usable = all.filter((r) => r.status === 'open' || r.status === 'seasonal_currently_open');
  return { all, usable };
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { town: slug } = await params;
  const town = getTown(slug);
  if (!town) return {};
  const { usable } = townRunsIn(town);
  const canonical = `${SITE_URL}/westchester/${town.slug}`;
  if (usable.length > 0) {
    const names = usable.map((r) => r.name).join(', ');
    return {
      title: `${town.name} Dog Run: Dog Parks in ${town.name}, NY`,
      description: `Dog parks in ${town.name}, NY: ${names}. Hours, permit costs, small dog areas and directions from official sources.`,
      alternates: { canonical },
    };
  }
  const near = nearestRuns(town.lat, town.lng, { limit: 3 });
  return {
    title: `Nearest Dog Park to ${town.name}, NY`,
    description: `${town.name} has no public fenced dog run we can list. The closest open runs are ${near
      .map((n) => `${n.run.name} (${formatMiles(n.miles)})`)
      .join(', ')}.`,
    alternates: { canonical },
  };
}

function plural(n: number, one: string, many: string) {
  return n === 1 ? one : many;
}

function joinNames(names: string[]): string {
  if (names.length <= 1) return names.join('');
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

function TownIntro({ town, all, usable }: { town: Town; all: RunWithSlugs[]; usable: RunWithSlugs[] }) {
  const operators = Array.from(new Set(usable.map((r) => cleanBody(r.operator))));
  return (
    <div className="mt-4 space-y-3 text-lg text-[var(--wc-body)]">
      <p>
        {town.name} has {usable.length} {plural(usable.length, 'dog run', 'dog runs')} we list:{' '}
        {joinNames(usable.map((r) => r.name))}. {operators.length === 1 ? `It is run by ${operators[0]}.` : `They are run by ${joinNames(operators)}.`}
      </p>
      {all.length > usable.length ? (
        <p className="text-base">
          We also track{' '}
          {joinNames(all.filter((r) => !usable.includes(r)).map((r) => `${r.name} (${statusLabel(r.status).toLowerCase()})`))}
          , shown further down.
        </p>
      ) : null}
    </div>
  );
}

function NearestList({ items, headingId, heading }: { items: ReturnType<typeof nearestRuns>; headingId: string; heading: string }) {
  return (
    <section aria-labelledby={headingId} className="mt-10">
      <h2 id={headingId} className="font-display text-2xl text-[var(--wc-ink)] sm:text-3xl">
        {heading}
      </h2>
      <p className="mt-2 text-sm text-[var(--wc-muted)]">Distances are straight line, not driving distance.</p>
      <ol className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((n) => (
          <li key={n.run.id}>
            <RunCard run={n.run} miles={n.miles} />
          </li>
        ))}
      </ol>
    </section>
  );
}

export default async function TownPage({ params }: { params: Promise<Params> }) {
  const { town: slug } = await params;
  const town = getTown(slug);
  if (!town) return notFound();

  const { all, usable } = townRunsIn(town);
  const others = all.filter((r) => !usable.includes(r));
  const hasUsable = usable.length > 0;
  const nearest = nearestRuns(town.lat, town.lng, { limit: 5, excludeIds: all.map((r) => r.id) });
  const placesHere = nearestPlacesFor(town.slug);

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Westchester', href: '/westchester' },
            { name: town.name },
          ]}
        />

        {placesHere.length > 0 ? (
          <Suspense fallback={null}>
            <SearchedPlaceNotice townName={town.name} places={placesHere} />
          </Suspense>
        ) : null}

        {hasUsable ? (
          <>
            <h1 className="mt-6 font-display text-4xl leading-tight text-[var(--wc-ink)] sm:text-5xl">
              Dog Runs in {town.name}, NY
            </h1>
            <TownIntro town={town} all={all} usable={usable} />

            <section aria-labelledby="runs-heading" className="mt-10">
              <h2 id="runs-heading" className="font-display text-2xl text-[var(--wc-ink)] sm:text-3xl">
                {town.name} dog {plural(usable.length, 'park', 'parks')}
              </h2>
              <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {usable.map((r) => (
                  <li key={r.id}>
                    <RunCard run={r} showTown={false} />
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="know-heading" className="mt-10">
              <h2 id="know-heading" className="font-display text-2xl text-[var(--wc-ink)]">
                Permits and access in {town.name}
              </h2>
              <div className="mt-4 space-y-5">
                {usable.map((r) => (
                  <div key={r.id}>
                    <h3 className="text-lg font-semibold text-[var(--wc-ink)]">
                      <Link href={r.path} className="hover:underline">
                        {r.name}
                      </Link>
                    </h3>
                    <p className="mt-1 text-[var(--wc-body)]">{r.access ? publicText(r.access) : 'Access rules are not listed.'}</p>
                    <p className="mt-1 text-[var(--wc-body)]">
                      <span className="font-semibold">Cost: </span>
                      {r.permit_cost ? publicText(r.permit_cost) : 'Not listed'}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </>
        ) : (
          <>
            <h1 className="mt-6 font-display text-4xl leading-tight text-[var(--wc-ink)] sm:text-5xl">
              Nearest Dog Runs to {town.name}, NY
            </h1>
            <div className="mt-4 space-y-3 text-lg text-[var(--wc-body)]">
              {others.length === 0 ? (
                <p>
                  We have not found a public fenced dog run in {town.name}. These are the {nearest.length} closest open
                  runs we list, measured in a straight line from the center of {town.name}. The nearest is{' '}
                  <Link href={nearest[0].run.path} className="font-semibold text-[var(--wc-green-dark)] underline underline-offset-4">
                    {nearest[0].run.name}
                  </Link>{' '}
                  in {nearest[0].run.town}, {formatMiles(nearest[0].miles)} away.
                </p>
              ) : (
                <p>
                  {town.name} has no open dog run we can recommend right now. The closest open runs are below, measured in a
                  straight line from the center of {town.name}. The nearest is{' '}
                  <Link href={nearest[0].run.path} className="font-semibold text-[var(--wc-green-dark)] underline underline-offset-4">
                    {nearest[0].run.name}
                  </Link>{' '}
                  in {nearest[0].run.town}, {formatMiles(nearest[0].miles)} away.
                </p>
              )}
              <p className="text-base">
                Many Westchester runs need a permit, and some are for residents only. Check the permit line on each
                listing before you go.
              </p>
            </div>
          </>
        )}

        {others.length > 0 ? (
          <section aria-labelledby="others-heading" className="mt-10">
            <h2 id="others-heading" className="font-display text-2xl text-[var(--wc-ink)]">
              {others.every((r) => r.status === 'closed') ? `Closed in ${town.name}` : `Also in ${town.name}`}
            </h2>
            <ul className="mt-4 space-y-4">
              {others.map((r) => (
                <li key={r.id} className="rounded-2xl border border-[var(--wc-line)] bg-gray-50 p-5">
                  <p className="text-lg font-semibold text-[var(--wc-ink)]">
                    <Link href={r.path} className="hover:underline">
                      {r.name}
                    </Link>{' '}
                    <span className="ml-2 rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase ring-1 ring-gray-300">
                      {statusLabel(r.status)}
                    </span>
                  </p>
                  <p className="mt-2 text-[var(--wc-body)]">
                    {r.status === 'closed'
                      ? cleanBody(r.access)
                      : 'Official sources say dogs must be leashed here. We do not list it as an off leash dog run.'}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <NearestList
          items={hasUsable ? nearest.slice(0, 3) : nearest}
          headingId="nearest-heading"
          heading={hasUsable ? `Dog runs near ${town.name}` : `Closest open dog runs to ${town.name}`}
        />

        <div className="mt-10 max-w-md">
          <SponsorBlock townSlug={town.slug} townName={town.name} />
        </div>

        <p className="mt-10 text-sm text-[var(--wc-muted)]">
          Last verified {formatDate(usable[0]?.verified_date || nearest[0]?.run.verified_date || '')}.{' '}
          <Link href="/westchester" className="font-semibold text-[var(--wc-green-dark)] underline underline-offset-4">
            See every Westchester dog run
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
