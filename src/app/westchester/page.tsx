import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Icon from '@/components/ui/Icon';
import { IconTile } from '@/components/ui/FeatureBadge';
import { ICONS } from '@/components/ui/icons';
import { fitDescription, fitTitle, itemListJsonLd, pageMeta } from '@/lib/seo';
import JsonLd from '@/components/seo/JsonLd';
import {
  allRuns,
  countsByStatus,
  formatDate,
  listedRuns,
  marketVerifiedDate,
  nearMePoints,
  runsInTown,
  toMapRun,
  townPath,
  towns,
} from '@/lib/westchester';
import { searchAliases, searchTowns, searchZips } from '@/lib/searchData';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import RunCard from '@/components/westchester/RunCard';
import TownSearch from '@/components/westchester/TownSearch';
import NearMe from '@/components/westchester/NearMe';
import SponsorBlock from '@/components/westchester/SponsorBlock';
import WestchesterExplorer from '@/components/westchester/WestchesterExplorer';
import Container from '@/components/ui/Container';
import Reveal from '@/components/ui/Reveal';
import SectionHeader from '@/components/ui/SectionHeader';

const counts = countsByStatus(listedRuns);
const listedTownNames = Array.from(new Set(listedRuns.map((r) => r.town)));
const fencedCount = listedRuns.filter((r) => /^yes/i.test(r.fenced) && r.status !== 'closed').length;
const smallDogCount = listedRuns.filter((r) => /^yes/i.test(r.small_dog_section) && r.status !== 'closed').length;
const uncertainRuns = allRuns.filter((r) => r.status === 'uncertain');

export const metadata: Metadata = pageMeta({
  title: fitTitle(['Dog Runs in Westchester County, NY: Map and Permits', 'Dog Runs in Westchester County, NY: Map, Hours and Permits']),
  description: fitDescription(
    [`Every public dog run and dog park we have verified in Westchester County, NY: ${listedRuns.length} runs in ${listedTownNames.length} towns.`],
    [['Hours, permit costs, small dog areas and a map.', 'Hours, permits and a map.'], `Last checked ${formatDate(marketVerifiedDate)}.`],
  ),
  path: '/westchester',
});

const townPill =
  'group motion-lift inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-white px-4 text-sm font-semibold text-ink-900 shadow-1 transition-[transform,box-shadow,border-color,background-color] duration-150 ease-out-expo hover:-translate-y-px hover:border-pine-300 hover:bg-pine-50 hover:shadow-2 active:scale-[.96]';

export default function WestchesterHubPage() {
  const openNow = listedRuns.filter((r) => r.status !== 'closed');
  const closed = listedRuns.filter((r) => r.status === 'closed');
  const withRuns = towns.filter((t) => t.has_runs);
  const withoutRuns = towns.filter((t) => !t.has_runs);

  return (
    <div>
      <JsonLd data={itemListJsonLd('Dog runs in Westchester County, NY', listedRuns.map((r) => ({ name: r.name, path: r.path })))} />
      {/* Hero band */}
      <section className="relative overflow-hidden bg-cream">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="float-slow absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sun-200/60 blur-3xl" />
          <div className="bg-dots absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
        </div>
        <Container className="relative pb-12 pt-6 md:pb-16 md:pt-8">
          <Breadcrumbs path="/westchester" items={[{ name: 'Home', href: '/' }, { name: 'Westchester' }]} />
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <p className="eyebrow">Westchester County</p>
              <h1 className="text-h1 mt-3 text-pine-900">Dog Runs in Westchester County, NY</h1>
              <p className="text-body-lg prose-width mt-4 text-ink-700">
                We list {listedRuns.length} dog runs, dog parks and dog areas across {listedTownNames.length} Westchester
                towns. {counts.open} are open, {counts.seasonal_currently_open} is a seasonal dog beach that is open now,
                and {counts.closed} is closed for construction. {fencedCount} of the open places are listed as fenced, and{' '}
                {smallDogCount} have a separate small dog area. Each listing shows hours, permit rules and costs as the
                town or park operator publishes them, and we link to that source.
              </p>
              <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white py-1.5 pl-2.5 pr-3 text-sm font-semibold text-pine-700 shadow-1">
                <Icon icon={ICONS.verified} size={16} />
                Last verified {formatDate(marketVerifiedDate)}
              </p>
            </div>

            <section id="near-me" aria-labelledby="find-heading" className="rounded-xl border border-line bg-white p-5 shadow-3 md:p-6">
              <h2 id="find-heading" className="text-h3 text-ink-900">
                Find the dog run closest to you
              </h2>
              <TownSearch towns={searchTowns} zips={searchZips} aliases={searchAliases} size="md" className="mt-4" />
              <NearMe runs={nearMePoints()} autoFromHash className="mt-3" />
            </section>
          </div>
        </Container>
      </section>

      {/* Split list and map */}
      <section aria-labelledby="open-heading" className="py-12 md:py-16">
        <Container>
          <SectionHeader
            id="open-heading"
            eyebrow="Map and list"
            title="Dog park map: open dog runs in Westchester"
            intro="Many runs need a permit or a dog license, and some are open to residents only, so check the permit line before you drive over."
          />
          <div className="mt-6">
            <WestchesterExplorer
              stickyChips
              items={openNow.map((r) => ({ run: toMapRun(r), card: <RunCard run={r} /> }))}
              insert={<SponsorBlock layout="wide" />}
            />
          </div>
        </Container>
      </section>

      {closed.length > 0 ? (
        <section aria-labelledby="closed-heading" className="pb-12 md:pb-16">
          <Container>
            <SectionHeader id="closed-heading" eyebrow="Status" title="Closed right now" />
            <Reveal as="ul" stagger className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {closed.map((r) => (
                <RunCard key={r.id} run={r} />
              ))}
            </Reveal>
          </Container>
        </section>
      ) : null}

      <section aria-labelledby="towns-heading" className="bg-cream py-12 md:py-20">
        <Container>
          <Reveal>
            <SectionHeader
              id="towns-heading"
              eyebrow="Browse by town"
              title="Dog parks by town"
              intro={`${towns.length} town pages. Towns without a run of their own list the closest open runs instead.`}
            />
          </Reveal>
          <h3 className="text-h3 mt-10 text-ink-900">Towns with a dog run</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {withRuns.map((t) => {
              const n = runsInTown(t.name).filter((r) => r.status !== 'uncertain').length;
              return (
                <li key={t.slug}>
                  <Link href={townPath(t.slug)} className={townPill}>
                    {t.name}
                    {n > 0 ? (
                      <span className="tabular rounded-full bg-pine-100 px-2 py-0.5 text-xs font-bold text-pine-800">
                        <span className="sr-only">(</span>
                        {n}
                        <span className="sr-only">)</span>
                      </span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
          <h3 className="text-h3 mt-10 text-ink-900">Nearest dog runs to towns without one</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {withoutRuns.map((t) => (
              <li key={t.slug}>
                <Link href={townPath(t.slug)} className={townPill}>
                  Near {t.name}
                  <Icon icon={ArrowRight} size={16} className="text-pine-600 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Container className="py-12 md:py-16">
        {uncertainRuns.length > 0 ? (
          <section aria-labelledby="unconfirmed-heading" className="flex gap-4 rounded-lg border border-line bg-white p-6 shadow-2">
            <IconTile icon={ICONS.uncertain} tone="neutral" size="lg" />
            <div>
              <h2 id="unconfirmed-heading" className="text-h3 text-ink-900">
                Not included in this list
              </h2>
              <p className="mt-2 text-ink-700">
                Some guides mention an off leash dog beach in Larchmont. Official Larchmont Manor Park rules say dogs must be
                leashed, so we do not list it as a dog run.{' '}
                {uncertainRuns.map((r) => (
                  <Link key={r.id} href={r.path} className="font-semibold text-pine-700 underline underline-offset-4">
                    Read what we found
                  </Link>
                ))}
                .
              </p>
            </div>
          </section>
        ) : null}

        <p className="mt-8 text-ink-700">
          Want a shortlist? See the{' '}
          <Link href="/westchester/best-dog-runs" className="font-semibold text-pine-700 underline underline-offset-4">
            best dog runs in Westchester
          </Link>
          , ranked by Google reviews. For permits and posted rules, read{' '}
          <Link href="/westchester/dog-park-rules" className="font-semibold text-pine-700 underline underline-offset-4">
            dog park rules by town
          </Link>
          . For Playland dates and closed listings, see{' '}
          <Link href="/westchester/seasonal-conditions" className="font-semibold text-pine-700 underline underline-offset-4">
            seasonal conditions
          </Link>
          . Driving into Connecticut? Start with the{' '}
          <Link href="/fairfield-county" className="font-semibold text-pine-700 underline underline-offset-4">
            Fairfield County dog park guide
          </Link>
          . Looking for New York City? See our{' '}
          <Link href="/parks" className="font-semibold text-pine-700 underline underline-offset-4">
            NYC dog parks
          </Link>
          .
        </p>
      </Container>
    </div>
  );
}
