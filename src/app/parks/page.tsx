import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import FaqSection from '@/components/seo/FaqSection';
import ParksDirectory from '@/components/parks/ParksDirectory';
import Container from '@/components/ui/Container';
import {
  directoryCounts,
  mainDirectoryParks,
  allDirectoryParks,
  westchesterPermitTowns,
} from '@/lib/directoryParks';
import { fitDescriptionVariants, fitTitle, fitWords, itemListJsonLd, pageMeta, type Faq } from '@/lib/seo';
import { fairfieldOpenParks } from '@/lib/fairfield';
import { recommendableRuns } from '@/lib/westchester';
import { dogParks } from '@/data/dogParks';

const PATH = '/parks';

const counts = directoryCounts;

export const metadata: Metadata = pageMeta({
  title: fitTitle([
    'Dog Park Near Me: Westchester, Fairfield, NYC',
    'Dog Parks Near Me in NY and CT',
    'Dog Park Near Me Directory',
  ]),
  description: fitDescriptionVariants([
    [
      [
        `Find a dog park near you across Westchester County (${counts.westchester} runs), Fairfield County CT (${counts.fairfield} parks), and New York City (${counts.nyc} listings).`,
      ],
      [
        'Filter by area, sort near me, and open hours and permit notes from each park page.',
        'Browse Westchester, Fairfield County, and NYC in one place.',
      ],
    ],
  ]),
  path: PATH,
});

function faqs(): Faq[] {
  const permitTowns = westchesterPermitTowns(3);
  const norwalk = fairfieldOpenParks.find((p) => p.id === 'norwalk-taylor-farm');
  const newtown = fairfieldOpenParks.find((p) => p.id === 'newtown-park-and-bark');
  const ridgefield = fairfieldOpenParks.find((p) => p.id === 'ridgefield-bark-park');

  return [
    {
      q: 'Do I need a permit for dog parks near me?',
      a: fitWords(
        [
          'It depends on the town. Many New York City dog runs do not charge a dog park permit fee, but you must carry proof of a dog license and rabies vaccination.',
          permitTowns.length
            ? `In Westchester, ${permitTowns.join(', ')} list a required permit, membership, or pass on their run pages.`
            : 'In Westchester, check each run page for permit cost.',
        ],
        [
          norwalk
            ? `${norwalk.name} in Norwalk requires a current Norwalk Resident Pass.`
            : '',
          newtown ? `${newtown.name} requires a parking permit and dog license.` : '',
          'See each listing and our dog licenses guide before you go.',
        ],
      ),
    },
    {
      q: 'What vaccine and license rules apply?',
      a: fitWords(
        [
          'New York City requires proof of a current dog license and rabies vaccination in public.',
          newtown
            ? `${newtown.name} states licenses and rabies tags must be on the collar or harness.`
            : 'Check each Fairfield park page for license and vaccine rules the town publishes.',
        ],
        [
          ridgefield
            ? `${ridgefield.name} requires inoculations. Always confirm on the official source linked from each park page.`
            : 'Always confirm on the official source linked from each park page.',
          'Town license how tos are on our dog licenses pages.',
        ],
      ),
    },
    {
      q: 'Which parks are open to non residents?',
      a: fitWords(
        [
          'NYC Parks dog runs are open to visitors who follow city dog rules. Hudson River Park and Gantry Plaza State Park dog runs do not require a town residency pass.',
          'Some Fairfield and Westchester parks require a resident pass, membership, or parking sticker.',
        ],
        [
          'Taylor Farm in Norwalk requires a Norwalk Resident Pass. Trumbull parks require a parking sticker. White Plains sells resident and nonresident permits.',
          'When a page does not state a residency rule, that fact stays blank.',
        ],
      ),
    },
  ];
}

export default function ParksPage() {
  const main = mainDirectoryParks;
  const uncertain = allDirectoryParks.filter((p) => !p.inMainList);
  const pageFaqs = faqs();
  const byArea = {
    westchester: main.filter((p) => p.area === 'westchester'),
    fairfield: main.filter((p) => p.area === 'fairfield'),
    nyc: main.filter((p) => p.area === 'nyc'),
  };
  return (
    <div className="bg-cream">
      <JsonLd
        data={itemListJsonLd(
          'Dog parks near me in Westchester, Fairfield County, and New York City',
          main.map((p) => ({ name: p.name, path: p.path })),
        )}
      />
      <Container className="pt-6">
        <Breadcrumbs path={PATH} items={[{ name: 'Home', href: '/' }, { name: 'Dog parks near me' }]} />
      </Container>

      <Container className="pb-6 pt-4">
        <h1 className="text-h1 max-w-[18ch] text-pine-900">Dog park near me</h1>
        <p className="mt-4 max-w-3xl text-body-lg text-ink-700">
          One directory for {counts.totalMain} public dog parks and dog runs across Westchester County, NY (
          {counts.westchester}), Fairfield County, CT ({counts.fairfield}), and New York City ({counts.nyc}). Open a
          listing for hours, permit notes, fencing, and small dog areas.
        </p>
        <p className="mt-3 max-w-3xl text-ink-600">
          Looking for a deeper local guide? See{' '}
          <Link href="/westchester" className="font-semibold text-pine-800 underline underline-offset-4">
            Westchester dog runs
          </Link>
          , the{' '}
          <Link href="/fairfield-county" className="font-semibold text-pine-800 underline underline-offset-4">
            Fairfield County guide
          </Link>
          , and the{' '}
          <Link href="/nyc" className="font-semibold text-pine-800 underline underline-offset-4">
            NYC dog parks hub
          </Link>
          . Need after hours care? See{' '}
          <Link href="/emergency-vets" className="font-semibold text-pine-800 underline underline-offset-4">
            emergency vets
          </Link>
          . Local directories also cover{' '}
          <Link href="/dog-groomers" className="font-semibold text-pine-800 underline underline-offset-4">
            dog groomers
          </Link>
          ,{' '}
          <Link href="/dog-daycare" className="font-semibold text-pine-800 underline underline-offset-4">
            dog daycare
          </Link>
          ,{' '}
          <Link href="/dog-friendly-restaurants" className="font-semibold text-pine-800 underline underline-offset-4">
            dog friendly restaurants
          </Link>
          , and{' '}
          <Link href="/low-cost-vets" className="font-semibold text-pine-800 underline underline-offset-4">
            low cost vet care
          </Link>
          .
        </p>
        <ul className="mt-5 flex flex-wrap gap-3 text-sm font-semibold text-ink-800">
          <li className="rounded-full border border-line bg-white px-3 py-1.5 shadow-1">
            {recommendableRuns.length} open Westchester runs
          </li>
          <li className="rounded-full border border-line bg-white px-3 py-1.5 shadow-1">
            {fairfieldOpenParks.length} open Fairfield parks
          </li>
          <li className="rounded-full border border-line bg-white px-3 py-1.5 shadow-1">{dogParks.length} NYC listings</li>
        </ul>
      </Container>

      <Container className="pb-10">
        <ParksDirectory parks={main} uncertainParks={uncertain} />
      </Container>

      <Container className="pb-12">
        <section aria-labelledby="parks-ssr-list" className="rounded-xl border border-line bg-white p-6 shadow-1 md:p-8">
          <h2 id="parks-ssr-list" className="text-h2 text-[1.5rem]">
            Every park in this directory
          </h2>
          <p className="mt-2 max-w-3xl text-ink-600">
            Links for every open listing, grouped by area. Stamford Dog Park stays under Status not confirmed above.
          </p>
          <div className="mt-6 grid gap-8 md:grid-cols-3">
            {(
              [
                ['Westchester County, NY', byArea.westchester, '/westchester'],
                ['Fairfield County, CT', byArea.fairfield, '/fairfield-county'],
                ['New York City', byArea.nyc, '/nyc'],
              ] as const
            ).map(([label, list, hub]) => (
              <div key={label}>
                <h3 className="font-semibold text-ink-900">
                  <Link href={hub} className="hover:text-pine-800 hover:underline">
                    {label}
                  </Link>
                  <span className="ml-2 text-sm font-medium text-ink-500">({list.length})</span>
                </h3>
                <ul className="mt-3 space-y-2 text-sm">
                  {list.map((p) => (
                    <li key={p.id}>
                      <Link href={p.path} className="font-medium text-pine-800 underline underline-offset-2">
                        {p.name}
                      </Link>
                      <span className="text-ink-500"> · {p.town}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </Container>

      <Container className="pb-16">
        <FaqSection
          id="parks-faq"
          title="Common questions before you go"
          faqs={pageFaqs}
          className="py-0"
        />
        <p className="mt-6 text-sm text-ink-600">
          Related:{' '}
          <Link href="/dog-licenses" className="font-semibold text-pine-800 underline underline-offset-2">
            dog licenses by town
          </Link>
          ,{' '}
          <Link href="/emergency-vets" className="font-semibold text-pine-800 underline underline-offset-2">
            emergency vets
          </Link>
          ,{' '}
          <Link href="/dog-groomers" className="font-semibold text-pine-800 underline underline-offset-2">
            dog groomers
          </Link>
          ,{' '}
          <Link href="/dog-daycare" className="font-semibold text-pine-800 underline underline-offset-2">
            dog daycare
          </Link>
          ,{' '}
          <Link href="/dog-friendly-restaurants" className="font-semibold text-pine-800 underline underline-offset-2">
            dog friendly restaurants
          </Link>
          ,{' '}
          <Link href="/low-cost-vets" className="font-semibold text-pine-800 underline underline-offset-2">
            low cost vet care
          </Link>
          ,{' '}
          <Link href="/trails" className="font-semibold text-pine-800 underline underline-offset-2">
            dog friendly trails
          </Link>
          , and{' '}
          <Link href="/swimming" className="font-semibold text-pine-800 underline underline-offset-2">
            dog beaches and swimming
          </Link>
          .
        </p>
      </Container>
    </div>
  );
}
