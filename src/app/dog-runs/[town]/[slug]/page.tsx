import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowRight,
  BadgeDollarSign,
  Car,
  CircleHelp,
  CircleSlash,
  CalendarRange,
  Clock,
  Dog,
  Droplets,
  ExternalLink,
  Fence,
  Flag,
  Layers,
  MapPin,
  Navigation,
  ShieldCheck,
  Star,
  Trees,
  Users,
  type LucideIcon,
} from 'lucide-react';
import {
  SITE_URL,
  allRuns,
  amenityState,
  amenityText,
  cleanBody,
  cleanText,
  directionsUrl,
  extractUrls,
  firstSentence,
  formatDate,
  formatMiles,
  getRun,
  getTown,
  hostOf,
  isUrl,
  nearestRuns,
  osmEmbedUrl,
  osmLinkUrl,
  publicNotes,
  publicText,
  seasonText,
  sourceLabel,
  showableRating,
  splitList,
  typeLabel,
  type RunWithSlugs,
} from '@/lib/westchester';
import { cn } from '@/lib/cn';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import StatusBadge from '@/components/westchester/StatusBadge';
import RunCard from '@/components/westchester/RunCard';
import RunIllustration from '@/components/westchester/RunIllustration';
import SponsorBlock from '@/components/westchester/SponsorBlock';
import GearBlock from '@/components/westchester/GearBlock';
import Badge from '@/components/ui/Badge';
import { buttonClass } from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import Rating from '@/components/ui/Rating';
import Reveal from '@/components/ui/Reveal';
import { reportChangeHref } from '@/lib/site';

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
  const canonical = `${SITE_URL}${run.path}`;
  if (run.status === 'closed') {
    return {
      title: `${run.name} (Closed): Nearest Open Dog Runs`,
      description: `${run.name} in ${run.town}, NY is closed. ${firstSentence(run.access)} See the nearest open dog runs, with distances and permit rules.`,
      alternates: { canonical },
    };
  }
  if (run.status === 'uncertain') {
    return {
      title: `${run.name}: Leash Rules and Nearby Dog Runs`,
      description: `Official rules for ${run.town} Manor Park say dogs must be leashed. See what we found and the nearest open dog runs in Westchester.`,
      alternates: { canonical },
    };
  }
  const hours = run.hours ? firstSentence(run.hours) : '';
  return {
    title: `${run.name}, ${run.town} NY: Hours, Permits and Rules`,
    description: `${run.name} in ${run.town}, NY. ${hours ? `Hours: ${hours} ` : ''}Permit cost, rules, amenities and directions, from official sources.`,
    alternates: { canonical },
  };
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
          <a href={u} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-pine-700">
            {hostOf(u)}
          </a>
        </span>
      ))}
    </span>
  );
}

function Row({ label, icon: Icon, children }: { label: string; icon?: LucideIcon; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
      <dt className="flex items-center gap-2 font-semibold text-ink-900">
        {Icon ? <Icon className="h-[18px] w-[18px] text-pine-600" strokeWidth={1.75} aria-hidden="true" /> : null}
        {label}
      </dt>
      <dd className="text-ink-700">{children}</dd>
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
        <CircleSlash className="mt-1 h-6 w-6 shrink-0 text-danger" strokeWidth={1.75} aria-hidden="true" />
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
        <CircleHelp className="mt-1 h-6 w-6 shrink-0 text-ink-500" strokeWidth={1.75} aria-hidden="true" />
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
        <CalendarRange className="mt-1 h-6 w-6 shrink-0 text-sun-800" strokeWidth={1.75} aria-hidden="true" />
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

const AMENITIES: { key: 'small_dog_section' | 'water' | 'shade' | 'surface' | 'parking' | 'fenced'; label: string; Icon: LucideIcon }[] = [
  { key: 'small_dog_section', label: 'Small dog area', Icon: Dog },
  { key: 'water', label: 'Water', Icon: Droplets },
  { key: 'shade', label: 'Shade', Icon: Trees },
  { key: 'fenced', label: 'Fenced', Icon: Fence },
  { key: 'surface', label: 'Surface', Icon: Layers },
  { key: 'parking', label: 'Parking', Icon: Car },
];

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

  return (
    <div className="pb-6">
      {/* Hero: 16/9 illustration with rounded bottom corners. There is no photo of this run yet. */}
      <div className="relative md:px-3">
        <div className="relative aspect-[4/3] max-h-[520px] w-full overflow-hidden rounded-b-xl sm:aspect-[16/9]">
          <RunIllustration
            className="h-full w-full"
            label={`Illustration of a fenced dog run. We do not have a photo of ${run.name} yet.`}
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-pine-900/35 via-pine-900/5 to-transparent" />
          <Container className="absolute inset-x-0 top-0 pt-5">
            <div className="inline-flex max-w-full rounded-lg bg-white/90 px-3 py-1 shadow-1 backdrop-blur">
              <Breadcrumbs
                items={[
                  { name: 'Home', href: '/' },
                  { name: 'Westchester', href: '/westchester' },
                  { name: run.town, href: town ? `/westchester/${town.slug}` : undefined },
                  { name: run.name },
                ]}
              />
            </div>
          </Container>
        </div>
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
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-pine-600" strokeWidth={1.75} aria-hidden="true" />
            <span>
              {cleanBody(run.address)}, {run.city_state_zip}
            </span>
          </p>
          {aka ? <p className="mt-1 pl-7 text-sm text-ink-500">Also known as {aka.split(/;\s*/).join(', ')}</p> : null}
          {rating ? <Rating value={rating.rating} count={rating.count} className="mt-4" /> : null}
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={directionsUrl(run)} target="_blank" rel="noopener noreferrer" className={buttonClass('primary', 'md')}>
              <Navigation className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
              Get directions
              <span className="sr-only">(opens Google Maps in a new tab)</span>
            </a>
            <a href="#report-heading" className={buttonClass('ghost', 'md', 'ring-1 ring-inset ring-line')}>
              <Flag className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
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
      <Container className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="space-y-6">
          <Reveal>
            <Panel id="facts-heading" eyebrow="About" title="Hours and location">
              <dl className="mt-3 divide-y divide-line">
                <Row label="Hours" icon={Clock}>
                  {run.hours ? publicText(run.hours) : 'Not listed'}
                  {run.hours_source ? (
                    <span className="mt-1 block text-sm">
                      <SourceLink value={run.hours_source} />
                    </span>
                  ) : null}
                </Row>
                <Row label="Address" icon={MapPin}>
                  {cleanBody(run.address)}, {run.city_state_zip}
                  {run.address_notes ? <span className="mt-1 block text-sm text-ink-500">{publicText(run.address_notes)}</span> : null}
                </Row>
                <Row label="Run by" icon={Users}>
                  {run.operator ? cleanBody(run.operator) : 'Not listed'}
                </Row>
                {run.size ? <Row label="Size" icon={Layers}>{cleanBody(run.size)}</Row> : null}
              </dl>
            </Panel>
          </Reveal>

          <Reveal>
            <Panel id="access-heading" eyebrow="Permit" title="Access and permits">
              <dl className="mt-3 divide-y divide-line">
                <Row label="Who can use it" icon={Users}>
                  {run.access ? publicText(run.access) : 'Not listed'}
                </Row>
                <Row label="Permit cost" icon={BadgeDollarSign}>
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
            <Panel id="amenities-heading" eyebrow="What is there" title="Amenities">
              <dl className="mt-6 grid gap-3 sm:grid-cols-2">
                {AMENITIES.map(({ key, label, Icon }) => {
                  const value = run[key];
                  const state = amenityState(value);
                  const notesForSmall = key === 'small_dog_section' ? run.small_dog_section_notes : '';
                  return (
                    <div
                      key={key}
                      className={cn(
                        'flex gap-3 rounded-lg p-4 ring-1 ring-inset',
                        state === 'yes' ? 'bg-pine-50 ring-pine-100' : 'bg-cream ring-line',
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          'grid h-10 w-10 shrink-0 place-items-center rounded-md',
                          state === 'yes' ? 'bg-white text-pine-600 shadow-1' : 'bg-white/70 text-ink-500',
                        )}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      <div className="min-w-0">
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
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-sun-500 shadow-1" aria-hidden="true">
                    <Star className="h-7 w-7" fill="currentColor" strokeWidth={0} />
                  </span>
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

          <Reveal>
            <section aria-labelledby="sources-heading" className="rounded-xl border border-pine-100 bg-pine-50 p-6 md:p-8">
              <div className="flex items-start gap-4">
                <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-pine-600 shadow-1">
                  <ShieldCheck className="h-6 w-6" strokeWidth={1.75} />
                </span>
                <div className="min-w-0">
                  <h2 id="sources-heading" className="text-h3 text-ink-900">
                    Sources
                  </h2>
                  <p className="mt-1 font-semibold text-pine-800">Last verified {formatDate(run.verified_date)}.</p>
                  {isUrl(run.official_source_url) ? (
                    <p className="mt-1 text-ink-700">
                      Official source:{' '}
                      <a href={run.official_source_url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        {hostOf(run.official_source_url)}
                      </a>
                    </p>
                  ) : (
                    <p className="mt-1 text-ink-700">
                      We could not find an official page for this run. The details above come from the other sources listed here.
                    </p>
                  )}
                  {extraSources.length > 0 ? (
                    <p className="mt-2 break-words text-sm text-ink-500">
                      Other sources:{' '}
                      {extraSources.map((u, i) => (
                        <span key={u}>
                          {i > 0 ? ', ' : ''}
                          <a href={u} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-pine-700">
                            {sourceLabel(u)}
                          </a>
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
              <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sun-100 text-sun-800">
                <Flag className="h-5 w-5" strokeWidth={1.75} />
              </span>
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
        <aside aria-label="Map, sponsor and nearby runs" className="space-y-6 lg:sticky lg:top-[calc(var(--header-h)+16px)] lg:self-start">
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
                <a href={directionsUrl(run)} target="_blank" rel="noopener noreferrer" className={buttonClass('primary', 'sm')}>
                  <Navigation className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  Get directions
                </a>
                <a href={osmLinkUrl(run.latitude, run.longitude)} target="_blank" rel="noopener noreferrer" className={buttonClass('outline', 'sm')}>
                  Open larger map
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                </a>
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
                  <Link href={n.run.path} className="group flex min-h-14 items-center justify-between gap-3 py-2.5">
                    <span className="min-w-0">
                      <span className="block font-semibold leading-snug text-ink-900 group-hover:text-pine-700">{n.run.name}</span>
                      <span className="block text-xs text-ink-500">{n.run.town}</span>
                    </span>
                    <span className="tabular inline-flex shrink-0 items-center gap-1 rounded-full bg-pine-50 px-2.5 py-1 text-xs font-semibold text-pine-700">
                      {formatMiles(n.miles)}
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" strokeWidth={2} aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
            <Link href={`/westchester/${run.townSlug}`} className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-pine-700 hover:text-pine-900">
              More dog runs near {run.town}
              <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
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
    </div>
  );
}
