import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import FaqSection from '@/components/seo/FaqSection';
import Container from '@/components/ui/Container';
import Icon from '@/components/ui/Icon';
import { ICONS } from '@/components/ui/icons';
import Reveal from '@/components/ui/Reveal';
import SectionHeader from '@/components/ui/SectionHeader';
import { guideHero } from '@/lib/guideImages';
import {
  fairfieldLeashNote,
  fairfieldMarket,
  fairfieldNote,
  fairfieldOpenParks,
  fairfieldParks,
  fairfieldRuns,
  fairfieldVerifiedDate,
} from '@/lib/fairfield';
import { fitDescriptionVariants, fitTitle, fitWords, pageMeta, type Faq } from '@/lib/seo';
import { formatDate } from '@/lib/westchester';

const PATH = '/fairfield-county';

export const metadata: Metadata = pageMeta({
  title: fitTitle([
    'Fairfield County CT Dog Parks: Official Guide',
    'Fairfield County CT Dog Parks Directory',
    'Fairfield County CT Dog Park Guide',
  ]),
  description: fitDescriptionVariants([
    [
      [
        `Fairfield County, CT dog parks verified from official town pages. ${fairfieldOpenParks.length} open listings plus detail pages with sources.`,
      ],
      [
        `Checked ${formatDate(fairfieldVerifiedDate)}.`,
        'Confirm open status on each official source.',
        'Also listed on our regional /parks directory.',
      ],
    ],
  ]),
  path: PATH,
  type: 'article',
});

function faqs(): Faq[] {
  const stamford = fairfieldRuns.find((r) => r.id === 'stamford-courtland');
  const taylor = fairfieldRuns.find((r) => r.id === 'norwalk-taylor-farm');
  return [
    {
      q: 'Does DogRunNearMe list Fairfield County dog park pages?',
      a: fitWords(
        [
          `Yes. We publish detail pages for ${fairfieldParks.length} Fairfield County parks we verified from official town sources.`,
          'Westchester County remains the primary market with the densest set of run pages, maps, and town pages.',
        ],
        [
          'Every Fairfield page links to its official source and shows only facts that page supports.',
          'Compare all three areas on the /parks directory.',
        ],
      ),
    },
    {
      q: 'Is the Stamford Dog Park open?',
      a: fitWords(
        [
          stamford
            ? `${stamford.name} is listed by the City of Stamford at ${stamford.address} with separate large and small dog areas.`
            : 'Check the City of Stamford facility page.',
          'Call the city to confirm it is open before you go.',
        ],
        [stamford ? `Source: ${stamford.source_name}.` : ''],
      ),
    },
    {
      q: 'Do I need a Norwalk Resident Pass for Taylor Farm?',
      a: fitWords(
        [
          taylor
            ? `${taylor.name}: ${taylor.summary}`
            : 'Norwalk requires a Resident Pass for Taylor Farm Dog Park according to the city page.',
        ],
        [
          'Parking fees at Taylor Farm and other listed regional parks run May 15 to October 15.',
          'Verify your pass on the Norwalk hub before peak season.',
        ],
      ),
    },
  ];
}

export default function FairfieldCountyPage() {
  const hero = guideHero('fairfield-hero');
  const pageFaqs = faqs();

  return (
    <div>
      <section className="relative overflow-hidden bg-cream">
        <Container className="relative pb-12 pt-6 md:pb-16 md:pt-8">
          <Breadcrumbs path={PATH} items={[{ name: 'Home', href: '/' }, { name: 'Fairfield County, CT' }]} />
          <div className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
            <div>
              <p className="eyebrow">{fairfieldMarket}</p>
              <h1 className="text-h1 mt-3 text-pine-900">Fairfield County, CT dog parks</h1>
              <p className="text-body-lg mt-4 max-w-2xl text-ink-700">
                Public dog parks in Fairfield County we could verify on official town pages, from Stamford and Greenwich
                to Norwalk, Ridgefield, Danbury, Newtown, Trumbull, Shelton, and Bethel. Each card links to a detail page
                and the official source.
              </p>
              <p className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white py-1.5 pl-2.5 pr-3 text-sm font-semibold text-pine-700 shadow-1">
                <Icon icon={ICONS.verified} size={16} />
                Sources checked {formatDate(fairfieldVerifiedDate)}
              </p>
            </div>
            <figure className="relative aspect-[16/9] overflow-hidden rounded-xl border-4 border-white bg-pine-100 shadow-3 lg:aspect-[4/3]">
              <Image src={hero.src} alt={hero.alt} fill sizes="380px" className="object-cover" priority />
              <figcaption className="absolute bottom-3 right-3 rounded-full bg-pine-900/55 px-2.5 py-1 text-xs font-medium text-white/90 backdrop-blur-sm">
                Illustrative photo, not this park
              </figcaption>
            </figure>
          </div>
        </Container>
      </section>

      <section aria-labelledby="note-heading" className="py-12 md:py-16">
        <Container>
          <Reveal className="max-w-3xl rounded-xl border border-line bg-white p-6 shadow-2 md:p-8">
            <h2 id="note-heading" className="text-h2 text-[1.45rem] md:text-[1.6rem]">
              How to use this guide
            </h2>
            <p className="mt-3 text-ink-700">{fairfieldNote}</p>
            <p className="mt-3 text-ink-700">{fairfieldLeashNote}</p>
            <p className="mt-4 text-ink-700">
              Compare every area on{' '}
              <Link href="/parks" className="font-semibold text-pine-700 underline underline-offset-4">
                dog parks near me
              </Link>
              , or open full Westchester listings at{' '}
              <Link href="/westchester" className="font-semibold text-pine-700 underline underline-offset-4">
                Westchester dog runs
              </Link>
              .
            </p>
          </Reveal>
        </Container>
      </section>

      <section aria-labelledby="list-heading" className="bg-cream py-12 md:py-16">
        <Container>
          <SectionHeader
            id="list-heading"
            eyebrow="Verified from town pages"
            title={`${fairfieldParks.length} Fairfield County parks we can cite`}
            intro="Each listing links to a detail page and its official source. Confirm details before you go."
          />
          <ul className="mt-10 space-y-6">
            {fairfieldParks.map((p) => (
              <li key={p.id}>
                <Reveal className="rounded-xl border border-line bg-white p-6 shadow-2 md:p-8">
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-ink-500">{p.town}, CT</p>
                  <h3 className="text-h3 mt-2 text-ink-900">
                    <Link href={p.path} className="hover:text-pine-800 hover:underline">
                      {p.name}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm text-ink-500">{p.address}</p>
                  <p className="mt-3 text-ink-700">{p.summary}</p>
                  {p.status === 'uncertain' || p.notes ? (
                    <p className="mt-3 text-ink-700">{p.status === 'uncertain' ? p.rules_summary || p.notes : p.notes}</p>
                  ) : null}
                  <p className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                    <Link href={p.path} className="font-semibold text-pine-700 underline underline-offset-4">
                      Park details
                    </Link>
                    <a
                      href={p.official_source_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-pine-700 underline underline-offset-4"
                    >
                      Official page
                      <Icon icon={ExternalLink} size={16} />
                    </a>
                    <span className="text-ink-500">Source: {p.source_name}</span>
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <FaqSection id="faq-heading" title="Fairfield County dog park questions" faqs={pageFaqs} />

      <Container className="pb-16">
        <p className="text-sm text-ink-500">
          Related:{' '}
          <Link href="/trails/fairfield-county" className="font-semibold text-pine-700 underline underline-offset-4">
            Fairfield County trails
          </Link>
          {' · '}
          <Link href="/swimming/fairfield-county" className="font-semibold text-pine-700 underline underline-offset-4">
            Fairfield County dog beaches
          </Link>
          {' · '}
          <Link href="/dog-licenses/fairfield-county" className="font-semibold text-pine-700 underline underline-offset-4">
            Fairfield dog licenses
          </Link>
          {' · '}
          <Link href="/emergency-vets/fairfield-county" className="font-semibold text-pine-700 underline underline-offset-4">
            Fairfield emergency vets
          </Link>
          {' · '}
          <Link href="/dog-groomers/fairfield-county" className="font-semibold text-pine-700 underline underline-offset-4">
            Fairfield dog groomers
          </Link>
          {' · '}
          <Link href="/dog-daycare/fairfield-county" className="font-semibold text-pine-700 underline underline-offset-4">
            Fairfield dog daycare
          </Link>
          {' · '}
          <Link
            href="/dog-friendly-restaurants/fairfield-county"
            className="font-semibold text-pine-700 underline underline-offset-4"
          >
            Fairfield dog friendly restaurants
          </Link>
          {' · '}
          <Link href="/westchester/dog-park-rules" className="font-semibold text-pine-700 underline underline-offset-4">
            Westchester dog park rules
          </Link>
          {' · '}
          <Link href="/westchester/seasonal-conditions" className="font-semibold text-pine-700 underline underline-offset-4">
            Seasonal conditions
          </Link>
        </p>
      </Container>
    </div>
  );
}
