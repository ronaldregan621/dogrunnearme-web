import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ExternalLink, Star, type LucideIcon } from 'lucide-react';
import {
  SITE_URL,
  allRuns,
  amenityState,
  amenityText,
  cleanBody,
  cleanText,
  directionsUrl,
  displayHours,
  extractUrls,
  formatDate,
  formatMiles,
  getRun,
  getTown,
  hostOf,
  hoursSourceLabel,
  isUrl,
  nearestRuns,
  osmEmbedUrl,
  osmLinkUrl,
  publicNotes,
  publicText,
  seasonText,
  showableRating,
  splitList,
  typeLabel,
  type RunWithSlugs,
} from '@/lib/westchester';
import { cn } from '@/lib/cn';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import StatusBadge from '@/components/westchester/StatusBadge';
import RunCard from '@/components/westchester/RunCard';
import RunPhoto from '@/components/westchester/RunPhoto';
import Icon from '@/components/ui/Icon';
import { IconTile, type TileTone } from '@/components/ui/FeatureBadge';
import { ICONS } from '@/components/ui/icons';
import SponsorBlock from '@/components/westchester/SponsorBlock';
import GearBlock from '@/components/westchester/GearBlock';
import Badge from '@/components/ui/Badge';
import { buttonClass } from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import Rating from '@/components/ui/Rating';
import Reveal from '@/components/ui/Reveal';
import { reportChangeHref } from '@/lib/site';
import { pageMeta } from '@/lib/seo';
import { runDescription, runFaqs, runJsonLd, runTitle } from '@/lib/westchesterSeo';
import JsonLd from '@/components/seo/JsonLd';
import FaqSection from '@/components/seo/FaqSection';
import NearbyBusinesses from '@/components/westchester/NearbyBusinesses';
import { nearbyForRun } from '@/lib/nearbyBusinesses';
import { DirectionsTrackedLink, OutboundTrackedLink } from '@/components/analytics/TrackedLinks';

type Params = { town: string; slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  // Every run in the JSON is published, including Larchmont (with its leash notice) and Bronxville (closed).
  return allRuns.map((r) => ({ town: r.townSlug, slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { town, slug } = await params;
  const run = getRun(town, slug);
  if (!run) return {};
  const nearestOpen = nearestRuns(run.latitude, run.longitude, { limit: 1, excludeIds: [run.id] })[0]?.run;
  return pageMeta({ title: runTitle(run), description: runDescription(run, nearestOpen), path: run.path });
}

const linkClass = 'font-semibold text-pine-700 underline underline-offset-4 hover:text-pine-900';

function SourceLink({ value }: { value: string }) {
  const urls = extractUrls(value);
  if (urls.length === 0) {
    return value ? <span className="text-ink-500">Source: {cleanBody(value)}</span> : null;
  }
  return (
    <span className="text-ink-500">
      Source:{' '}
      {urls.map((u, i) => (
        <span key={u}>
          {i > 0 ? ', ' : ''}
          <OutboundTrackedLink
            href={u}
            destination={u}
            placement="run_source"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-pine-700"
          >
            {hostOf(u)}
          </OutboundTrackedLink>
        </span>
      ))}
    </span>
  );
}

function Row({ label, icon, children }: { label: string; icon?: LucideIcon; children: React.ReactNode }) {
  return (
    <div className="icon-row grid gap-2 py-4 sm:grid-cols-[minmax(0,13rem)_minmax(0,1fr)] sm:gap-6">
      <dt className="flex items-center gap-3 font-semibold text-ink-900">
        {icon ? <IconTile icon={icon} tone="pine" size="sm" /> : null}
        {label}
      </dt>
      {/* pt-1 puts the first line of the answer on the tile's center line. */}
      <dd className="min-w-0 break-words text-ink-700 sm:pt-1">{children}</dd>
    </div>
  );
}

function Panel({ id, title, eyebrow, children, className }: { id: string; title: string; eyebrow?: string; children: React.ReactNode; className?: string }) {
  return (
    <section aria-labelledby={id} className={cn('rounded-xl border border-line bg-white p-6 shadow-2 md:p-8', className)}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 id={id} className={cn('text-h2 text-[1.6rem] md:text-[1.75rem]', eyebrow && 'mt-2')}>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Notice({ run, nearestOpen }: { run: RunWithSlugs; nearestOpen: ReturnType<typeof nearestRuns> }) {
  if (run.status === 'closed') {
    const notes = publicNotes(run);
    return (
      <div role="note" className="flex gap-4 rounded-xl border border-[#f6c4ab] bg-[#fff6f1] p-6 shadow-2">
        <IconTile icon={ICONS.closed} tone="danger" size="lg" />
        <div className="text-[#7c2d12]">
          <p className="font-display text-xl font-bold text-[#7c2d12]">This dog park is closed</p>
          <p className="mt-2">{cleanBody(run.access)}</p>
          {notes.length > 0 ? (
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
              {notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          ) : null}
          {nearestOpen[0] ? (
            <p className="mt-3">
              The nearest open run is{' '}
              <Link href={nearestOpen[0].run.path} className="font-semibold underline underline-offset-4">
                {nearestOpen[0].run.name}
              </Link>{' '}
              in {nearestOpen[0].run.town}. More options are listed below.
            </p>
          ) : null}
        </div>
      </div>
    );
  }
  if (run.status === 'uncertain') {
    return (
      <div role="note" className="flex gap-4 rounded-xl border border-line bg-cream p-6 shadow-2">
        <IconTile icon={ICONS.uncertain} tone="white" size="lg" />
        <div>
          <p className="font-display text-xl font-bold text-ink-900">Not a confirmed off leash area</p>
          <p className="mt-2 text-ink-700">
            Official Larchmont Manor Park rules say dogs must be leashed. Some guides describe an enclosed off leash dog
            beach here, but the Larchmont Manor Park Society has not confirmed one on its own pages. Keep your dog on a leash
            and pick up after it.
          </p>
          {nearestOpen[0] ? (
            <p className="mt-3 text-ink-700">
              For off leash play, the nearest open dog run we list is{' '}
              <Link href={nearestOpen[0].run.path} className={linkClass}>
                {nearestOpen[0].run.name}
              </Link>{' '}
              in {nearestOpen[0].run.town}.
            </p>
          ) : null}
        </div>
      </div>
    );
  }
  if (run.status === 'seasonal_currently_open') {
    const season = seasonText(run);
    return (
      <div role="note" className="on-sun flex gap-4 rounded-xl border-[1.5px] border-sun-400 bg-sun-100 p-6 shadow-sun">
        <IconTile icon={ICONS.seasonal} tone="white" size="lg" className="text-sun-800" />
        <div>
          <p className="font-display text-xl font-bold text-pine-900">Seasonal{season ? `: ${season}` : ''}</p>
          <p className="mt-2 text-ink-700">
            This is a seasonal dog beach, open to dogs only during the season listed by the operator. It is open now.
            {season ? ` The current season runs ${season}.` : ''}
          </p>
        </div>
      </div>
    );
  }
  return null;
}

const AMENITIES: { key: 'small_dog_section' | 'water' | 'shade' | 'surface' | 'parking' | 'fenced'; label: string; icon: LucideIcon }[] = [
  { key: 'small_dog_section', label: 'Small dog area', icon: ICONS.small },
  { key: 'water', label: 'Water', icon: ICONS.water },
  { key: 'shade', label: 'Shade', icon: ICONS.shade },
  { key: 'fenced', label: 'Fenced', icon: ICONS.fenced },
  { key: 'surface', label: 'Surface', icon: ICONS.surface },
  { key: 'parking', label: 'Parking', icon: ICONS.parking },
];

// Yes is pine, a detail sentence is white on cream, and no or not listed stay neutral (the words say which).
const AMENITY_TONE: Record<ReturnType<typeof amenityState>, TileTone> = {
  yes: 'pine',
  detail: 'white',
  no: 'neutral',
  unknown: 'neutral',
};

export default async function RunPage({ params }: { params: Promise<Params> }) {
  const { town: townSlug, slug } = await params;
  const run = getRun(townSlug, slug);
  if (!run) return notFound();
  const town = getTown(run.townSlug);

  const nearby = nearestRuns(run.latitude, run.longitude, { limit: 3, excludeIds: [run.id] });
  const rules = run.rules_summary ? splitList(run.rules_summary) : [];
  const notes = run.status === 'closed' ? [] : publicNotes(run);
  const rating = run.status === 'open' || run.status === 'seasonal_currently_open' ? showableRating(run) : null;
  const extraSources = extractUrls(run.additional_sources).filter((u) => u !== run.official_source_url);
  const aka = cleanText(run.aka);
  const recommendable = run.status === 'open' || run.status === 'seasonal_currently_open';
  const reportHref = reportChangeHref(run.name, `${SITE_URL}${run.path}`);
  const faqs = runFaqs(run);
  const nearbyBiz = nearbyForRun(run.id);

  return (
    <div className="pb-6">
      <JsonLd data={runJsonLd(run)} />
      {/* Hero: 16/9 illustrative photo (an AI scene, not this park) with rounded bottom corners and a caption. */}
      <div className="relative md:px-3">
        <figure data-run-hero className="relative aspect-[4/3] max-h-[520px] w-full overflow-hidden rounded-b-xl bg-pine-100 sm:aspect-[16/9]">
          <RunPhoto runId={run.id} runName={run.name} sizes="100vw" priority />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-pine-900/40 via-pine-900/5 to-pine-900/20" />
          <Container className="absolute inset-x-0 top-0 flex flex-wrap items-start justify-between gap-2 pt-5">
            <div className="inline-flex max-w-full rounded-lg bg-white/90 px-3 py-1 shadow-1 backdrop-blur">
              <Breadcrumbs
                path={run.path}
                items={[
                  { name: 'Home', href: '/' },
                  { name: 'Westchester', href: '/westchester' },
                  { name: run.town, href: town ? `/westchester/${town.slug}` : undefined },
                  { name: run.name },
                ]}
              />
            </div>
            <figcaption
              data-illustrative-caption
              className="ml-auto rounded-full bg-pine-900/55 px-2.5 py-1 text-xs font-medium text-white/90 backdrop-blur-sm"
            >
              Illustrative photo, not this park
            </figcaption>
          </Container>
        </figure>
      </div>

      {/* Title card overlapping the hero */}
      <Container className="relative z-10 -mt-20 sm:-mt-28">
        <header className="hero-in-block rounded-xl border border-line bg-white p-6 shadow-4 md:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge run={run} showSeason />
            <Badge variant="neutral">{typeLabel(run.type)}</Badge>
            <Badge variant="verified">Verified {formatDate(run.verified_date)}</Badge>
          </div>
          <h1 className="text-h1 mt-4 text-pine-900">{run.name}</h1>
          <p className="mt-3 flex items-start gap-2 text-body-lg text-ink-700">
            <Icon icon={ICONS.address} size={20} firstLine className="text-pine-600" />
            <span>
              {cleanBody(run.address)}, {run.city_state_zip}
            </span>
          </p>
          {aka ? <p className="mt-1 pl-7 text-sm text-ink-500">Also known as {aka.split(/;\s*/).join(', ')}</p> : null}
          <p className="mt-4 max-w-3xl text-ink-700">
            {run.operator ? `${cleanBody(run.operator)} runs ${cleanBody(run.name)}` : cleanBody(run.name)}
            {run.access ? `. Access: ${publicText(run.access)}` : '.'}
            {run.hours ? ` Hours: ${publicText(run.hours)}` : ''}
            {run.permit_cost ? ` Permit cost: ${publicText(run.permit_cost)}` : ''}
            {run.rules_summary ? ` Posted rules start with: ${publicText(run.rules_summary.split(/[.;]/)[0])}.` : ''}
          </p>
          {rating ? <Rating value={rating.rating} count={rating.count} className="mt-4" /> : null}
          <div className="mt-6 flex flex-wrap gap-3">
            <DirectionsTrackedLink
              href={directionsUrl(run)}
              placeName={run.name}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass('primary', 'md')}
            >
              <Icon icon={ICONS.directions} size={20} />
              Get directions
              <span className="sr-only">(opens Google Maps in a new tab)</span>
            </DirectionsTrackedLink>
            <a href="#report-heading" className={buttonClass('ghost', 'md', 'ring-1 ring-inset ring-line')}>
              <Icon icon={ICONS.report} size={20} />
              Report a change
            </a>
          </div>
        </header>

        {run.status !== 'open' ? (
          <div className="mt-6">
            <Notice run={run} nearestOpen={nearby} />
          </div>
        ) : null}
      </Container>

      {/* Two columns: main and sticky sidebar */}
      <Container className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="min-w-0 space-y-6">
          <Reveal>
            <Panel id="facts-heading" eyebrow="About" title="Hours and location">
              <dl className="mt-3 divide-y divide-line">
                <Row label="Hours" icon={ICONS.hours}>
                  {run.hours ? displayHours(run.hours) || 'Not listed' : 'Not listed'}
                  {run.hours_source ? (
                    <span className="mt-1 block text-sm text-ink-500">
                      {(() => {
                        const label = hoursSourceLabel(run.hours_source);
                        const urls = extractUrls(run.hours_source);
                        if (!label) return null;
                        if (urls.length > 0) {
                          return (
                            <>
                              Source:{' '}
                              <OutboundTrackedLink
                                href={urls[0]}
                                destination={urls[0]}
                                placement="run_hours_source"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline underline-offset-2 hover:text-pine-700"
                              >
                                {label}
                              </OutboundTrackedLink>
                            </>
                          );
                        }
                        return <>Source: {label}</>;
                      })()}
                    </span>
                  ) : null}
                </Row>
                <Row label="Address" icon={ICONS.address}>
                  {cleanBody(run.address)}, {run.city_state_zip}
                  {run.address_notes ? <span className="mt-1 block text-sm text-ink-500">{publicText(run.address_notes)}</span> : null}
                </Row>
                <Row label="Run by" icon={ICONS.operator}>
                  {run.operator ? cleanBody(run.operator) : 'Not listed'}
                </Row>
                {run.size ? <Row label="Size" icon={ICONS.size}>{cleanBody(run.size)}</Row> : null}
              </dl>
            </Panel>
          </Reveal>

          <Reveal>
            <Panel id="access-heading" eyebrow="Permit" title="Access and permits">
              <dl className="mt-3 divide-y divide-line">
                <Row label="Who can use it" icon={ICONS.access}>
                  {run.access ? publicText(run.access) : 'Not listed'}
                </Row>
                <Row label="Permit cost" icon={ICONS.permit}>
                  {run.permit_cost ? publicText(run.permit_cost) : 'Not listed'}
                  {run.permit_cost_source ? (
                    <span className="mt-1 block text-sm">
                      <SourceLink value={run.permit_cost_source} />
                    </span>
                  ) : null}
                </Row>
              </dl>
            </Panel>
          </Reveal>

          <Reveal>
            <Panel id="rules-heading" eyebrow="Posted rules" title="Rules">
              {rules.length > 0 ? (
                <ul className="mt-5 space-y-3">
                  {rules.map((r) => (
                    <li key={r} className="flex gap-3 text-ink-700">
                      <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sun-500" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-ink-700">Not listed. Check the official source below for posted rules.</p>
              )}
            </Panel>
          </Reveal>

          <Reveal>
            <Panel id="amenities-heading" eyebrow="What is there" title={`Amenities at ${cleanBody(run.name)}`}>
              <dl className="mt-6 grid gap-3 sm:grid-cols-2">
                {AMENITIES.map(({ key, label, icon }) => {
                  const value = run[key];
                  const state = amenityState(value);
                  const notesForSmall = key === 'small_dog_section' ? run.small_dog_section_notes : '';
                  return (
                    <div
                      key={key}
                      className={cn(
                        'icon-row flex items-start gap-4 rounded-lg p-4 ring-1 ring-inset',
                        state === 'yes' ? 'bg-white ring-pine-100' : 'bg-cream ring-line',
                      )}
                    >
                      <IconTile icon={icon} tone={AMENITY_TONE[state]} size="md" />
                      {/* pt-1.5 centers the label's first line on the 40px tile. */}
                      <div className="min-w-0 pt-1.5">
                        <dt className="font-semibold text-ink-900">{label}</dt>
                        <dd className={cn('text-sm', state === 'unknown' ? 'text-ink-500' : 'text-ink-700')}>
                          {amenityText(value)}
                          {notesForSmall ? <span className="mt-1 block text-ink-500">{publicText(notesForSmall)}</span> : null}
                        </dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
            </Panel>
          </Reveal>

          {rating ? (
            <Reveal>
              <Panel id="reviews-heading" eyebrow="Reviews summary" title="Google rating">
                <div className="mt-5 flex flex-wrap items-center gap-5 rounded-lg bg-sun-100 p-5 ring-1 ring-inset ring-sun-200">
                  <IconTile icon={Star} tone="white" size="lg" className="text-sun-500" />
                  <div>
                    <Rating value={rating.rating} count={rating.count} />
                    <p className="mt-1 text-sm text-ink-700">
                      {rating.rating.toFixed(1)} out of 5 from {rating.count} reviews, as listed on {formatDate(run.verified_date)}.
                      We show the rating only. We do not copy or write reviews.
                    </p>
                  </div>
                </div>
              </Panel>
            </Reveal>
          ) : null}

          {notes.length > 0 ? (
            <Reveal>
              <Panel id="notes-heading" eyebrow="Tips" title="Good to know">
                <ul className="mt-5 space-y-3">
                  {notes.map((n) => (
                    <li key={n} className="flex gap-3 text-ink-700">
                      <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-pine-500" />
                      <span>{n}</span>
                    </li>
                  ))}
                </ul>
              </Panel>
            </Reveal>
          ) : null}

          {nearbyBiz.length > 0 ? (
            <Reveal>
              <NearbyBusinesses runId={run.id} runName={run.name} />
            </Reveal>
          ) : null}

          <Reveal>
            <section aria-labelledby="sources-heading" className="rounded-xl border border-pine-100 bg-pine-50 p-6 md:p-8">
              <div className="flex items-start gap-4">
                <IconTile icon={ICONS.verified} tone="white" size="lg" />
                <div className="min-w-0">
                  <h2 id="sources-heading" className="text-h3 text-ink-900">
                    Sources
                  </h2>
                  <p className="mt-1 font-semibold text-pine-800">Last verified {formatDate(run.verified_date)}.</p>
                  {isUrl(run.official_source_url) ? (
                    <p className="mt-1 text-ink-700">
                      Official source:{' '}
                      <OutboundTrackedLink
                        href={run.official_source_url}
                        destination={run.official_source_url}
                        placement="run_official_source"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        {hostOf(run.official_source_url)}
                      </OutboundTrackedLink>
                    </p>
                  ) : (
                    <p className="mt-1 text-ink-700">
                      We could not find an official page for this run. The details above come from the other sources listed here.
                    </p>
                  )}
                  {extraSources.length > 0 ? (
                    <p className="mt-2 text-sm text-ink-500">
                      Other sources:{' '}
                      {extraSources.map((u, i) => (
                        <span key={u} className="inline">
                          {i > 0 ? ', ' : ''}
                          <OutboundTrackedLink
                            href={u}
                            destination={u}
                            placement="run_additional_source"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="break-all underline underline-offset-2 hover:text-pine-700"
                          >
                            {hostOf(u)}
                          </OutboundTrackedLink>
                        </span>
                      ))}
                    </p>
                  ) : null}
                </div>
              </div>
            </section>
          </Reveal>

          <section aria-labelledby="report-heading" data-report-change className="scroll-mt-28 rounded-xl border border-line bg-white p-6 shadow-2 md:p-8">
            <div className="flex items-start gap-4">
              <IconTile icon={ICONS.report} tone="sun" size="lg" />
              <div>
                <h2 id="report-heading" className="text-h3 text-ink-900">
                  Report a change
                </h2>
                <p className="mt-2 text-ink-700">
                  Did the hours, permit cost or rules at {run.name} change, or is something here wrong? Tell us what you saw. We
                  check every report against the official source before we update the page.
                </p>
                <a href={reportHref} className={buttonClass('outline', 'md', 'mt-4')}>
                  Report a change to this listing
                </a>
              </div>
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside aria-label="Map, sponsor and nearby runs" className="min-w-0 space-y-6 lg:sticky lg:top-[calc(var(--header-h)+16px)] lg:self-start">
          <section aria-labelledby="map-heading" className="overflow-hidden rounded-xl border border-line bg-white shadow-4">
            <div className="relative h-56 bg-cream">
              <div aria-hidden="true" className="skeleton absolute inset-0" />
              <iframe
                title={`Map of ${run.name} in ${run.town}`}
                src={osmEmbedUrl(run.latitude, run.longitude)}
                className="relative h-full w-full"
                loading="lazy"
              />
            </div>
            <div className="p-5">
              <h2 id="map-heading" className="text-h3 text-ink-900">
                Map and directions
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                <DirectionsTrackedLink
                  href={directionsUrl(run)}
                  placeName={run.name}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClass('primary', 'sm')}
                >
                  <Icon icon={ICONS.directions} size={16} />
                  Get directions
                </DirectionsTrackedLink>
                <OutboundTrackedLink
                  href={osmLinkUrl(run.latitude, run.longitude)}
                  destination={osmLinkUrl(run.latitude, run.longitude)}
                  placement="run_larger_map"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClass('outline', 'sm')}
                >
                  Open larger map
                  <Icon icon={ExternalLink} size={16} />
                </OutboundTrackedLink>
              </div>
              <p className="mt-3 text-xs text-ink-500">Map data from OpenStreetMap contributors. The pin is approximate.</p>
            </div>
          </section>

          <SponsorBlock townSlug={run.townSlug} townName={run.town} />

          <section aria-labelledby="nearby-side-heading" className="rounded-xl border border-line bg-white p-5 shadow-2">
            <h2 id="nearby-side-heading" className="text-h3 text-ink-900">
              {recommendable ? 'Close by' : 'Open runs close by'}
            </h2>
            <ol className="mt-3 divide-y divide-line">
              {nearby.map((n) => (
                <li key={n.run.id}>
                  <Link href={n.run.path} className="group flex min-h-14 items-center gap-3 py-2.5">
                    <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-[12px] bg-pine-100">
                      <RunPhoto runId={n.run.id} runName={n.run.name} sizes="48px" decorative />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold leading-snug text-ink-900 group-hover:text-pine-700">{n.run.name}</span>
                      <span className="block text-xs text-ink-500">{n.run.town}</span>
                    </span>
                    <span className="tabular inline-flex h-7 shrink-0 items-center gap-1 rounded-full bg-pine-50 pl-2.5 pr-2 text-xs font-semibold text-pine-700">
                      {formatMiles(n.miles)}
                      <Icon icon={ArrowRight} size={16} className="transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
            <Link href={`/westchester/${run.townSlug}`} className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-pine-700 hover:text-pine-900">
              More dog runs near {run.town}
              <Icon icon={ArrowRight} size={16} />
            </Link>
            <Link href="/westchester/best-dog-runs" className="flex min-h-11 items-center gap-1.5 text-sm font-semibold text-pine-700 hover:text-pine-900">
              Best dog runs in Westchester
              <Icon icon={ArrowRight} size={16} />
            </Link>
          </section>
        </aside>
      </Container>

      <Container className="mt-12">
        <Reveal>
          <GearBlock />
        </Reveal>
      </Container>

      <section aria-labelledby="nearby-heading" className="mt-16">
        <Container>
          <p className="eyebrow">Nearby</p>
          <h2 id="nearby-heading" className="text-h2 mt-2">
            {recommendable ? 'Other dog runs nearby' : 'Nearest open dog runs'}
          </h2>
          <p className="mt-2 text-ink-500">Straight line distance from {run.name}.</p>
          <Reveal as="ul" stagger className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {nearby.map((n) => (
              <RunCard key={n.run.id} run={n.run} miles={n.miles} />
            ))}
          </Reveal>
        </Container>
      </section>

      {faqs.length > 0 ? (
        <FaqSection
          id="run-faq-heading"
          title={`${run.name}: common questions`}
          intro="Answered from the same fields and sources shown above."
          faqs={faqs}
          className="mt-8 bg-cream py-12 md:py-16"
        />
      ) : null}
    </div>
  );
}
