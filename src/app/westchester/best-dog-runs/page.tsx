import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  cleanBody,
  displayHours,
  firstSentence,
  formatDate,
  hoursSourceLabel,
  marketVerifiedDate,
  townPath,
} from '@/lib/westchester';
import { classifyAll, type FilterKey } from '@/lib/filters';
import { fitDescriptionVariants, fitTitle, itemListJsonLd, pageMeta } from '@/lib/seo';
import { bestFaqs, bestRuns, joinNames, operatorName, unratedOpenRuns, type RankedRun } from '@/lib/westchesterSeo';
import { heroPhotos } from '@/lib/westchesterPhotos';
import { cn } from '@/lib/cn';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import RunPhoto from '@/components/westchester/RunPhoto';
import SponsorBlock from '@/components/westchester/SponsorBlock';
import { FEATURE_META, featureStateText } from '@/components/westchester/features';
import FeatureBadge, { IconTile } from '@/components/ui/FeatureBadge';
import Icon from '@/components/ui/Icon';
import { ICONS } from '@/components/ui/icons';
import Rating from '@/components/ui/Rating';
import Container from '@/components/ui/Container';
import Reveal from '@/components/ui/Reveal';
import SectionHeader from '@/components/ui/SectionHeader';
import JsonLd from '@/components/seo/JsonLd';
import FaqSection from '@/components/seo/FaqSection';

const PATH = '/westchester/best-dog-runs';
const ranked = bestRuns();
const unrated = unratedOpenRuns();
const top3 = ranked.slice(0, 3).map((i) => i.run.name);

export const metadata: Metadata = pageMeta({
  title: fitTitle(['Best Dog Parks in Westchester, NY: Most Reviewed Runs', 'Best Dog Parks in Westchester, NY: Ranked by Reviews', 'Best Dog Parks in Westchester, NY']),
  description: fitDescriptionVariants([
    [
      [`The best dog parks in Westchester, ranked by Google reviews: ${joinNames(top3)}.`],
      [['With permit costs, hours and small dog areas.', 'With permits and hours.'], 'Only open runs are ranked.', `Checked ${formatDate(marketVerifiedDate)}.`],
    ],
    [
      [`The best dog parks in Westchester, ranked by Google reviews, with ${joinNames(top3.slice(0, 2))} at the top.`],
      [['With permit costs, hours and small dog areas.', 'With permits and hours.'], 'Only open runs are ranked.', `Checked ${formatDate(marketVerifiedDate)}.`],
    ],
  ]),
  path: PATH,
  type: 'article',
});

const FEATURE_ROW: FilterKey[] = ['free', 'small', 'fenced', 'water', 'shade'];

function RankedCard({ item, rank }: { item: RankedRun; rank: number }) {
  const r = item.run;
  const features = classifyAll(r);
  const confirmed = FEATURE_ROW.filter((k) => features[k] === 'yes').map((k) => FEATURE_META[k].short);
  return (
    <article
      className={cn(
        'group motion-lift relative grid min-w-0 overflow-hidden rounded-lg border border-line bg-white shadow-2 md:grid-cols-[minmax(0,300px)_minmax(0,1fr)]',
        'transition-[transform,box-shadow,border-color] duration-[250ms] ease-out-expo',
        'hover:-translate-y-1 hover:shadow-3 focus-within:-translate-y-1 focus-within:border-pine-300 focus-within:shadow-3',
      )}
    >
      <div className="relative aspect-[4/3] min-w-0 overflow-hidden bg-pine-100 md:aspect-auto md:min-h-full">
        <div className="motion-zoom relative h-full w-full transition-transform duration-[250ms] ease-out-expo group-hover:scale-[1.04]">
          <RunPhoto runId={r.id} runName={r.name} sizes="(min-width: 768px) 300px, 100vw" />
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-pine-900/25 to-transparent" />
        <span
          aria-hidden="true"
          className="tabular absolute left-3 top-3 grid h-11 w-11 place-items-center rounded-full bg-sun-500 font-display text-xl font-bold text-pine-900 shadow-sun ring-2 ring-white"
        >
          {rank}
        </span>
      </div>

      <div className="flex min-w-0 flex-col p-5 md:p-6">
        <h3 className="text-h3 text-ink-900">
          <Link href={r.path} className="rounded-sm after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:outline-none">
            <span className="sr-only">Number {rank}: </span>
            {r.name}
          </Link>
        </h3>
        <p className="mt-1.5 flex min-w-0 items-center gap-1.5 text-sm text-ink-500">
          <Icon icon={ICONS.address} size={16} />
          <Link href={townPath(r.townSlug)} className="relative z-20 underline-offset-4 hover:text-pine-700 hover:underline">
            {r.town}, NY
          </Link>
        </p>
        <Rating value={item.rating.rating} count={item.rating.count} className="mt-3 flex-wrap" />

        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          <div className="icon-row flex items-start gap-3">
            <IconTile icon={ICONS.permit} tone="sun" size="sm" />
            <div className="min-w-0 pt-1">
              <dt className="font-semibold text-ink-900">Permit cost</dt>
              <dd className="text-ink-700">{r.permit_cost ? firstSentence(r.permit_cost) : 'Not listed'}</dd>
            </div>
          </div>
          <div className="icon-row flex items-start gap-3">
            <IconTile icon={ICONS.hours} tone="pine" size="sm" />
            <div className="min-w-0 pt-1">
              <dt className="font-semibold text-ink-900">Hours</dt>
              <dd className="text-ink-700">
                {r.hours ? displayHours(r.hours) || 'Not listed' : 'Not listed'}
                {r.hours_source && hoursSourceLabel(r.hours_source) ? (
                  <span className="mt-0.5 block text-xs text-ink-500">Source: {hoursSourceLabel(r.hours_source)}</span>
                ) : null}
              </dd>
            </div>
          </div>
          {r.operator ? (
            <div className="icon-row flex items-start gap-3 sm:col-span-2">
              <IconTile icon={ICONS.operator} tone="pine" size="sm" />
              <div className="min-w-0 pt-1">
                <dt className="font-semibold text-ink-900">Run by</dt>
                <dd className="text-ink-700">{operatorName(r)}</dd>
              </div>
            </div>
          ) : null}
        </dl>

        <div className="mt-auto pt-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <div className="flex min-w-0 flex-wrap items-center gap-3">
              <ul className="relative z-20 flex flex-wrap items-center gap-2" aria-label="Amenities">
                {FEATURE_ROW.map((k) => (
                  <li key={k}>
                    <FeatureBadge icon={FEATURE_META[k].Icon} label={featureStateText(k, features[k])} state={features[k]} />
                  </li>
                ))}
              </ul>
              <p className="hidden text-xs text-ink-500 sm:block">{confirmed.length ? joinNames(confirmed) : 'No amenities confirmed yet'}</p>
            </div>
            <span aria-hidden="true" className="inline-flex items-center gap-1 text-sm font-semibold text-pine-700">
              View details
              <Icon icon={ArrowRight} size={16} className="transition-transform duration-[250ms] ease-out-expo group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function BestDogRunsPage() {
  const best = ranked[0];
  const photo = heroPhotos.secondary;
  return (
    <div>
      <JsonLd data={itemListJsonLd('Best dog runs in Westchester County, NY', ranked.map((i) => ({ name: i.run.name, path: i.run.path })))} />

      {/* Hero band */}
      <section className="relative overflow-hidden bg-cream">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="float-slow absolute -right-20 -top-24 h-72 w-72 rounded-full bg-sun-200/60 blur-3xl" />
          <div className="bg-dots absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
        </div>
        <Container className="relative pb-12 pt-6 md:pb-14 md:pt-8">
          <Breadcrumbs
            path={PATH}
            items={[
              { name: 'Home', href: '/' },
              { name: 'Westchester', href: '/westchester' },
              { name: 'Best Dog Runs' },
            ]}
          />
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-12">
            <div>
              <p className="eyebrow">Westchester County</p>
              <h1 className="text-h1 mt-3 text-pine-900">Best Dog Parks and Dog Runs in Westchester, NY</h1>
              <div className="prose-width mt-4 space-y-3 text-ink-700">
                <p className="text-body-lg">
                  These are the best dog parks in Westchester by the numbers we can check.
                  {best
                    ? ` ${best.run.name} in ${best.run.town} has the most Google reviews of any open run, ${best.rating.count}, with an average of ${best.rating.rating.toFixed(1)} stars.`
                    : ''}{' '}
                  Every run on this list is open now, and each one shows its permit cost and hours as the operator publishes them.
                </p>
              </div>
              <div className="mt-5 flex max-w-2xl items-start gap-3 rounded-lg border border-line bg-white p-4 shadow-1">
                <IconTile icon={ICONS.info} tone="pine" size="md" />
                <p className="pt-1.5 text-ink-700">
                  <span className="font-semibold text-ink-900">How we rank: </span>
                  we list only open runs that have a Google rating for the dog park itself, most reviewed first, so a rating
                  from many visitors counts for more than one from a few.
                </p>
              </div>
              <p className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white py-1.5 pl-2.5 pr-3 text-sm font-semibold text-pine-700 shadow-1">
                <Icon icon={ICONS.verified} size={16} />
                Ratings as listed on {formatDate(marketVerifiedDate)}
              </p>
            </div>
            <figure className="relative hidden aspect-[4/3] overflow-hidden rounded-xl border-4 border-white bg-pine-100 shadow-3 lg:block">
              <Image src={photo.src} alt={photo.alt} fill loading="eager" quality={70} sizes="360px" className="object-cover" />
              <figcaption className="absolute bottom-3 right-3 rounded-full bg-pine-900/55 px-2.5 py-1 text-xs font-medium text-white/90 backdrop-blur-sm">
                Illustrative photo, not this park
              </figcaption>
            </figure>
          </div>
        </Container>
      </section>

      {/* Ranked list */}
      <section aria-labelledby="ranked-heading" className="py-12 md:py-16">
        <Container>
          <SectionHeader
            id="ranked-heading"
            eyebrow="The ranking"
            title="The best dog parks in Westchester, ranked"
            intro={`${ranked.length} open runs have a Google rating for the dog park itself, not just the larger park around it.`}
          />
          <Reveal as="ol" stagger className="mt-8 space-y-6">
            {ranked.map((item, i) => (
              <RankedCard key={item.run.id} item={item} rank={i + 1} />
            ))}
          </Reveal>
          <Reveal className="mt-10">
            <SponsorBlock layout="wide" />
          </Reveal>
          <p className="mt-4 text-sm text-ink-500">Sponsors never change this order.</p>
        </Container>
      </section>

      {unrated.length > 0 ? (
        <section aria-labelledby="unrated-heading" className="bg-cream py-12 md:py-16">
          <Container>
            <SectionHeader
              id="unrated-heading"
              eyebrow="Not ranked"
              title="More open dog runs in Westchester"
              intro={`These ${unrated.length} open runs have no Google rating we can use yet, so they are not ranked. They are listed in alphabetical order.`}
            />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {unrated.map((r) => (
                <li key={r.id}>
                  <Link
                    href={r.path}
                    className="group motion-lift flex min-h-16 items-center gap-3 rounded-lg border border-line bg-white p-3 shadow-1 transition-[transform,box-shadow] duration-150 ease-out-expo hover:-translate-y-px hover:shadow-2"
                  >
                    <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-[12px] bg-pine-100">
                      <RunPhoto runId={r.id} runName={r.name} sizes="48px" decorative />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold leading-snug text-ink-900 group-hover:text-pine-700">{r.name}</span>
                      <span className="block text-xs text-ink-500">
                        {r.town}
                        {r.status === 'seasonal_currently_open' ? ', seasonal' : ''}
                      </span>
                    </span>
                    <Icon icon={ArrowRight} size={16} className="text-pine-600 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <Container className="py-12 md:py-16">
        <section aria-labelledby="left-out-heading" className="flex gap-4 rounded-lg border border-line bg-white p-6 shadow-2">
          <IconTile icon={ICONS.uncertain} tone="neutral" size="lg" />
          <div>
            <h2 id="left-out-heading" className="text-h3 text-ink-900">
              What is not on this list
            </h2>
            <p className="mt-2 text-ink-700">
              Closed runs and places that official sources do not confirm as off leash areas are left out. You can still find
              them, with their notices, on the{' '}
              <Link href="/westchester" className="font-semibold text-pine-700 underline underline-offset-4">
                Westchester dog runs map
              </Link>{' '}
              and the town pages.
            </p>
          </div>
        </section>
      </Container>

      <FaqSection
        id="faq-heading"
        title="Westchester dog park questions"
        intro={cleanBody('Answered from the same verified data as the ranking.')}
        faqs={bestFaqs()}
        className="bg-cream py-12 md:py-16"
      />

      <Container className="py-10">
        <p className="flex items-start gap-2 text-sm text-ink-500">
          <Icon icon={ICONS.info} size={16} firstLine />
          <span>
            Looking for a run in a town near you? See{' '}
            <Link href="/westchester" className="font-semibold text-pine-700 underline underline-offset-4">
              every Westchester dog run by town
            </Link>
            , or browse our{' '}
            <Link href="/parks" className="font-semibold text-pine-700 underline underline-offset-4">
              NYC dog parks
            </Link>
            .
          </span>
        </p>
      </Container>
    </div>
  );
}
