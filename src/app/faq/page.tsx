import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import { NYC_STATIC } from '@/lib/nycSeo';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import { dogParks } from '@/data/dogParks';

export const metadata: Metadata = pageMeta({ ...NYC_STATIC['/faq'], path: '/faq' });

export default function FAQPage() {
  const boroughCounts = dogParks.reduce<Record<string, number>>((acc, p) => {
    acc[p.location.borough] = (acc[p.location.borough] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <Breadcrumbs path="/faq" className="mb-8" items={[{ name: 'Home', href: '/' }, { name: 'FAQ' }]} />
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 text-lg leading-8 text-gray-600">
            Your top questions about finding the perfect dog park near you in NYC.
          </p>
        </div>
        <div className="mt-10 max-w-2xl mx-auto text-gray-700 space-y-4">
          <p>
            DogRunNearMe lists {dogParks.length} NYC dog parks in this directory, grouped by borough
            ({Object.entries(boroughCounts).map(([b, n]) => `${n} in ${b}`).join(', ')}).
            Park pages show hours, amenity flags, accessibility notes, and a safety rating from our NYC data.
            For county runs, open the{' '}
            <Link href="/westchester" className="text-pine-700 font-semibold hover:underline">
              Westchester dog runs
            </Link>
            {' '}hub and the{' '}
            <Link href="/westchester/dog-park-rules" className="text-pine-700 font-semibold hover:underline">
              rules guide
            </Link>
            .
          </p>
        </div>
        <div className="mt-16">
          <dl className="space-y-10">
            <div>
              <dt className="text-lg font-semibold leading-7 text-gray-900">
                How can I find dog parks within 5 miles of my location?
              </dt>
              <dd className="mt-2 text-base leading-7 text-gray-600">
                The easiest way is to use our{' '}
                <Link href="/parks" className="text-blue-600 hover:underline font-medium">&quot;Find Near Me&quot;</Link>
                {' '}button on the homepage or parks directory. With your permission, it uses your device&apos;s location to automatically sort all parks by distance, showing you the closest options first. It is perfect for finding local dog parks within 5 miles or even closer.
              </dd>
            </div>

            <div>
              <dt className="text-lg font-semibold leading-7 text-gray-900">
                Are there indoor dog parks in NYC?
              </dt>
              <dd className="mt-2 text-base leading-7 text-gray-600">
                While this directory focuses on public, outdoor dog parks, there are a few private, indoor dog parks and doggy daycare facilities in NYC. These typically require a membership or day pass. We recommend searching on Yelp or Google Maps for &quot;indoor dog park&quot; to find the latest options for rainy or cold days.
              </dd>
            </div>

            <div>
              <dt className="text-lg font-semibold leading-7 text-gray-900">
                What&apos;s the difference between a &quot;dog park&quot; and a &quot;dog run&quot;?
              </dt>
              <dd className="mt-2 text-base leading-7 text-gray-600">
                The terms are often used interchangeably in NYC. Generally, a &quot;dog run&quot; is a fenced-off area where dogs can be off-leash, and it might be part of a larger park. A &quot;dog park&quot; might be a larger, dedicated space with more amenities. Our directory includes both, as they all serve the main purpose: giving your dog a safe place to play off-leash.
              </dd>
            </div>

            <div>
              <dt className="text-lg font-semibold leading-7 text-gray-900">
                What makes a park &quot;dog-friendly&quot;?
              </dt>
              <dd className="mt-2 text-base leading-7 text-gray-600">
                All parks in our directory are dog-friendly, meaning they have designated off-leash areas. Key features that make a park especially dog-friendly include separate areas for small and large dogs, access to water fountains, waste bag dispensers, and secure double-gated entries. Our filters allow you to find parks with the specific amenities you and your dog need.
              </dd>
            </div>

            <div>
              <dt className="text-lg font-semibold leading-7 text-gray-900">
                Where else can I take my dog to swim or hike?
              </dt>
              <dd className="mt-2 text-base leading-7 text-gray-600">
                See our{' '}
                <Link href="/swimming" className="text-blue-600 hover:underline font-medium">swimming spots</Link>
                {' '}for lakes and beaches with rules and water quality labels from our data, and{' '}
                <Link href="/trails" className="text-blue-600 hover:underline font-medium">dog friendly trails</Link>
                {' '}for length, difficulty, and leash rules. NYC leash and off leash hour basics are on the{' '}
                <Link href="/dog-rules" className="text-blue-600 hover:underline font-medium">dog rules</Link>
                {' '}page. Longer answers live under{' '}
                <Link href="/questions" className="text-blue-600 hover:underline font-medium">dog park questions</Link>
                .
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
