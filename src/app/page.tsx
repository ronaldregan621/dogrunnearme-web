import { ArrowRight, Building2, Mountain, Phone, Waves } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { dogParks } from '@/data/dogParks';
import RunCard from '@/components/westchester/RunCard';
import SponsorBlock from '@/components/westchester/SponsorBlock';
import { HomeBallGame, HomeMapPreview } from '@/components/HomeClientIslands';
import HeroSearchIsland from '@/components/HeroSearchIsland';
import Container from '@/components/ui/Container';
import CountUp from '@/components/ui/CountUp';
import Icon from '@/components/ui/Icon';
import { IconTile } from '@/components/ui/FeatureBadge';
import { ICONS } from '@/components/ui/icons';
import { collagePhoto, heroPhotos } from '@/lib/westchesterPhotos';
import Rating from '@/components/ui/Rating';
import Reveal from '@/components/ui/Reveal';
import SectionHeader from '@/components/ui/SectionHeader';
import { classifyFree } from '@/lib/filters';
import {
  formatDate,
  listedRuns,
  marketVerifiedDate,
  nearMePoints,
  recommendableRuns,
  runsInTown,
  showableRating,
  toMapRun,
  townPath,
  towns,
} from '@/lib/westchester';
import { searchAliases, searchTowns, searchZips } from '@/lib/searchData';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Dog Runs Near Me in Westchester County, NY | DogRunNearMe',
  description:
    'Find a dog run near you in Westchester County, Fairfield County, or New York City. Search by town or ZIP, see hours, permit costs, small dog areas and directions.',
  path: '/',
});

// Top rated: open runs with a dog park specific Google rating, most reviewed first.
const featured = recommendableRuns
  .filter((r) => showableRating(r))
  .sort((a, b) => (b.google_review_count ?? 0) - (a.google_review_count ?? 0))
  .slice(0, 6);

const QUICK_TOWNS = ['white-plains', 'rye', 'scarsdale', 'new-rochelle', 'yonkers', 'mamaroneck']
  .map((s) => towns.find((t) => t.slug === s))
  .filter((t): t is NonNullable<typeof t> => Boolean(t));

const NYC_BOROUGHS = [
  { slug: 'manhattan', name: 'Manhattan' },
  { slug: 'brooklyn', name: 'Brooklyn' },
  { slug: 'queens', name: 'Queens' },
  { slug: 'bronx', name: 'Bronx' },
  { slug: 'staten-island', name: 'Staten Island' },
];

const HEADLINE = 'Find the best dog run near you';

const freeCount = recommendableRuns.filter((r) => classifyFree(r.permit_cost) === 'yes').length;
const townTiles = [...towns]
  .map((t) => ({ ...t, n: runsInTown(t.name).filter((r) => r.status === 'open' || r.status === 'seasonal_currently_open').length }))
  .sort((a, b) => a.name.localeCompare(b.name));

export default function Home() {
  const top = featured[0];
  const topRating = top ? showableRating(top) : null;
  const mapItems = recommendableRuns.map((r) => ({ run: toMapRun(r), card: null }));

  return (
    <div>
      {/* 1. Hero */}
      <section className="relative overflow-hidden bg-cream">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="float-slow absolute -left-24 top-10 h-72 w-72 rounded-full bg-pine-100/70 blur-2xl" />
          <div className="float-slow-alt absolute right-[-6rem] top-[-4rem] h-96 w-96 rounded-full bg-sun-200/60 blur-3xl" />
          <div className="float-slow absolute bottom-[-6rem] left-1/3 h-80 w-80 rounded-full bg-pine-50 blur-2xl" />
          <div className="bg-dots absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
        </div>

        <Container className="relative grid items-center gap-12 pb-28 pt-12 md:pb-36 md:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pb-40 lg:pt-20">
          <div>
            <p className="eyebrow hero-in-block inline-flex items-center gap-1.5 rounded-full bg-white py-1.5 pl-2.5 pr-3 shadow-1">
              <Icon icon={ICONS.address} size={16} />
              Westchester County, NY
            </p>
            <h1 className="text-display-xl mt-5 max-w-[14ch] text-pine-900">
              {HEADLINE.split(' ').map((w, i) => (
                <span key={i} className="hero-in" style={{ animationDelay: `${80 + i * 80}ms` }}>
                  {w}
                  {i < HEADLINE.split(' ').length - 1 ? ' ' : ''}
                </span>
              ))}
            </h1>
            <p className="text-body-lg hero-in-block mt-5 max-w-xl text-ink-700" style={{ animationDelay: '480ms' }}>
              From Bark Dog Park on Brockway Place in White Plains to Abendroth in Port Chester and Playland Dog Beach in
              Rye, we list {listedRuns.length} Westchester runs with the hours, permit cost, and posted rules each town
              publishes, plus the date we last checked the source.
            </p>

            <div className="hero-in-block mt-8 max-w-2xl" style={{ animationDelay: '560ms' }}>
              <HeroSearchIsland
                towns={searchTowns}
                zips={searchZips}
                aliases={searchAliases}
                nearMeRuns={nearMePoints()}
              />
            </div>

            <div className="hero-in-block mt-7" style={{ animationDelay: '640ms' }}>
              <p className="text-sm font-semibold text-ink-500">Popular towns</p>
              <ul className="chip-rail -mx-5 mt-2 flex gap-2 overflow-x-auto px-5 py-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
                {QUICK_TOWNS.map((t) => (
                  <li key={t.slug} className="shrink-0">
                    <Link
                      href={townPath(t.slug)}
                      className="motion-lift inline-flex min-h-11 items-center rounded-full border border-line bg-white px-4 text-sm font-semibold text-ink-900 shadow-1 transition-[transform,box-shadow,background-color,border-color] duration-150 ease-out-expo hover:-translate-y-px hover:border-pine-300 hover:bg-pine-50 hover:shadow-2 active:scale-[.96]"
                    >
                      {t.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Photo collage: owner approved illustrative scenes (not photos of a specific park). On small screens
              only the main photo shows, as a wide rounded image under the search. */}
          <div data-hero-collage className="relative h-[240px] sm:h-[320px] lg:h-[480px]">
            <div
              className="hero-in-block absolute inset-0 overflow-hidden rounded-xl border-4 border-white bg-pine-100 shadow-3 lg:inset-auto lg:right-4 lg:top-0 lg:h-[300px] lg:w-[78%] lg:rotate-2"
              style={{ animationDelay: '300ms' }}
            >
              <Image
                src={heroPhotos.main.src}
                alt={heroPhotos.main.alt}
                fill
                priority
                quality={75}
                sizes="(min-width: 1024px) 420px, (min-width: 768px) 720px, 100vw"
                className="object-cover"
              />
            </div>
            <div
              className="hero-in-block absolute bottom-2 left-0 hidden h-[230px] w-[56%] -rotate-2 overflow-hidden rounded-xl border-4 border-white bg-pine-100 shadow-3 lg:block"
              style={{ animationDelay: '420ms' }}
            >
              <Image src={heroPhotos.secondary.src} alt={heroPhotos.secondary.alt} fill quality={70} sizes="300px" className="object-cover" />
            </div>
            <div
              className="hero-in-block absolute bottom-16 right-0 hidden h-[170px] w-[40%] rotate-[1.5deg] overflow-hidden rounded-xl border-4 border-white bg-pine-100 shadow-3 lg:block"
              style={{ animationDelay: '540ms' }}
            >
              <Image src={collagePhoto.src} alt={collagePhoto.alt} fill quality={70} sizes="220px" className="object-cover" />
            </div>
            {top && topRating ? (
              <div className="hero-in-block absolute left-6 top-24 hidden w-64 rounded-lg border border-line bg-white/95 p-4 shadow-4 backdrop-blur lg:block" style={{ animationDelay: '700ms' }}>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-500">Most reviewed run</p>
                <p className="mt-1 font-display text-lg font-bold leading-snug text-ink-900">{top.name}</p>
                <p className="text-sm text-ink-500">{top.town}, NY</p>
                <Rating value={topRating.rating} count={topRating.count} size="sm" className="mt-2" />
              </div>
            ) : null}
            <div className="hero-in-block absolute right-8 top-[290px] hidden items-center gap-2 rounded-full bg-pine-800 py-2 pl-3 pr-4 text-sm font-semibold text-white shadow-3 lg:inline-flex" style={{ animationDelay: '820ms' }}>
              <Icon icon={ICONS.verified} size={16} className="text-pine-300" />
              Verified {formatDate(marketVerifiedDate)}
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Stats strip, overlapping the hero */}
      <Container className="relative z-10 -mt-16 md:-mt-20">
        <Reveal as="div" className="rounded-xl border border-line bg-white p-2 shadow-3">
          <dl className="grid grid-cols-2 divide-line md:grid-cols-4 md:divide-x">
            <div className="p-5 md:p-6">
              <dt className="text-sm font-medium text-ink-500">Dog runs listed</dt>
              <dd className="mt-1 font-display text-4xl font-bold text-pine-800">
                <CountUp value={listedRuns.length} className="tabular" />
              </dd>
            </div>
            <div className="p-5 md:p-6">
              <dt className="text-sm font-medium text-ink-500">Town pages</dt>
              <dd className="mt-1 font-display text-4xl font-bold text-pine-800">
                <CountUp value={towns.length} className="tabular" />
              </dd>
            </div>
            <div className="p-5 md:p-6">
              <dt className="text-sm font-medium text-ink-500">Free to use, no permit fee</dt>
              <dd className="mt-1 font-display text-4xl font-bold text-pine-800">
                <CountUp value={freeCount} className="tabular" />
              </dd>
            </div>
            <div className="p-5 md:p-6">
              <dt className="text-sm font-medium text-ink-500">Last verified</dt>
              <dd className="mt-2 flex items-center gap-2 text-lg font-bold text-ink-900">
                <Icon icon={ICONS.lastChecked} size={20} className="text-pine-600" />
                {formatDate(marketVerifiedDate)}
              </dd>
            </div>
          </dl>
        </Reveal>
      </Container>

      {/* 3. Explore the map */}
      <section aria-labelledby="map-heading" className="py-16 md:py-24">
        <Container>
          <Reveal>
            <SectionHeader
              id="map-heading"
              eyebrow="Dog park map"
              title="Explore the Westchester map"
              intro="Filter for free entry, a small dog area, water, shade, or a fence when our sources confirm it. Open a pin for that run's hours and permit line."
            />
          </Reveal>
          <Reveal className="mt-8">
            <HomeMapPreview items={mapItems} />
          </Reveal>
        </Container>
      </section>

      {/* 4. Top rated */}
      <section id="top-rated" aria-labelledby="featured-heading" className="bg-cream py-16 md:py-24">
        <Container>
          <Reveal>
            <SectionHeader
              id="featured-heading"
              eyebrow="Top rated"
              title="Top rated dog runs in Westchester"
              intro={`Open runs with a Google rating for the dog park itself, most reviewed first, as of ${formatDate(marketVerifiedDate)}.`}
              link={{ href: '/westchester/best-dog-runs', label: 'See the full ranking' }}
            />
          </Reveal>
          <Reveal as="ul" stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((r) => (
              <RunCard key={r.id} run={r} />
            ))}
          </Reveal>
        </Container>
      </section>

      {/* 5. Browse by town */}
      <section aria-labelledby="towns-heading" className="py-16 md:py-24">
        <Container>
          <Reveal>
            <SectionHeader
              id="towns-heading"
              eyebrow="Browse by town"
              title="Dog runs by town"
              intro={`All ${towns.length} town pages. Towns without a run of their own show the closest open runs instead.`}
            />
          </Reveal>
          <Reveal as="ul" stagger className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {townTiles.map((t) => (
              <Link
                key={t.slug}
                href={townPath(t.slug)}
                className="group motion-lift flex min-h-14 items-center justify-between gap-2 rounded-full border border-line bg-white py-2 pl-5 pr-2 shadow-1 transition-[transform,box-shadow,border-color,background-color] duration-[250ms] ease-out-expo hover:-translate-y-0.5 hover:border-pine-300 hover:shadow-3"
              >
                <span className="font-semibold leading-tight text-ink-900">{t.name}</span>
                <span
                  className={
                    t.n > 0
                      ? 'tabular shrink-0 rounded-full bg-pine-100 px-2.5 py-1 text-xs font-bold text-pine-800'
                      : 'shrink-0 rounded-full bg-cream px-2.5 py-1 text-xs font-semibold text-ink-500'
                  }
                >
                  {t.n > 0 ? `${t.n} ${t.n === 1 ? 'run' : 'runs'}` : 'Nearest'}
                </span>
              </Link>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* 6. Sponsor band */}
      <section aria-label="Featured local sponsor" className="pb-16 md:pb-24">
        <Container>
          <Reveal>
            <SponsorBlock layout="wide" className="md:p-8" />
          </Reveal>
        </Container>
      </section>

      {/* 7. NYC band */}
      <section aria-labelledby="nyc-heading" className="pb-16 md:pb-24">
        <Container>
          <Reveal className="relative overflow-hidden rounded-xl bg-pine-800 p-8 text-white shadow-4 md:p-12">
            <div aria-hidden="true" className="bg-dots-light pointer-events-none absolute inset-0" />
            <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-pine-600/50 blur-3xl" />
            <div className="relative grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
              <div>
                <p className="eyebrow inline-flex items-center gap-2 text-sun-400">
                  <Icon icon={Building2} size={16} />
                  Also covering New York City
                </p>
                <h2 id="nyc-heading" className="text-h2 mt-3 text-white">
                  Dog parks in New York City
                </h2>
                <p className="text-body-lg mt-3 max-w-xl text-pine-100">
                  Browse {dogParks.length} New York City listings alongside Westchester and Fairfield County parks on one
                  directory, or open the NYC hub for borough pages, trails, and swimming spots.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/parks"
                    className="motion-lift inline-flex min-h-12 items-center gap-2 rounded-md bg-sun-500 px-5 font-semibold text-pine-900 shadow-1 transition-[transform,box-shadow] duration-[250ms] ease-out-expo hover:-translate-y-px hover:shadow-sun focus-visible:outline-white"
                  >
                    Dog parks near me
                    <Icon icon={ArrowRight} size={20} />
                  </Link>
                  <Link
                    href="/nyc"
                    className="inline-flex min-h-12 items-center gap-2 rounded-md px-4 font-semibold text-white ring-1 ring-inset ring-white/25 transition-colors hover:bg-white/10 focus-visible:outline-white"
                  >
                    NYC hub
                  </Link>
                  <Link href="/trails" className="inline-flex min-h-12 items-center gap-2 rounded-md px-4 font-semibold text-white ring-1 ring-inset ring-white/25 transition-colors hover:bg-white/10 focus-visible:outline-white">
                    <Icon icon={Mountain} size={20} />
                    Trails
                  </Link>
                  <Link href="/swimming" className="inline-flex min-h-12 items-center gap-2 rounded-md px-4 font-semibold text-white ring-1 ring-inset ring-white/25 transition-colors hover:bg-white/10 focus-visible:outline-white">
                    <Icon icon={Waves} size={20} />
                    Swimming
                  </Link>
                  <Link href="/emergency-vets" className="inline-flex min-h-12 items-center gap-2 rounded-md px-4 font-semibold text-white ring-1 ring-inset ring-white/25 transition-colors hover:bg-white/10 focus-visible:outline-white">
                    <Icon icon={Phone} size={20} />
                    Emergency vets
                  </Link>
                  <Link href="/dog-groomers" className="inline-flex min-h-12 items-center gap-2 rounded-md px-4 font-semibold text-white ring-1 ring-inset ring-white/25 transition-colors hover:bg-white/10 focus-visible:outline-white">
                    Dog groomers
                  </Link>
                  <Link href="/dog-daycare" className="inline-flex min-h-12 items-center gap-2 rounded-md px-4 font-semibold text-white ring-1 ring-inset ring-white/25 transition-colors hover:bg-white/10 focus-visible:outline-white">
                    Dog daycare
                  </Link>
                  <Link href="/dog-friendly-restaurants" className="inline-flex min-h-12 items-center gap-2 rounded-md px-4 font-semibold text-white ring-1 ring-inset ring-white/25 transition-colors hover:bg-white/10 focus-visible:outline-white">
                    Dog friendly restaurants
                  </Link>
                  <Link href="/low-cost-vets" className="inline-flex min-h-12 items-center gap-2 rounded-md px-4 font-semibold text-white ring-1 ring-inset ring-white/25 transition-colors hover:bg-white/10 focus-visible:outline-white">
                    Low cost vet care
                  </Link>
                </div>
              </div>
              <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2">
                {NYC_BOROUGHS.map((b) => (
                  <li key={b.slug}>
                    <Link
                      href={`/nyc/${b.slug}`}
                      className="flex min-h-12 items-center justify-between gap-2 rounded-md bg-white/10 px-4 text-sm font-semibold text-white ring-1 ring-inset ring-white/15 transition-colors hover:bg-white/20 focus-visible:outline-white"
                    >
                      Dog parks in {b.name}
                      <Icon icon={ArrowRight} size={16} className="opacity-70" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 8. How we check (footer "Our story" anchor) */}
      <section id="about" aria-labelledby="about-heading" className="pb-16 md:pb-24">
        <Container>
          <Reveal className="grid gap-8 rounded-xl border border-line bg-white p-8 shadow-2 md:grid-cols-[auto_1fr] md:p-10">
            <IconTile icon={ICONS.verified} tone="pine" size="lg" />
            <div>
              <h2 id="about-heading" className="text-h2">
                How we check every listing
              </h2>
              <p className="prose-width mt-3 text-ink-700">
                For each Westchester run we read the page from the town, village, city, or county that operates it, then copy
                the hours, permit cost, and rules from there. New Rochelle&apos;s Ward Acres permit page, White Plains
                membership PDF, and Westchester County Parks Be Informed page are the kinds of sources we use. When a detail
                is missing we write &ldquo;Not listed&rdquo; instead of guessing. Every run page shows the date we checked it,
                and you can report a change from that page.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 9. The ball game, kept from the original site */}
      <section aria-labelledby="game-heading" data-ball-game className="overflow-x-clip pb-4">
        <Container>
          <HomeBallGame />
        </Container>
      </section>
    </div>
  );
}
