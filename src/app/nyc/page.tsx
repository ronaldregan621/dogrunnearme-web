import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { dogParks } from '@/data/dogParks';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import Container from '@/components/ui/Container';
import Icon from '@/components/ui/Icon';
import Reveal from '@/components/ui/Reveal';
import SectionHeader from '@/components/ui/SectionHeader';
import { fitDescriptionVariants, fitTitle, itemListJsonLd, pageMeta } from '@/lib/seo';
import { BOROUGHS, boroughPhrase } from '@/lib/nycSeo';

const PATH = '/nyc';

export const metadata: Metadata = pageMeta({
  title: fitTitle(['NYC Dog Parks by Borough: Dog Runs Near You', 'NYC Dog Parks by Borough | DogRunNearMe', 'NYC Dog Parks by Borough']),
  description: fitDescriptionVariants([
    [
      [
        `Browse ${dogParks.length} NYC dog parks in Manhattan, Brooklyn, Queens, the Bronx and Staten Island. See each borough and every park page.`,
      ],
      ['Also see Westchester dog runs.', 'Plus Westchester dog runs.'],
    ],
  ]),
  path: PATH,
});

function parksIn(borough: string) {
  return dogParks.filter((p) => p.location.borough.toLowerCase() === borough.toLowerCase());
}

export default function NycIndexPage() {
  const boroughLists = BOROUGHS.map((b) => ({ ...b, parks: parksIn(b.name) }));

  return (
    <div>
      <JsonLd
        data={itemListJsonLd(
          'New York City dog parks by borough',
          BOROUGHS.map((b) => ({ name: `Dog parks in ${b.name}`, path: `/nyc/${b.slug}` })),
        )}
      />

      <section className="relative overflow-hidden bg-cream">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="float-slow absolute -right-20 -top-24 h-72 w-72 rounded-full bg-sun-200/50 blur-3xl" />
          <div className="bg-dots absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
        </div>
        <Container className="relative pb-12 pt-6 md:pb-14 md:pt-8">
          <Breadcrumbs
            path={PATH}
            items={[
              { name: 'Home', href: '/' },
              { name: 'NYC Dog Parks' },
            ]}
          />
          <div className="mt-8 max-w-3xl">
            <p className="eyebrow">New York City</p>
            <h1 className="text-h1 mt-3 text-pine-900">Dog parks in New York City</h1>
            <div data-page-unique className="mt-4 space-y-4 text-ink-700">
              <p className="text-body-lg">
                Our NYC guide lists {dogParks.length} dog parks across five boroughs. Pick a borough below, or jump straight to a
                park page for amenities and directions. For dog runs north of the city, see our{' '}
                <Link href="/westchester" className="font-semibold text-pine-700 underline underline-offset-4">
                  Westchester dog runs
                </Link>
                .
              </p>
              <p>
                Borough counts in this directory:{' '}
                {boroughLists
                  .map((b) => `${b.name} (${b.parks.length} ${b.parks.length === 1 ? 'park' : 'parks'})`)
                  .join('; ')}
                . Each borough page repeats that list with street addresses, open hours, and amenity flags from the same data
                file. We do not invent crowd scores, visitor reviews, or made up safety scores.
              </p>
              <p>
                Citywide leash hour basics live on{' '}
                <Link href="/dog-rules" className="font-semibold text-pine-700 underline underline-offset-4">
                  NYC dog rules
                </Link>
                . Trails and swimming spots that are not fenced runs are on{' '}
                <Link href="/trails" className="font-semibold text-pine-700 underline underline-offset-4">
                  dog friendly trails
                </Link>
                {' '}and{' '}
                <Link href="/swimming" className="font-semibold text-pine-700 underline underline-offset-4">
                  dog swimming spots
                </Link>
                . Permit and leash rules for towns north of the city are collected on{' '}
                <Link href="/westchester/dog-park-rules" className="font-semibold text-pine-700 underline underline-offset-4">
                  Westchester dog park rules
                </Link>
                .
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/parks"
                className="inline-flex min-h-12 items-center gap-2 rounded-md bg-pine-700 px-5 font-semibold text-white shadow-1 transition-[transform,box-shadow] duration-[250ms] ease-out-expo hover:-translate-y-px hover:bg-pine-800 hover:shadow-2"
              >
                All NYC dog parks
                <Icon icon={ArrowRight} size={20} />
              </Link>
              <Link
                href="/trails"
                className="inline-flex min-h-12 items-center gap-2 rounded-md px-4 font-semibold text-pine-800 ring-1 ring-inset ring-line transition-colors hover:bg-white"
              >
                Dog friendly trails
              </Link>
              <Link
                href="/swimming"
                className="inline-flex min-h-12 items-center gap-2 rounded-md px-4 font-semibold text-pine-800 ring-1 ring-inset ring-line transition-colors hover:bg-white"
              >
                Dog swimming spots
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="boroughs-heading" className="py-12 md:py-16">
        <Container>
          <SectionHeader id="boroughs-heading" eyebrow="Boroughs" title="Browse NYC dog parks by borough" />
          <Reveal as="ul" stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {boroughLists.map((b) => (
              <li key={b.slug}>
                <Link
                  href={`/nyc/${b.slug}`}
                  className="group motion-lift flex h-full min-h-28 flex-col justify-between rounded-lg border border-line bg-white p-5 shadow-2 transition-[transform,box-shadow] duration-[250ms] ease-out-expo hover:-translate-y-1 hover:shadow-3"
                >
                  <span>
                    <span className="block font-display text-xl font-bold text-ink-900 group-hover:text-pine-700">
                      Dog parks in {boroughPhrase(b.name)}
                    </span>
                    <span className="mt-1 block text-sm text-ink-500">
                      {b.parks.length} {b.parks.length === 1 ? 'park' : 'parks'} listed
                    </span>
                  </span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-pine-700">
                    View borough
                    <Icon icon={ArrowRight} size={16} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </Reveal>
        </Container>
      </section>

      <section aria-labelledby="parks-heading" className="bg-cream py-12 md:py-16">
        <Container>
          <SectionHeader
            id="parks-heading"
            eyebrow="Every park"
            title="All New York City dog parks"
            intro="Each park page shows amenities and directions. We do not invent safety scores, reviews or crowd levels."
          />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {dogParks.map((park) => (
              <li key={park.id}>
                <Link
                  href={`/park/${park.slug}`}
                  className="group motion-lift flex min-h-16 items-center justify-between gap-3 rounded-lg border border-line bg-white p-4 shadow-1 transition-[transform,box-shadow] duration-150 ease-out-expo hover:-translate-y-px hover:shadow-2"
                >
                  <span className="min-w-0">
                    <span className="block font-semibold leading-snug text-ink-900 group-hover:text-pine-700">{park.name}</span>
                    <span className="block text-xs text-ink-500">
                      {park.location.address}, {park.location.borough}
                      {`. ${park.hours.close ? `Hours ${park.hours.open} to ${park.hours.close}` : park.hours.open}`}
                      {park.features.separateAreas ? ', separate areas' : ''}
                      {park.features.waterFountain ? ', water fountain' : ''}
                      {park.features.shade ? ', shade' : ''}
                    </span>
                  </span>
                  <Icon icon={ArrowRight} size={16} className="shrink-0 text-pine-600 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </div>
  );
}
