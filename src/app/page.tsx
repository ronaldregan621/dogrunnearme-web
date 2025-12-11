import { dogParks } from '@/data/dogParks';
import { dogFriendlyTrails } from '@/data/dogFriendlyTrails';
import { dogSwimmingSpots } from '@/data/dogSwimmingSpots';
import ParkCard from '@/components/ParkCard';
// import TopParksCarousel from '@/components/TopParksCarousel';
import HeroButtons from '@/components/HeroButtons';
import AboutSection from '@/components/AboutSection';
import { Dog, Fence, Clock, Accessibility, Mountain, Waves } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';
import HeroGameSection from '@/components/HeroGameSection';
import TrailCard from '@/components/TrailCard';

export const metadata: Metadata = {
  title: 'Find a Dog Park Near Me - The Best NYC Dog Parks, Voted by Redditors',
  description: "Looking for a dog park near me in NYC? Discover the best off-leash areas with our complete guide, featuring safety reviews, photos, and community insights. Because dog runs beat dog parks every time.",
};

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section - styled to match Anima layout */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              🐾 NYC&apos;s #1 dog run directory (separate small dog areas, water, shade & safety)
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Find the perfect dog run near you
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8">
              Discover vetted NYC dog runs with separate small dog areas, water fountains, shade, seating,
              accessibility info, and safety ratings—so you know exactly what you&apos;re walking into.
            </p>
            <div className="flex flex-wrap gap-4 justify-center text-sm text-gray-800">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🏃</span>
                <span>{dogParks.length}+ dog runs</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">⭐</span>
                <span>Safety-first picks</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">💧</span>
                <span>Water & shade filters</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">♿</span>
                <span>Accessibility-friendly spots</span>
              </div>
            </div>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/parks"
                className="inline-flex items-center justify-center px-8 py-3 rounded-lg text-base font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              >
                Browse all NYC dog runs
              </Link>
              <HeroButtons />
            </div>
          </div>
        </div>
      </section>

      {/* Lightweight & visual stats row (Anima-style pills) */}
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
