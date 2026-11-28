import { dogParks } from '@/data/dogParks';
import { dogFriendlyTrails } from '@/data/dogFriendlyTrails';
import { dogSwimmingSpots } from '@/data/dogSwimmingSpots';
import ParkCard from '@/components/ParkCard';
// import TopParksCarousel from '@/components/TopParksCarousel';
import AboutSection from '@/components/AboutSection';
import { Dog, Fence, Clock, Accessibility, Mountain, Waves } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';
import HeroGameSection from '@/components/HeroGameSection';
import TrailCard from '@/components/TrailCard';
import TownSearch from '@/components/westchester/TownSearch';
import NearMe from '@/components/westchester/NearMe';
import RunCard from '@/components/westchester/RunCard';
import RunIllustration from '@/components/westchester/RunIllustration';
import { formatDate, listedRuns, marketVerifiedDate, nearMePoints, recommendableRuns, showableRating, towns } from '@/lib/westchester';
import { searchAliases, searchTowns, searchZips } from '@/lib/searchData';

export const metadata: Metadata = {
  title: { absolute: 'Dog Runs Near Me in Westchester and NYC | DogRunNearMe' },
  description:
    'Find a dog run near you in Westchester County or New York City. Search by town or ZIP, see hours, permit costs, small dog areas and directions for each run.',
};

// Featured: open runs with a dog park specific Google rating, most reviewed first.
const featured = recommendableRuns
  .filter((r) => showableRating(r))
  .sort((a, b) => (b.google_review_count ?? 0) - (a.google_review_count ?? 0))
  .slice(0, 6);

const NYC_BOROUGHS = [
  { slug: 'manhattan', name: 'Manhattan' },
  { slug: 'brooklyn', name: 'Brooklyn' },
  { slug: 'queens', name: 'Queens' },
  { slug: 'bronx', name: 'Bronx' },
  { slug: 'staten-island', name: 'Staten Island' },
];

export default function Home() {
  const listedTownCount = new Set(listedRuns.map((r) => r.town)).size;
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero: search by town or ZIP, and Near me */}
      <section className="border-b border-[var(--wc-line)] bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr] lg:px-8 lg:py-20">
          <div>
            <p className="inline-block rounded-full bg-[var(--wc-sun-soft)] px-4 py-1.5 text-sm font-semibold text-[#7a5600]">
              Westchester County and New York City
            </p>
            <h1 className="font-display mt-4 text-4xl leading-tight text-[var(--wc-ink)] sm:text-5xl">
              Find dog runs near me, with hours and permit rules
            </h1>
            <p className="mt-4 text-lg text-[var(--wc-body)]">
              We list {listedRuns.length} dog runs and dog parks in {listedTownCount} Westchester towns, plus our New York City
              favorites. Each listing shows the hours, permit cost and small dog area as the town or park publishes them.
            </p>
            <div className="mt-8 space-y-4">
              <TownSearch towns={searchTowns} zips={searchZips} aliases={searchAliases} />
              <NearMe runs={nearMePoints()} />
            </div>
          </div>
          <RunIllustration className="hidden h-72 w-full rounded-3xl md:block" />
        </div>
      </section>

      {/* Featured Westchester runs */}
      <section aria-labelledby="featured-heading" className="bg-[var(--wc-green-soft)]/50">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 id="featured-heading" className="font-display text-3xl text-[var(--wc-ink)]">
              Popular dog runs in Westchester
            </h2>
            <p className="mt-2 text-[var(--wc-body)]">
              The open Westchester runs with the most Google reviews for the dog park itself, as of{' '}
              {formatDate(marketVerifiedDate)}.
            </p>
          </div>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((r) => (
              <li key={r.id}>
                <RunCard run={r} />
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/westchester"
              className="inline-flex min-h-12 items-center rounded-xl bg-[var(--wc-green)] px-6 font-semibold text-white transition hover:bg-[var(--wc-green-dark)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wc-green-dark)]"
            >
              See the Westchester map and all {listedRuns.length} runs
            </Link>
            <span className="text-sm text-[var(--wc-muted)]">{towns.length} town pages, including nearest runs for towns without one</span>
          </div>
        </div>
      </section>

      {/* NYC link */}
      <section aria-labelledby="nyc-heading" className="border-t border-gray-100 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 id="nyc-heading" className="font-display text-3xl text-[var(--wc-ink)]">
            Dog parks in New York City
          </h2>
          <p className="mt-2 max-w-2xl text-[var(--wc-body)]">
            Our NYC guide covers {dogParks.length} dog runs in Manhattan, Brooklyn, Queens, the Bronx and Staten Island,
            with hours and amenities for each one.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              href="/parks"
              className="inline-flex min-h-11 items-center rounded-full bg-[var(--wc-ink)] px-5 text-sm font-semibold text-white transition hover:bg-[var(--wc-green-dark)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wc-green-dark)]"
            >
              All NYC dog parks
            </Link>
            {NYC_BOROUGHS.map((b) => (
              <Link
                key={b.slug}
                href={`/nyc/${b.slug}`}
                className="inline-flex min-h-11 items-center rounded-full border border-[var(--wc-line)] px-4 text-sm text-[var(--wc-ink)] transition hover:border-[var(--wc-green)] hover:bg-[var(--wc-green-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wc-green)]"
              >
                Dog parks in {b.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* NYC stats row */}
      <section className="bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl border border-gray-100 p-5 text-center shadow-sm">
              <Dog className="w-8 h-8 mx-auto text-green-600 mb-2" />
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {dogParks.length}
              </div>
              <p className="text-sm text-gray-600">Dog runs tracked</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 p-5 text-center shadow-sm">
              <Fence className="w-8 h-8 mx-auto text-blue-600 mb-2" />
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {dogParks.filter(park => park.features.separateAreas).length}
              </div>
              <p className="text-sm text-gray-600">Separate small dog areas</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 p-5 text-center shadow-sm">
              <Clock className="w-8 h-8 mx-auto text-purple-600 mb-2" />
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {dogParks.filter(park => park.hours.extendedHours).length}
              </div>
              <p className="text-sm text-gray-600">Extended / late-night hours</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 p-5 text-center shadow-sm">
              <Accessibility className="w-8 h-8 mx-auto text-orange-500 mb-2" />
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {dogParks.filter(park => park.accessibility.wheelchairAccessible).length}
              </div>
              <p className="text-sm text-gray-600">Wheelchair-accessible entries</p>
            </div>
          </div>
        </div>
      </section>

      {/* Hero game / quiz section (kept, but visually below hero like Anima content blocks) */}
      <section className="bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <HeroGameSection />
        </div>
      </section>

      {/* Featured Parks Grid styled like Anima directory section */}
      <section id="directory" className="bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <div className="inline-block bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold mb-4 uppercase tracking-wide">
              This week&apos;s favorites
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Where NYC dog parents are actually going
            </h2>
            <p className="text-lg text-gray-600">
              A rotating set of dog runs with strong safety scores, separate small dog areas,
              and real-world amenities like shade, seating, and water.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {dogParks.slice(0, 6).map((park) => (
              <ParkCard key={park.id} park={park} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/parks"
              className="inline-flex items-center justify-center bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              See all NYC dog runs
            </Link>
          </div>
        </div>
      </section>

      {/* Trails & swimming are kept but visually simplified to feel like Anima sub-sections */}
      <section className="bg-white border-t border-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center justify-center gap-3">
              <Mountain className="w-8 h-8 text-green-600" />
              Paws on the Path
            </h2>
            <p className="text-lg text-gray-600">
              Explore the best dog-friendly hiking and walking trails in and around NYC.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {dogFriendlyTrails.map((trail) => (
              <TrailCard key={trail.id} trail={trail} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              href="/trails"
              className="inline-flex items-center justify-center bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              View all trails
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 border-t border-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center justify-center gap-3">
              <Waves className="w-8 h-8 text-blue-600" />
              Doggie Paddles
            </h2>
            <p className="text-lg text-gray-600">
              Discover NYC&apos;s top dog-friendly swimming spots.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {dogSwimmingSpots.map((spot) => (
              <div
                key={spot.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="h-40 w-full bg-blue-200 flex items-center justify-center">
                  <span className="text-blue-500">Image</span>
                </div>
                <div className="p-4">
                  <div className="text-sm font-semibold text-blue-600">
                    {spot.location.area}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mt-1">
                    {spot.name}
                  </h3>
                  <p className="text-gray-600 text-sm mt-2">
                    {spot.type} ·{' '}
                    <span className="font-medium">{spot.water_quality}</span>
                  </p>
                  <Link
                    href={`/swimming/${spot.slug}`}
                    className="text-blue-600 hover:text-blue-700 font-semibold mt-4 inline-block"
                  >
                    Learn more &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              href="/swimming"
              className="inline-flex items-center justify-center bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              View all swimming spots
            </Link>
          </div>
        </div>
      </section>

      {/* About / trust section at the bottom */}
      <section className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-4">
              Built from real NYC dog park research
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              DogRunNearMe is powered by web scraping, manual vetting, and dog parent feedback
              to spotlight runs with safe separation, real amenities, and clear expectations.
            </p>
          </div>
          <AboutSection />
        </div>
      </section>
    </div>
  );
}
