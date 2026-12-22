import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import FaqSection from '@/components/seo/FaqSection';
import Container from '@/components/ui/Container';
import Icon from '@/components/ui/Icon';
import { ICONS } from '@/components/ui/icons';
import Reveal from '@/components/ui/Reveal';
import SectionHeader from '@/components/ui/SectionHeader';
import { guideHero } from '@/lib/guideImages';
import { fitDescriptionVariants, fitTitle, fitWords, pageMeta, type Faq } from '@/lib/seo';
import {
  cleanBody,
  firstSentence,
  formatDate,
  isRecommendable,
  isUrl,
  listedRuns,
  marketVerifiedDate,
  publicText,
  runsInTown,
  towns,
  townPath,
} from '@/lib/westchester';
import { displayName, joinNames, operatorName } from '@/lib/westchesterSeo';
import { OutboundTrackedLink } from '@/components/analytics/TrackedLinks';

const PATH = '/westchester/dog-park-rules';

export const metadata: Metadata = pageMeta({
  title: fitTitle([
    'Westchester Dog Park Rules by Town: Permits and Leashes',
    'Westchester Dog Park Rules by Town: Permits and Access',
    'Westchester Dog Park Rules by Town, NY',
  ]),
  description: fitDescriptionVariants([
    [
      ['Dog park rules by Westchester town: permits, leash rules, and who can enter each run we list.'],
      [
        'From town and county sources.',
        `Checked ${formatDate(marketVerifiedDate)}.`,
        'Plus the county 6 foot leash rule.',
      ],
    ],
  ]),
  path: PATH,
  type: 'article',
});

const COUNTY_LEASH =
  'In Westchester County parks, dogs must be on a leash no longer than 6 feet, with a limit of 3 dogs per person, and waste must be picked up right away. Dogs are barred from nature preserves, picnic areas, playgrounds, Muscoot Farm, Playland Amusement Park, and several other listed sites.';

const COUNTY_SOURCE = 'https://parks.westchestercountyny.gov/be-informed/overview';

function townBlocks() {
  return towns
    .map((town) => {
      const runs = runsInTown(town.name).filter(isRecommendable);
      if (runs.length === 0) return null;
      return { town, runs };
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
}

function pageFaqs(): Faq[] {
  const withPermit = listedRuns.filter(
    (r) => isRecommendable(r) && r.access && !/secondary/i.test(firstSentence(r.access)),
  );
  const residentOnly = withPermit.filter((r) => /resident/i.test(r.access) && /only/i.test(r.access));
  return [
    {
      q: 'Do Westchester County parks allow off leash dogs?',
      a: fitWords(
        [COUNTY_LEASH],
        [
          'Fenced town dog runs follow the town or village rules on their own pages, which can differ from county park rules.',
          `Source: Westchester County Parks Be Informed page, checked ${formatDate(marketVerifiedDate)}.`,
        ],
      ),
    },
    {
      q: 'Which Westchester dog runs need a permit?',
      a: fitWords(
        [
          `Of the open runs we list, ${withPermit.length} publish access rules that mention membership, a permit, a pass, or registration.`,
          residentOnly.length
            ? `Runs that say residents only in their access line include ${joinNames(
                residentOnly.slice(0, 4).map((r) => `${displayName(r)} in ${r.town}`),
              )}${residentOnly.length > 4 ? ', and others on this page' : ''}.`
            : '',
        ],
        [
          'Read the access and cost lines on each run page before you drive.',
          'Fees and residency rules change, so confirm on the official source linked on the run page.',
        ],
      ),
    },
    {
      q: 'What if my town has no dog run?',
      a: fitWords(
        [
          `We keep a town page for every Westchester town in our list, including towns with no public fenced dog run of their own.`,
          'Those pages rank the closest open runs by straight line distance from the town center.',
        ],
        [
          'Examples include Scarsdale, Tarrytown, Dobbs Ferry, Mount Vernon, and Pelham.',
          'Open a town page from the Westchester hub to see the nearest options and their permit rules.',
        ],
      ),
    },
  ];
}

export default function DogParkRulesPage() {
  const blocks = townBlocks();
  const hero = guideHero('rules-hero');
  const faqs = pageFaqs();

  return (
    <div>
      <section className="relative overflow-hidden bg-cream">
        <Container className="relative pb-12 pt-6 md:pb-16 md:pt-8">
          <Breadcrumbs
            path={PATH}
            items={[
              { name: 'Home', href: '/' },
              { name: 'Westchester', href: '/westchester' },
              { name: 'Dog park rules' },
            ]}
          />
          <div className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
            <div>
              <p className="eyebrow">Westchester County</p>
              <h1 className="text-h1 mt-3 text-pine-900">Westchester dog park rules by town</h1>
              <p className="text-body-lg mt-4 max-w-2xl text-ink-700">
                Permits, residency rules, and posted park rules for the dog runs we list, grouped by town. Every line below
                comes from the operator or from Westchester County Parks. When a town has no open run, use its nearest runs
                page instead.
              </p>
              <p className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white py-1.5 pl-2.5 pr-3 text-sm font-semibold text-pine-700 shadow-1">
                <Icon icon={ICONS.verified} size={16} />
                Last verified {formatDate(marketVerifiedDate)}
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

      <section aria-labelledby="county-heading" className="py-12 md:py-16">
        <Container>
          <SectionHeader
            id="county-heading"
            eyebrow="County parks"
            title="Westchester County leash and waste rules"
            intro="These apply in county parks. Town dog runs follow their own permit pages."
          />
          <Reveal className="mt-8 max-w-3xl rounded-xl border border-line bg-white p-6 shadow-2 md:p-8">
            <p className="text-ink-700">{COUNTY_LEASH}</p>
            <p className="mt-4 text-sm text-ink-500">
              Source:{' '}
              <OutboundTrackedLink
                href={COUNTY_SOURCE}
                destination={COUNTY_SOURCE}
                placement="rules_county_source"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-pine-700 underline underline-offset-4"
              >
                parks.westchestercountyny.gov Be Informed
              </OutboundTrackedLink>
              .
            </p>
          </Reveal>
        </Container>
      </section>

      <section aria-labelledby="towns-heading" className="bg-cream py-12 md:py-16">
        <Container>
          <SectionHeader
            id="towns-heading"
            eyebrow="By town"
            title="Rules for each open Westchester dog run"
            intro={`${blocks.length} towns with at least one open run we list.`}
          />
          <div className="mt-10 space-y-8">
            {blocks.map(({ town, runs }) => (
              <Reveal key={town.slug} className="rounded-xl border border-line bg-white p-6 shadow-2 md:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h2 className="text-h2 text-[1.45rem] text-ink-900 md:text-[1.6rem]">
                    <Link href={townPath(town.slug)} className="hover:text-pine-700">
                      {town.name}
                    </Link>
                  </h2>
                  <Link
                    href={townPath(town.slug)}
                    className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-pine-700"
                  >
                    Town page
                    <Icon icon={ArrowRight} size={16} />
                  </Link>
                </div>
                <ul className="mt-5 space-y-5">
                  {runs.map((r) => (
                    <li key={r.id} className="border-t border-line pt-5 first:border-0 first:pt-0">
                      <p className="font-display text-lg font-bold text-ink-900">
                        <Link href={r.path} className="underline-offset-4 hover:underline">
                          {displayName(r)}
                        </Link>
                      </p>
                      <p className="mt-1 text-sm text-ink-500">
                        {cleanBody(r.address)}, {r.city_state_zip}
                        {r.operator ? ` · Run by ${operatorName(r)}` : ''}
                      </p>
                      <dl className="mt-3 grid gap-3 text-ink-700 sm:grid-cols-2">
                        <div>
                          <dt className="text-xs font-bold uppercase tracking-[0.08em] text-ink-500">Access</dt>
                          <dd className="mt-1">{r.access ? publicText(r.access) : 'Not listed'}</dd>
                        </div>
                        <div>
                          <dt className="text-xs font-bold uppercase tracking-[0.08em] text-ink-500">Permit cost</dt>
                          <dd className="mt-1">{r.permit_cost ? publicText(r.permit_cost) : 'Not listed'}</dd>
                        </div>
                      </dl>
                      {r.rules_summary ? (
                        <p className="mt-3 text-ink-700">
                          <span className="font-semibold text-ink-900">Posted rules: </span>
                          {publicText(r.rules_summary)}
                        </p>
                      ) : null}
                      {isUrl(r.official_source_url) ? (
                        <p className="mt-2 text-sm text-ink-500">
                          Official source:{' '}
                          <OutboundTrackedLink
                            href={r.official_source_url}
                            destination={r.official_source_url}
                            placement="rules_official_source"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline underline-offset-2 hover:text-pine-700"
                          >
                            {new URL(r.official_source_url).hostname.replace(/^www\./, '')}
                          </OutboundTrackedLink>
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="none-heading" className="py-12 md:py-16">
        <Container>
          <SectionHeader
            id="none-heading"
            eyebrow="No run in town"
            title="Towns that list nearest runs instead"
            intro="These town pages have no open public fenced dog run of their own in our data."
          />
          <ul className="mt-8 flex flex-wrap gap-2">
            {towns
              .filter((t) => runsInTown(t.name).filter(isRecommendable).length === 0)
              .map((t) => (
                <li key={t.slug}>
                  <Link
                    href={townPath(t.slug)}
                    className="inline-flex min-h-11 items-center rounded-full border border-line bg-white px-4 text-sm font-semibold text-ink-900 shadow-1 hover:border-pine-300 hover:bg-pine-50"
                  >
                    {t.name}
                  </Link>
                </li>
              ))}
          </ul>
          <p className="mt-6">
            <Link href="/westchester/seasonal-conditions" className="font-semibold text-pine-700 underline underline-offset-4">
              Seasonal conditions and Playland dog beach dates
            </Link>
            {' · '}
            <Link href="/fairfield-county" className="font-semibold text-pine-700 underline underline-offset-4">
              Fairfield County, CT dog park guide
            </Link>
          </p>
        </Container>
      </section>

      <FaqSection id="faq-heading" title="Dog park rules questions" faqs={faqs} className="bg-cream py-12 md:py-16" />
    </div>
  );
}
