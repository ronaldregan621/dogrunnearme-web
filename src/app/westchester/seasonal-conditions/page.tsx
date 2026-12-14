import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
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
  allRuns,
  cleanBody,
  firstSentence,
  formatDate,
  marketVerifiedDate,
  publicText,
  seasonText,
} from '@/lib/westchester';
import { displayName } from '@/lib/westchesterSeo';

const PATH = '/westchester/seasonal-conditions';

const playland = allRuns.find((r) => r.id === 'playland-dog-beach' || /playland/i.test(r.name));
const closed = allRuns.filter((r) => r.status === 'closed');
const seasonal = allRuns.filter((r) => r.status === 'seasonal_currently_open');
const dawnDusk = allRuns.filter(
  (r) => (r.status === 'open' || r.status === 'seasonal_currently_open') && /dawn|dusk|sunrise|sunset/i.test(r.hours || ''),
);

export const metadata: Metadata = pageMeta({
  title: fitTitle([
    'Westchester Dog Park Seasons: Beach Dates and Closures',
    'Westchester Dog Park Seasons: Playland and Closures',
    'Westchester Dog Park Seasonal Conditions, NY',
  ]),
  description: fitDescriptionVariants([
    [
      [
        playland
          ? 'Seasonal dog park conditions in Westchester, including Playland Dog Beach dates and closed runs.'
          : 'Seasonal dog park conditions in Westchester: hours that change with daylight, closed runs, and what we know.',
      ],
      [
        'From the operators we checked.',
        `Verified ${formatDate(marketVerifiedDate)}.`,
        'Mud notes stay off listings unless a source says so.',
      ],
    ],
  ]),
  path: PATH,
  type: 'article',
});

function faqs(): Faq[] {
  const out: Faq[] = [];
  if (playland) {
    out.push({
      q: 'When is Playland Dog Beach open to dogs?',
      a: fitWords(
        [
          `${displayName(playland)} hours: ${firstSentence(playland.hours)}.`,
          seasonText(playland) ? `The season in our data runs ${seasonText(playland)}.` : '',
        ],
        [
          'Outside that window the beach follows Playland and county rules for people, not the dog beach season.',
          `We last checked this listing on ${formatDate(playland.verified_date)}.`,
          'Confirm dates on the official Playland page before you go.',
        ],
      ),
    });
  }
  out.push({
    q: 'Do Westchester dog runs close for mud or wet fields?',
    a: fitWords(
      [
        'Most Westchester dog run pages we checked do not publish a standing mud closure calendar.',
        'Some operators say the park may close for weather or maintenance without listing every date in advance.',
      ],
      [
        'When our data has a maintenance or weather note for a run, it appears on that run page.',
        'If the gate is locked or a sign says closed, follow the posted notice and pick another open run nearby.',
        'We do not invent crowd or mud scores.',
      ],
    ),
  });
  out.push({
    q: 'Which Westchester dog runs are closed right now?',
    a: fitWords(
      [
        closed.length
          ? closed.map((r) => `${displayName(r)} in ${r.town}: ${firstSentence(r.access)}`).join(' ')
          : 'We do not currently list a closed Westchester dog run.',
      ],
      [
        'Closed runs stay on the site so search traffic lands on nearest open options.',
        'They never appear in Near me results or best lists.',
      ],
    ),
  });
  return out;
}

export default function SeasonalConditionsPage() {
  const hero = guideHero('seasonal-hero');
  const pageFaqs = faqs();

  return (
    <div>
      <section className="relative overflow-hidden bg-cream">
        <Container className="relative pb-12 pt-6 md:pb-16 md:pt-8">
          <Breadcrumbs
            path={PATH}
            items={[
              { name: 'Home', href: '/' },
              { name: 'Westchester', href: '/westchester' },
              { name: 'Seasonal conditions' },
            ]}
          />
          <div className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
            <div>
              <p className="eyebrow">Before you go</p>
              <h1 className="text-h1 mt-3 text-pine-900">Seasonal dog park conditions in Westchester</h1>
              <p className="text-body-lg mt-4 max-w-2xl text-ink-700">
                Playland Dog Beach dates, closed listings, and runs whose hours follow dawn and dusk. We only state what the
                operator published. Local chatter about mud or busy weekends is not treated as a fact on a run page.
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

      {playland ? (
        <section aria-labelledby="playland-heading" className="py-12 md:py-16">
          <Container>
            <SectionHeader
              id="playland-heading"
              eyebrow="Seasonal dog beach"
              title={displayName(playland)}
              intro="The only Westchester listing we mark as seasonal_currently_open in the data."
            />
            <Reveal className="mt-8 max-w-3xl rounded-xl border border-line bg-white p-6 shadow-2 md:p-8">
              <p className="text-ink-700">
                <span className="font-semibold text-ink-900">Hours: </span>
                {publicText(playland.hours)}
              </p>
              {seasonText(playland) ? (
                <p className="mt-3 text-ink-700">
                  <span className="font-semibold text-ink-900">Season in our data: </span>
                  {seasonText(playland)}
                </p>
              ) : null}
              {playland.access ? (
                <p className="mt-3 text-ink-700">
                  <span className="font-semibold text-ink-900">Access: </span>
                  {publicText(playland.access)}
                </p>
              ) : null}
              <p className="mt-3 text-ink-700">
                Address: {cleanBody(playland.address)}, {playland.city_state_zip}
              </p>
              <p className="mt-4">
                <Link href={playland.path} className="font-semibold text-pine-700 underline underline-offset-4">
                  Full Playland Dog Beach page
                </Link>
              </p>
            </Reveal>
          </Container>
        </section>
      ) : null}

      <section aria-labelledby="closed-heading" className="bg-cream py-12 md:py-16">
        <Container>
          <SectionHeader
            id="closed-heading"
            eyebrow="Closed"
            title="Closed dog runs we still list"
            intro="Kept for search traffic, with links to the nearest open runs on each page."
          />
          <ul className="mt-8 space-y-4">
            {closed.map((r) => (
              <li key={r.id} className="rounded-xl border border-[#f6c4ab] bg-[#fff6f1] p-6 shadow-1">
                <p className="font-display text-xl font-bold text-[#7c2d12]">
                  <Link href={r.path} className="underline-offset-4 hover:underline">
                    {displayName(r)}
                  </Link>
                  <span className="ml-2 text-sm font-semibold uppercase tracking-wide">Closed</span>
                </p>
                <p className="mt-2 text-[#7c2d12]">{publicText(r.access)}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="daylight-heading" className="py-12 md:py-16">
        <Container>
          <SectionHeader
            id="daylight-heading"
            eyebrow="Hours"
            title="Runs that follow dawn and dusk"
            intro={`${dawnDusk.length} open listings whose hours mention dawn, dusk, sunrise, or sunset.`}
          />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {dawnDusk.map((r) => (
              <li key={r.id} className="rounded-lg border border-line bg-white p-4 shadow-1">
                <Link href={r.path} className="font-semibold text-pine-800 hover:text-pine-700">
                  {displayName(r)}
                </Link>
                <p className="mt-1 text-sm text-ink-500">
                  {r.town} · {firstSentence(r.hours)}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-ink-700">
            For mud, parking, and busy hour anecdotes from local forums, see{' '}
            <Link href="/westchester/dog-park-rules" className="font-semibold text-pine-700 underline underline-offset-4">
              dog park rules by town
            </Link>
            . Forum posts are not copied onto run pages as facts.
          </p>
          {seasonal.length > 0 ? (
            <p className="mt-3 text-sm text-ink-500">
              Seasonal open now: {seasonal.map((r) => displayName(r)).join(', ')}.
            </p>
          ) : null}
        </Container>
      </section>

      <FaqSection id="faq-heading" title="Seasonal conditions questions" faqs={pageFaqs} className="bg-cream py-12 md:py-16" />
    </div>
  );
}
