import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  SITE_URL,
  allRuns,
  amenityText,
  cleanBody,
  cleanText,
  directionsUrl,
  extractUrls,
  firstSentence,
  formatDate,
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
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import StatusBadge from '@/components/westchester/StatusBadge';
import RunCard from '@/components/westchester/RunCard';
import RunIllustration from '@/components/westchester/RunIllustration';
import SponsorBlock from '@/components/westchester/SponsorBlock';
import GearBlock from '@/components/westchester/GearBlock';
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

function SourceLink({ value }: { value: string }) {
  const urls = extractUrls(value);
  if (urls.length === 0) {
    return value ? <span className="text-[var(--wc-muted)]">Source: {cleanBody(value)}</span> : null;
  }
  return (
    <span className="text-[var(--wc-muted)]">
      Source:{' '}
      {urls.map((u, i) => (
        <span key={u}>
          {i > 0 ? ', ' : ''}
          <a href={u} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[var(--wc-green-dark)]">
            {hostOf(u)}
          </a>
        </span>
      ))}
    </span>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 border-b border-[var(--wc-line)] py-3 sm:grid-cols-[11rem_1fr] sm:gap-4">
      <dt className="font-semibold text-[var(--wc-ink)]">{label}</dt>
      <dd className="text-[var(--wc-body)]">{children}</dd>
    </div>
  );
}

function Notice({ run, nearestOpen }: { run: RunWithSlugs; nearestOpen: ReturnType<typeof nearestRuns> }) {
  if (run.status === 'closed') {
    const notes = publicNotes(run);
    return (
      <div role="note" className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-5">
        <p className="font-display text-xl text-red-900">This dog park is closed</p>
        <p className="mt-2 text-red-900">{cleanBody(run.access)}</p>
        {notes.length > 0 ? (
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-red-900">
            {notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        ) : null}
        {nearestOpen[0] ? (
          <p className="mt-3 text-red-900">
            The nearest open run is{' '}
            <Link href={nearestOpen[0].run.path} className="font-semibold underline underline-offset-4">
              {nearestOpen[0].run.name}
            </Link>{' '}
            in {nearestOpen[0].run.town}. More options are listed below.
          </p>
        ) : null}
      </div>
    );
  }
  if (run.status === 'uncertain') {
    return (
      <div role="note" className="mt-6 rounded-2xl border border-gray-300 bg-gray-50 p-5">
        <p className="font-display text-xl text-[var(--wc-ink)]">Not a confirmed off leash area</p>
        <p className="mt-2 text-[var(--wc-body)]">
          Official Larchmont Manor Park rules say dogs must be leashed. Some guides describe an enclosed off leash dog
          beach here, but the Larchmont Manor Park Society has not confirmed one on its own pages. Keep your dog on a leash
          and pick up after it.
        </p>
        {nearestOpen[0] ? (
          <p className="mt-3 text-[var(--wc-body)]">
            For off leash play, the nearest open dog run we list is{' '}
            <Link href={nearestOpen[0].run.path} className="font-semibold text-[var(--wc-green-dark)] underline underline-offset-4">
              {nearestOpen[0].run.name}
            </Link>{' '}
            in {nearestOpen[0].run.town}.
          </p>
        ) : null}
      </div>
    );
  }
  if (run.status === 'seasonal_currently_open') {
    const season = seasonText(run);
    return (
      <div role="note" className="mt-6 rounded-2xl border border-[var(--wc-sun)] bg-[var(--wc-sun-soft)] p-5">
        <p className="font-display text-xl text-[var(--wc-ink)]">Seasonal{season ? `: ${season}` : ''}</p>
        <p className="mt-2 text-[var(--wc-body)]">
          This is a seasonal dog beach, open to dogs only during the season listed by the operator. It is open now.
          {season ? ` The current season runs ${season}.` : ''}
        </p>
      </div>
    );
  }
  return null;
}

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

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Westchester', href: '/westchester' },
            { name: run.town, href: town ? `/westchester/${town.slug}` : undefined },
            { name: run.name },
          ]}
        />

        <header className="mt-6">
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge run={run} showSeason />
            <span className="text-sm font-medium text-[var(--wc-muted)]">{typeLabel(run.type)}</span>
          </div>
          <h1 className="mt-3 font-display text-4xl leading-tight text-[var(--wc-ink)] sm:text-5xl">{run.name}</h1>
          <p className="mt-2 text-lg text-[var(--wc-body)]">
            {cleanBody(run.address)}, {run.city_state_zip}
          </p>
          {aka ? <p className="mt-1 text-sm text-[var(--wc-muted)]">Also known as {aka.split(/;\s*/).join(', ')}</p> : null}
        </header>

        <Notice run={run} nearestOpen={nearby} />

        <RunIllustration className="mt-6 h-40 w-full rounded-2xl sm:h-52" />

        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_18rem]">
          <div>
            <section aria-labelledby="facts-heading">
              <h2 id="facts-heading" className="font-display text-2xl text-[var(--wc-ink)]">
                Hours and location
              </h2>
              <dl className="mt-3">
                <Row label="Hours">
                  {run.hours ? publicText(run.hours) : 'Not listed'}
                  {run.hours_source ? (
                    <span className="mt-1 block text-sm">
                      <SourceLink value={run.hours_source} />
                    </span>
                  ) : null}
                </Row>
                <Row label="Address">
                  {cleanBody(run.address)}, {run.city_state_zip}
                  {run.address_notes ? <span className="mt-1 block text-sm text-[var(--wc-muted)]">{publicText(run.address_notes)}</span> : null}
                </Row>
                <Row label="Run by">{run.operator ? cleanBody(run.operator) : 'Not listed'}</Row>
                {run.size ? <Row label="Size">{cleanBody(run.size)}</Row> : null}
                {rating ? (
                  <Row label="Google rating">
                    {rating.rating.toFixed(1)} out of 5 from {rating.count} reviews, as listed on {formatDate(run.verified_date)}
                  </Row>
                ) : null}
              </dl>
            </section>

            <section aria-labelledby="access-heading" className="mt-10">
              <h2 id="access-heading" className="font-display text-2xl text-[var(--wc-ink)]">
                Access and permits
              </h2>
              <dl className="mt-3">
                <Row label="Who can use it">{run.access ? publicText(run.access) : 'Not listed'}</Row>
                <Row label="Permit cost">
                  {run.permit_cost ? publicText(run.permit_cost) : 'Not listed'}
                  {run.permit_cost_source ? (
                    <span className="mt-1 block text-sm">
                      <SourceLink value={run.permit_cost_source} />
                    </span>
                  ) : null}
                </Row>
              </dl>
            </section>

            <section aria-labelledby="rules-heading" className="mt-10">
              <h2 id="rules-heading" className="font-display text-2xl text-[var(--wc-ink)]">
                Rules
              </h2>
              {rules.length > 0 ? (
                <ul className="mt-3 list-disc space-y-1 pl-5 text-[var(--wc-body)]">
                  {rules.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-[var(--wc-body)]">Not listed. Check the official source below for posted rules.</p>
              )}
            </section>

            <section aria-labelledby="amenities-heading" className="mt-10">
              <h2 id="amenities-heading" className="font-display text-2xl text-[var(--wc-ink)]">
                Amenities
              </h2>
              <dl className="mt-3">
                <Row label="Small dog area">
                  {amenityText(run.small_dog_section)}
                  {run.small_dog_section_notes ? (
                    <span className="mt-1 block text-sm text-[var(--wc-muted)]">{publicText(run.small_dog_section_notes)}</span>
                  ) : null}
                </Row>
                <Row label="Water">{amenityText(run.water)}</Row>
                <Row label="Shade">{amenityText(run.shade)}</Row>
                <Row label="Surface">{amenityText(run.surface)}</Row>
                <Row label="Parking">{amenityText(run.parking)}</Row>
                <Row label="Fenced">{amenityText(run.fenced)}</Row>
              </dl>
            </section>

            {notes.length > 0 ? (
              <section aria-labelledby="notes-heading" className="mt-10">
                <h2 id="notes-heading" className="font-display text-2xl text-[var(--wc-ink)]">
                  Good to know
                </h2>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-[var(--wc-body)]">
                  {notes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </section>
            ) : null}

            <section aria-labelledby="map-heading" className="mt-10">
              <h2 id="map-heading" className="font-display text-2xl text-[var(--wc-ink)]">
                Map and directions
              </h2>
              <div className="mt-3 overflow-hidden rounded-2xl border border-[var(--wc-line)]">
                <iframe
                  title={`Map of ${run.name} in ${run.town}`}
                  src={osmEmbedUrl(run.latitude, run.longitude)}
                  className="h-72 w-full"
                  loading="lazy"
                />
              </div>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href={directionsUrl(run)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full bg-[var(--wc-green)] px-5 py-2.5 font-semibold text-white transition hover:bg-[var(--wc-green-dark)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wc-green)]"
                >
                  Get directions
                </a>
                <a
                  href={osmLinkUrl(run.latitude, run.longitude)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full border border-[var(--wc-line)] px-5 py-2.5 font-semibold text-[var(--wc-ink)] transition hover:border-[var(--wc-green)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wc-green)]"
                >
                  Open larger map
                </a>
              </div>
              <p className="mt-2 text-xs text-[var(--wc-muted)]">Map data from OpenStreetMap contributors. The pin is approximate.</p>
            </section>

            <section aria-labelledby="nearby-heading" className="mt-10">
              <h2 id="nearby-heading" className="font-display text-2xl text-[var(--wc-ink)]">
                {run.status === 'open' || run.status === 'seasonal_currently_open' ? 'Other dog runs nearby' : 'Nearest open dog runs'}
              </h2>
              <p className="mt-1 text-sm text-[var(--wc-muted)]">Straight line distance from {run.name}.</p>
              <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {nearby.map((n) => (
                  <li key={n.run.id}>
                    <RunCard run={n.run} miles={n.miles} />
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="sources-heading" className="mt-10 rounded-2xl bg-[var(--wc-green-soft)] p-5">
              <h2 id="sources-heading" className="font-display text-xl text-[var(--wc-ink)]">
                Sources
              </h2>
              <p className="mt-2 text-[var(--wc-body)]">Last verified {formatDate(run.verified_date)}.</p>
              {isUrl(run.official_source_url) ? (
                <p className="mt-1 text-[var(--wc-body)]">
                  Official source:{' '}
                  <a
                    href={run.official_source_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[var(--wc-green-dark)] underline underline-offset-4"
                  >
                    {hostOf(run.official_source_url)}
                  </a>
                </p>
              ) : (
                <p className="mt-1 text-[var(--wc-body)]">
                  We could not find an official page for this run. The details above come from the other sources listed here.
                </p>
              )}
              {extraSources.length > 0 ? (
                <p className="mt-1 text-sm text-[var(--wc-muted)]">
                  Other sources:{' '}
                  {extraSources.map((u, i) => (
                    <span key={u}>
                      {i > 0 ? ', ' : ''}
                      <a href={u} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                        {sourceLabel(u)}
                      </a>
                    </span>
                  ))}
                </p>
              ) : null}
            </section>

            <section aria-labelledby="report-heading" data-report-change className="mt-6 rounded-2xl border border-[var(--wc-line)] p-5">
              <h2 id="report-heading" className="font-display text-xl text-[var(--wc-ink)]">
                Report a change
              </h2>
              <p className="mt-2 text-[var(--wc-body)]">
                Did the hours, permit cost or rules at {run.name} change, or is something here wrong? Tell us what you saw. We check
                every report against the official source before we update the page.
              </p>
              <a
                href={reportChangeHref(run.name, `${SITE_URL}${run.path}`)}
                className="mt-3 inline-flex items-center rounded-full border-2 border-[var(--wc-green)] px-5 py-2 font-semibold text-[var(--wc-green-dark)] transition hover:bg-[var(--wc-green-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wc-green)]"
              >
                Report a change to this listing
              </a>
            </section>
          </div>

          <aside className="space-y-6">
            <SponsorBlock townSlug={run.townSlug} townName={run.town} />
            <GearBlock />
            <p className="text-sm text-[var(--wc-muted)]">
              <Link href={`/westchester/${run.townSlug}`} className="font-semibold text-[var(--wc-green-dark)] underline underline-offset-4">
                More dog runs near {run.town}
              </Link>
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
