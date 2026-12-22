import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import Icon from '@/components/ui/Icon';
import { IconTile } from '@/components/ui/FeatureBadge';
import { ICONS } from '@/components/ui/icons';
import { heroPhotos, runPhoto, type WestchesterPhoto } from '@/lib/westchesterPhotos';
import { itemListJsonLd, pageMeta } from '@/lib/seo';
import { townDescription, townFaqs, townTitle } from '@/lib/westchesterSeo';
import JsonLd from '@/components/seo/JsonLd';
import FaqSection from '@/components/seo/FaqSection';
import {
  cleanBody,
  formatDate,
  formatMiles,
  getTown,
  nearestRuns,
  publicText,
  runsInTown,
  statusLabel,
  toMapRun,
  townPath,
  towns,
  typeLabel,
  type RunWithSlugs,
  type Town,
} from '@/lib/westchester';
import { Suspense } from 'react';
import { nearestPlacesFor } from '@/lib/searchData';
import SearchedPlaceNotice from '@/components/westchester/SearchedPlaceNotice';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import RunCard from '@/components/westchester/RunCard';
import SponsorBlock from '@/components/westchester/SponsorBlock';
import WestchesterExplorer from '@/components/westchester/WestchesterExplorer';
import Accordion from '@/components/ui/Accordion';
import Container from '@/components/ui/Container';
import Reveal from '@/components/ui/Reveal';
import SectionHeader from '@/components/ui/SectionHeader';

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
  return pageMeta({ title: townTitle(town), description: townDescription(town), path: townPath(town.slug) });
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
  const streets = usable
    .map((r) => cleanBody(r.address))
    .filter(Boolean)
    .slice(0, 3);
  const permitBits = usable
    .filter((r) => r.permit_cost)
    .slice(0, 2)
    .map((r) => `${r.name}: ${publicText(r.permit_cost)}`);
  return (
    <div className="prose-width mt-4 space-y-3 text-ink-700">
      <p className="text-body-lg">
        {town.name} has {usable.length} {plural(usable.length, 'dog run', 'dog runs')} we list:{' '}
        {joinNames(usable.map((r) => r.name))}.{' '}
        {operators.length === 1 ? `Run by ${operators[0]}.` : `Run by ${joinNames(operators)}.`}
        {streets.length === 1
          ? ` Address on file: ${streets[0]}.`
          : streets.length > 1
            ? ` Addresses on file include ${joinNames(streets)}.`
            : ''}
      </p>
      {permitBits.length > 0 ? (
        <p>
          Permit notes from the operators: {permitBits.join(' ')} Confirm on the official source linked on each run page
          before you pay.
        </p>
      ) : (
        <p>Open the run cards below for hours, access rules, and whether a small dog area is listed.</p>
      )}
      {all.length > usable.length ? (
        <p>
          We also track{' '}
          {joinNames(all.filter((r) => !usable.includes(r)).map((r) => `${r.name} (${statusLabel(r.status).toLowerCase()})`))}
          , shown further down.
        </p>
      ) : null}
    </div>
  );
}

function NearestList({ items, headingId, heading, intro }: { items: ReturnType<typeof nearestRuns>; headingId: string; heading: string; intro?: string }) {
  return (
    <section aria-labelledby={headingId} className="py-12 md:py-16">
      <Container>
        <SectionHeader id={headingId} eyebrow="Nearby" title={heading} intro={intro || 'Distances are straight line, not driving distance.'} />
        <Reveal as="ol" stagger className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((n) => (
            <RunCard key={n.run.id} run={n.run} miles={n.miles} />
          ))}
        </Reveal>
      </Container>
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
  const verified = usable[0]?.verified_date || nearest[0]?.run.verified_date || '';
  // Town with a run: the scene assigned to its first run. Town without one: the generic secondary hero scene.
  const heroPhoto: WestchesterPhoto = (usable[0] && runPhoto(usable[0].id)) || heroPhotos.secondary;
  const listed = hasUsable ? usable : nearest.map((n) => n.run);
  const faqs = townFaqs(town);

  return (
    <div>
      <JsonLd
        data={itemListJsonLd(
          hasUsable ? `Dog runs in ${town.name}, NY` : `Nearest dog runs to ${town.name}, NY`,
          listed.map((r) => ({ name: r.name, path: r.path })),
        )}
      />
      {/* Hero band */}
      <section className="relative overflow-hidden bg-cream">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="float-slow absolute -right-20 -top-24 h-72 w-72 rounded-full bg-sun-200/60 blur-3xl" />
          <div className="bg-dots absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
        </div>
        <Container className="relative pb-12 pt-6 md:pb-14 md:pt-8">
          <Breadcrumbs
            path={townPath(town.slug)}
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

          <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-12">
          <div>
          <p className="eyebrow">Westchester County</p>
          {hasUsable ? (
            <div data-page-unique>
              <h1 className="text-h1 mt-3 text-pine-900">Dog Runs in {town.name}, NY</h1>
              <TownIntro town={town} all={all} usable={usable} />
            </div>
          ) : (
            <>
              <h1 className="text-h1 mt-3 text-pine-900">Nearest Dog Runs to {town.name}, NY</h1>
              <div data-page-unique className="prose-width mt-4 space-y-3 text-ink-700">
                {others.length === 0 ? (
                  <p className="text-body-lg">
                    We have not found a public fenced dog run in {town.name}. These are the {nearest.length} closest open
                    runs we list, measured in a straight line from the center of {town.name}. The nearest is{' '}
                    <Link href={nearest[0].run.path} className="font-semibold text-pine-700 underline underline-offset-4">
                      {nearest[0].run.name}
                    </Link>{' '}
                    in {nearest[0].run.town}, {formatMiles(nearest[0].miles)} away.
                  </p>
                ) : (
                  <p className="text-body-lg">
                    {town.name} has no open dog run we can recommend right now. The closest open runs are below, measured in a
                    straight line from the center of {town.name}. The nearest is{' '}
                    <Link href={nearest[0].run.path} className="font-semibold text-pine-700 underline underline-offset-4">
                      {nearest[0].run.name}
                    </Link>{' '}
                    in {nearest[0].run.town}, {formatMiles(nearest[0].miles)} away.
                  </p>
                )}
                <p>
                  Ranked from the {town.name} center ({town.lat.toFixed(5)}, {town.lng.toFixed(5)}):{' '}
                  {nearest
                    .map(
                      (n, i) =>
                        `${i + 1}. ${n.run.name} in ${n.run.town} at ${cleanBody(n.run.address)}, ${formatMiles(n.miles)}${
                          n.run.permit_cost ? `, cost note: ${publicText(n.run.permit_cost)}` : ''
                        }`,
                    )
                    .join(' ')}
                </p>
                <p>
                  Many Westchester runs need a permit, and some are for residents only. Check the permit line on each listing
                  before you go. Source for this center point: {town.coord_source}.
                </p>
              </div>
            </>
          )}
          <p className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white py-1.5 pl-2.5 pr-3 text-sm font-semibold text-pine-700 shadow-1">
            <Icon icon={ICONS.verified} size={16} />
            Last verified {formatDate(verified)}
          </p>
          <p className="mt-4 max-w-2xl text-sm text-ink-500">
            Distances on this page are measured from the {town.name} center point at {town.lat.toFixed(5)}, {town.lng.toFixed(5)} (
            {town.coord_source}). They are straight line miles, labeled about X miles, not driving time.
          </p>
          </div>
          <figure data-town-hero className="relative hidden aspect-[4/3] overflow-hidden rounded-xl border-4 border-white bg-pine-100 shadow-3 lg:block">
            <Image src={heroPhoto.src} alt={heroPhoto.alt} fill loading="eager" quality={70} sizes="360px" className="object-cover" />
            <figcaption className="absolute bottom-3 right-3 rounded-full bg-pine-900/55 px-2.5 py-1 text-xs font-medium text-white/90 backdrop-blur-sm">
              Illustrative photo, not this park
            </figcaption>
          </figure>
          </div>
        </Container>
      </section>

      {hasUsable ? (
        <>
          <section aria-labelledby="runs-heading" className="py-12 md:py-16">
            <Container>
              <SectionHeader
                id="runs-heading"
                eyebrow="Map and list"
                title={`${town.name} dog ${plural(usable.length, 'park', 'parks')}`}
              />
              <div className="mt-6">
                <WestchesterExplorer
                  stickyChips
                  noun={`open dog ${plural(usable.length, 'run', 'runs')} in ${town.name}`}
                  mapLabel={`Map of the open dog runs in ${town.name} that match your filters`}
                  items={usable.map((r) => ({ run: toMapRun(r), card: <RunCard run={r} showTown={false} /> }))}
                  insert={<SponsorBlock townSlug={town.slug} townName={town.name} layout="wide" />}
                />
              </div>
            </Container>
          </section>

          <section aria-labelledby="know-heading" className="bg-cream py-12 md:py-16">
            <Container>
              <SectionHeader
                id="know-heading"
                eyebrow="Before you go"
                title={`Permits and access in ${town.name}`}
                intro="Who can use each run and what it costs, as the operator publishes it."
              />
              <Accordion
                className="mt-8"
                defaultOpen={usable.length}
                items={usable.map((r) => ({
                  id: r.id,
                  title: r.name,
                  meta: typeLabel(r.type),
                  body: (
                    <div className="space-y-2">
                      <p>{r.access ? publicText(r.access) : 'Access rules are not listed.'}</p>
                      <p>
                        <span className="font-semibold text-ink-900">Cost: </span>
                        {r.permit_cost ? publicText(r.permit_cost) : 'Not listed'}
                      </p>
                      <Link href={r.path} className="group inline-flex min-h-11 items-center gap-1.5 font-semibold text-pine-700">
                        Hours, rules and directions for {r.name}
                        <Icon icon={ArrowRight} size={20} className="transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  ),
                }))}
              />
            </Container>
          </section>
        </>
      ) : null}

      {others.length > 0 ? (
        <section aria-labelledby="others-heading" className="pt-12 md:pt-16">
          <Container>
            <SectionHeader
              id="others-heading"
              eyebrow="Status"
              title={others.every((r) => r.status === 'closed') ? `Closed in ${town.name}` : `Also in ${town.name}`}
            />
            <ul className="mt-6 space-y-4">
              {others.map((r) => {
                const closed = r.status === 'closed';
                return (
                  <li
                    key={r.id}
                    className={
                      closed
                        ? 'flex gap-4 rounded-lg border border-[#f6c4ab] bg-[#fff6f1] p-5 shadow-1'
                        : 'flex gap-4 rounded-lg border border-line bg-cream p-5 shadow-1'
                    }
                  >
                    <IconTile icon={closed ? ICONS.closed : ICONS.uncertain} tone={closed ? 'danger' : 'white'} size="lg" />
                    <div>
                      <p className="text-h3 text-ink-900">
                        <Link href={r.path} className="underline-offset-4 hover:underline">
                          {r.name}
                        </Link>{' '}
                        <span className="ml-1 inline-flex rounded-full bg-white px-2.5 py-1 align-middle text-xs font-semibold uppercase tracking-wide text-ink-700 ring-1 ring-line">
                          {statusLabel(r.status)}
                        </span>
                      </p>
                      <p className="mt-2 text-ink-700">
                        {closed
                          ? cleanBody(r.access)
                          : 'Official sources say dogs must be leashed here. We do not list it as an off leash dog run.'}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Container>
        </section>
      ) : null}

      <section aria-labelledby="local-detail-heading" className="pb-4" data-page-unique>
        <Container>
          <SectionHeader
            id="local-detail-heading"
            eyebrow="Local detail"
            title={hasUsable ? `What the ${town.name} listings say` : `Closest options if you live in ${town.name}`}
            intro="Straight from each run's address, access, and cost fields. Distances below are straight line from the town center."
          />
          <ol className="mt-8 space-y-4">
            {(hasUsable ? usable : nearest.map((n) => n.run)).map((r, i) => {
              const miles = hasUsable ? null : nearest[i]?.miles;
              return (
                <li key={r.id} className="rounded-xl border border-line bg-white p-5 shadow-1">
                  <p className="font-display text-lg font-bold text-ink-900">
                    <Link href={r.path} className="hover:text-pine-700">
                      {r.name}
                    </Link>
                    {typeof miles === 'number' ? (
                      <span className="ml-2 text-sm font-semibold text-pine-700">{formatMiles(miles)}</span>
                    ) : null}
                  </p>
                  <p className="mt-1 text-sm text-ink-500">
                    {cleanBody(r.address)}, {r.city_state_zip}
                  </p>
                  <p className="mt-2 text-ink-700">{r.access ? publicText(r.access) : 'Access rules are not listed.'}</p>
                  <p className="mt-1 text-ink-700">
                    <span className="font-semibold text-ink-900">Cost: </span>
                    {r.permit_cost ? publicText(r.permit_cost) : 'Not listed'}
                    {r.hours ? (
                      <>
                        {' '}
                        <span className="font-semibold text-ink-900">Hours: </span>
                        {publicText(r.hours)}
                      </>
                    ) : null}
                  </p>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      <NearestList
        items={hasUsable ? nearest.slice(0, 3) : nearest}
        headingId="nearest-heading"
        heading={hasUsable ? `Dog runs near ${town.name}` : `Closest open dog runs to ${town.name}`}
      />

      {hasUsable ? null : (
        <Container className="pb-4">
          <Reveal>
            <SponsorBlock townSlug={town.slug} townName={town.name} layout="wide" />
          </Reveal>
        </Container>
      )}

      <FaqSection
        id="faq-heading"
        title={hasUsable ? `${town.name} dog run questions` : `Dog runs near ${town.name}: questions`}
        intro="Answered only from the official sources we checked. If we do not know something, we leave the question out."
        faqs={faqs}
        className="bg-cream py-12 md:py-16"
      />

      <Container className="py-10">
        <p className="flex items-start gap-2 text-sm text-ink-500">
          <Icon icon={ICONS.info} size={16} firstLine />
          <span>
            Last verified {formatDate(verified)}.{' '}
            <Link href="/westchester" className="font-semibold text-pine-700 underline underline-offset-4">
              See every Westchester dog run
            </Link>{' '}
            or the{' '}
            <Link href="/westchester/best-dog-runs" className="font-semibold text-pine-700 underline underline-offset-4">
              best dog runs in Westchester
            </Link>
            . For overnight care, see{' '}
            <Link href="/emergency-vets/westchester" className="font-semibold text-pine-700 underline underline-offset-4">
              emergency vets in Westchester
            </Link>
            , or{' '}
            <Link href="/dog-groomers/westchester" className="font-semibold text-pine-700 underline underline-offset-4">
              dog groomers in Westchester
            </Link>
            , or{' '}
            <Link href="/dog-daycare/westchester" className="font-semibold text-pine-700 underline underline-offset-4">
              dog daycare in Westchester
            </Link>
            , or{' '}
            <Link
              href="/dog-friendly-restaurants/westchester"
              className="font-semibold text-pine-700 underline underline-offset-4"
            >
              dog friendly restaurants in Westchester
            </Link>
            .
          </span>
        </p>
      </Container>
    </div>
  );
}
