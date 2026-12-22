import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowDown, ArrowRight, Footprints, Home, Mail, Megaphone, Store, Truck } from 'lucide-react';
import Icon from '@/components/ui/Icon';
import { IconTile } from '@/components/ui/FeatureBadge';
import { listedRuns, recommendableRuns, towns } from '@/lib/westchester';
import { fitDescriptionVariants, fitTitle, pageMeta } from '@/lib/seo';
import { dogParks } from '@/data/dogParks';
import { CONTACT_EMAIL, FORMSPREE_ENDPOINT } from '@/lib/site';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import SponsorBlock from '@/components/westchester/SponsorBlock';
import AdvertiseForm, { SPONSOR_TIERS } from '@/components/AdvertiseForm';
import { buttonClass } from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import CountUp from '@/components/ui/CountUp';
import Reveal from '@/components/ui/Reveal';
import SectionHeader from '@/components/ui/SectionHeader';

const openRunTowns = new Set(recommendableRuns.map((r) => r.town)).size;
const listedTownCount = new Set(listedRuns.map((r) => r.town)).size;

export const metadata: Metadata = pageMeta({
  title: fitTitle(['Sponsor a Dog Run Page in Westchester, NY', 'Sponsor a Dog Run Page | DogRunNearMe', 'Sponsor a Dog Run Page']),
  description: fitDescriptionVariants([
    [
      ['Local groomers, vets, trainers, pet stores and daycares can sponsor a featured slot on Westchester town and dog run pages.'],
      [['Town Spotlight, Featured Partner and Exclusive Town tiers.', 'Three monthly sponsor tiers.'], 'Ask about a spot near you.'],
    ],
  ]),
  path: '/advertise',
});

const tiers = [
  {
    ...SPONSOR_TIERS[0],
    Icon: Store,
    benefits: [
      'A featured local sponsor card on one Westchester town page.',
      'Your name, one short line about what you do, and a link to your site.',
      'A clear sponsor label so visitors know it is paid placement.',
    ],
  },
  {
    ...SPONSOR_TIERS[1],
    Icon: Megaphone,
    benefits: [
      'Your card on the town page plus the dog run pages in that town.',
      'Sits near the map and directions, where people plan a visit.',
      'Good for businesses that serve the whole town, not just one park.',
    ],
  },
  {
    ...SPONSOR_TIERS[2],
    Icon: Home,
    benefits: [
      'One exclusive sponsor per town. No other paid cards share that town.',
      'Town page and every dog run page in the town carry your card.',
      'Sponsorship never changes how we rank or describe dog runs.',
    ],
  },
];

const steps = [
  {
    title: 'Tell us your town',
    body: 'Send the form below with your business name, the town you serve, and the tier you want. We reply by email.',
  },
  {
    title: 'We confirm the spot',
    body: 'We check that the spot in your town is open and tell you what it includes before anything goes live.',
  },
  {
    title: 'Your card goes up',
    body: 'Your business appears on the pages for that town, labeled as a featured local sponsor.',
  },
];

const audiences = [
  {
    Icon: Home,
    title: 'Local dog owners',
    body: 'People looking for a dog park in their own town, or the closest one when their town has none.',
  },
  {
    Icon: Footprints,
    title: 'Owners planning a visit',
    body: 'People checking hours, permit rules and whether a run has a small dog area before they drive over.',
  },
  {
    Icon: Truck,
    title: 'New neighbors',
    body: 'People who just moved to Westchester with a dog and are finding their regular spots, including a groomer and a vet.',
  },
];

export default function AdvertisePage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-pine-800 text-white">
        <div aria-hidden="true" className="bg-dots-light pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="float-slow pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-pine-600/60 blur-3xl" />
        <div aria-hidden="true" className="float-slow-alt pointer-events-none absolute -bottom-32 left-10 h-80 w-80 rounded-full bg-sun-500/15 blur-3xl" />
        <Container className="relative pb-28 pt-6 md:pb-32 md:pt-8">
          <Breadcrumbs tone="light" path="/advertise" items={[{ name: 'Home', href: '/' }, { name: 'Advertise' }]} />
          <div className="mt-10 max-w-3xl">
            <p className="eyebrow text-sun-400">For local pet businesses</p>
            <h1 className="text-display-xl hero-in-block mt-4 text-white">Sponsor a dog run page</h1>
            <p className="text-body-lg hero-in-block mt-5 max-w-2xl text-pine-100" style={{ animationDelay: '120ms' }}>
              Local groomers, vets, trainers, pet stores and daycares get a featured slot on Westchester town and dog run pages.
              DogRunNearMe lists {listedRuns.length} Westchester dog runs across {listedTownCount} towns. {recommendableRuns.length}{' '}
              are open now in {openRunTowns} towns. Closed runs stay listed and are never recommended. We also cover a page for each
              of {towns.length} towns and {dogParks.length} New York City dog parks.
            </p>
            <div className="hero-in-block mt-8 flex flex-wrap gap-3" style={{ animationDelay: '220ms' }}>
              <a href="#tiers" className={buttonClass('accent', 'lg')}>
                See sponsor tiers
                <Icon icon={ArrowDown} size={20} />
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Sponsor inquiry')}`}
                className="inline-flex min-h-14 items-center gap-2 rounded-md px-6 font-semibold text-white ring-1 ring-inset ring-white/30 transition-colors hover:bg-white/10 focus-visible:outline-white"
              >
                <Icon icon={Mail} size={20} />
                Email us
              </a>
            </div>
          </div>
        </Container>
      </section>

      <Container className="relative z-10 -mt-16">
        <Reveal as="ul" stagger className="grid gap-4 sm:grid-cols-3">
          {[
            { n: listedRuns.length, label: 'Westchester dog runs we list' },
            { n: recommendableRuns.length, label: 'Open now (closed stays listed)' },
            { n: dogParks.length, label: 'New York City dog parks' },
          ].map((s) => (
            <div key={s.label} className="h-full rounded-xl border border-line bg-white p-6 shadow-3">
              <p className="font-display text-5xl font-bold text-pine-800">
                <CountUp value={s.n} className="tabular" />
              </p>
              <p className="mt-2 font-medium text-ink-700">{s.label}</p>
            </div>
          ))}
        </Reveal>
        <p className="mt-4 text-sm text-ink-500">
          These are counts of what we list, not visitor numbers. We are a new directory and do not publish visitor numbers yet.
        </p>
      </Container>

      <section aria-labelledby="who-heading" className="py-16 md:py-24">
        <Container>
          <Reveal>
            <SectionHeader id="who-heading" eyebrow="Audience" title="Who visits" />
          </Reveal>
          <Reveal as="ul" stagger className="mt-8 grid gap-6 sm:grid-cols-3">
            {audiences.map(({ Icon: Glyph, title, body }) => (
              <div key={title} className="icon-row h-full rounded-lg border border-line bg-white p-6 shadow-2">
                <IconTile icon={Glyph} tone="pine" size="lg" />
                <h3 className="text-h3 mt-4 text-ink-900">{title}</h3>
                <p className="mt-2 text-ink-700">{body}</p>
              </div>
            ))}
          </Reveal>
        </Container>
      </section>

      <section id="tiers" aria-labelledby="tiers-heading" className="scroll-mt-24 bg-cream py-16 md:py-24">
        <Container>
          <Reveal>
            <SectionHeader
              id="tiers-heading"
              eyebrow="Pricing"
              title="What a featured local sponsor spot is"
              intro="Three monthly tiers. Prices are listed below. Sponsorship never changes the dog run listings or the order they appear in."
            />
          </Reveal>
          <Reveal as="ul" stagger className="mt-10 grid gap-6 lg:grid-cols-3">
            {tiers.map((t) => (
              <div
                key={t.value}
                data-sponsor-tier={t.value}
                className="flex h-full flex-col rounded-xl border border-line bg-white p-6 shadow-2"
              >
                <IconTile icon={t.Icon} tone="sun" size="lg" />
                <h3 className="text-h3 mt-4 text-ink-900">{t.label}</h3>
                <p className="mt-2 font-display text-3xl font-bold text-pine-800">{t.price}</p>
                <ul className="mt-4 flex-1 space-y-3 text-ink-700">
                  {t.benefits.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sun-500" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <a href="#inquiry" className={buttonClass('primary', 'md', 'mt-6')}>
                  Ask about {t.label}
                </a>
              </div>
            ))}
          </Reveal>

          <Reveal className="mt-12 rounded-xl border border-dashed border-sun-400 bg-white/70 p-5">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink-500">Preview of the card as it looks today</p>
            <SponsorBlock townName="White Plains" className="mt-3" />
          </Reveal>
        </Container>
      </section>

      <section aria-labelledby="how-heading" className="py-16 md:py-24">
        <Container>
          <Reveal>
            <SectionHeader id="how-heading" eyebrow="Three steps" title="How it works" />
          </Reveal>
          <Reveal as="ol" stagger className="mt-8 grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <div key={s.title} className="relative h-full rounded-lg border border-line bg-white p-6 shadow-2">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-sun-500 font-display text-xl font-bold text-pine-900 shadow-sun">
                  {i + 1}
                </span>
                <h3 className="text-h3 mt-4 text-ink-900">{s.title}</h3>
                <p className="mt-2 text-ink-700">{s.body}</p>
              </div>
            ))}
          </Reveal>
        </Container>
      </section>

      <section id="inquiry" aria-label="Sponsor inquiry" className="scroll-mt-24 pb-16 md:pb-24">
        <Container className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <AdvertiseForm
            endpoint={FORMSPREE_ENDPOINT}
            contactEmail={CONTACT_EMAIL}
            towns={towns.map((t) => ({ name: t.name, slug: t.slug })).sort((a, b) => a.name.localeCompare(b.name))}
          />
          <div className="space-y-4 lg:pt-2">
            <div className="rounded-lg border border-line bg-cream p-6">
              <IconTile icon={Mail} tone="white" size="lg" />
              <p className="mt-3 text-ink-700">
                Prefer email? Write to{' '}
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Sponsor inquiry')}`}
                  className="break-all font-semibold text-pine-700 underline underline-offset-4"
                >
                  {CONTACT_EMAIL}
                </a>{' '}
                with your business name, town and preferred tier.
              </p>
            </div>
            <p className="text-sm text-ink-500">
              Spotted a mistake on a dog run page instead? Use the Report a change link on that page so we can check it.
            </p>
            <Link href="/westchester" className="group inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-pine-700">
              See every Westchester dog run
              <Icon icon={ArrowRight} size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
