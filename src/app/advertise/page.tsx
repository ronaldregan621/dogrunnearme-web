import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowDown, ArrowRight, Footprints, Home, Mail, MapPinned, Tag, Truck } from 'lucide-react';
import { SITE_URL, recommendableRuns, towns } from '@/lib/westchester';
import { dogParks } from '@/data/dogParks';
import { CONTACT_EMAIL, FORMSPREE_ENDPOINT } from '@/lib/site';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import SponsorBlock from '@/components/westchester/SponsorBlock';
import AdvertiseForm from '@/components/AdvertiseForm';
import { buttonClass } from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import CountUp from '@/components/ui/CountUp';
import Reveal from '@/components/ui/Reveal';
import SectionHeader from '@/components/ui/SectionHeader';

const openRunTowns = new Set(recommendableRuns.map((r) => r.town)).size;

export const metadata: Metadata = {
  // The root layout template adds " | DogRunNearMe".
  title: 'Advertise to Westchester Dog Owners',
  description:
    'Put your groomer, vet, trainer or daycare in front of dog owners looking up Westchester dog runs. Ask about a featured local sponsor spot on a town page.',
  alternates: { canonical: `${SITE_URL}/advertise` },
};

const steps = [
  {
    title: 'Tell us your town',
    body: 'Send the form below with your business name and the town you serve. We reply by email.',
  },
  {
    title: 'We confirm the spot',
    body: 'We check that the spot in your town is open and tell you what it includes before anything goes live.',
  },
  {
    title: 'Your card goes up',
    body: 'Your business appears on that town page and on the dog run pages in that town, labeled as a featured local sponsor.',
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
      {/* Hero */}
      <section className="relative overflow-hidden bg-pine-800 text-white">
        <div aria-hidden="true" className="bg-dots-light pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="float-slow pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-pine-600/60 blur-3xl" />
        <div aria-hidden="true" className="float-slow-alt pointer-events-none absolute -bottom-32 left-10 h-80 w-80 rounded-full bg-sun-500/15 blur-3xl" />
        <Container className="relative pb-28 pt-6 md:pb-32 md:pt-8">
          <Breadcrumbs tone="light" items={[{ name: 'Home', href: '/' }, { name: 'Advertise' }]} />
          <div className="mt-10 max-w-3xl">
            <p className="eyebrow text-sun-400">For local pet businesses</p>
            <h1 className="text-display-xl hero-in-block mt-4 text-white">Put your business in front of Westchester dog owners</h1>
            <p className="text-body-lg hero-in-block mt-5 max-w-2xl text-pine-100" style={{ animationDelay: '120ms' }}>
              DogRunNearMe lists {recommendableRuns.length} open dog runs across {openRunTowns} Westchester towns, with a page
              for each of {towns.length} towns and {dogParks.length} New York City dog parks. If you groom, train, treat or
              care for dogs near one of them, a featured local sponsor spot puts your business on the pages your neighbors
              read before they head out.
            </p>
            <div className="hero-in-block mt-8 flex flex-wrap gap-3" style={{ animationDelay: '220ms' }}>
              <a href="#inquiry" className={buttonClass('accent', 'lg')}>
                Send an inquiry
                <ArrowDown className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Sponsor inquiry')}`}
                className="inline-flex min-h-14 items-center gap-2 rounded-md px-6 font-semibold text-white ring-1 ring-inset ring-white/30 transition-colors hover:bg-white/10 focus-visible:outline-white"
              >
                <Mail className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                Email us
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* Stat tiles, overlapping the hero */}
      <Container className="relative z-10 -mt-16">
        <Reveal as="ul" stagger className="grid gap-4 sm:grid-cols-3">
          {[
            { n: recommendableRuns.length, label: 'Open dog runs listed in Westchester' },
            { n: towns.length, label: 'Westchester town pages' },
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

      {/* Who visits */}
      <section aria-labelledby="who-heading" className="py-16 md:py-24">
        <Container>
          <Reveal>
            <SectionHeader id="who-heading" eyebrow="Audience" title="Who visits" />
          </Reveal>
          <Reveal as="ul" stagger className="mt-8 grid gap-6 sm:grid-cols-3">
            {audiences.map(({ Icon, title, body }) => (
              <div key={title} className="h-full rounded-lg border border-line bg-white p-6 shadow-2">
                <span aria-hidden="true" className="grid h-12 w-12 place-items-center rounded-full bg-pine-100 text-pine-700">
                  <Icon className="h-6 w-6" strokeWidth={1.75} />
                </span>
                <h3 className="text-h3 mt-4 text-ink-900">{title}</h3>
                <p className="mt-2 text-ink-700">{body}</p>
              </div>
            ))}
          </Reveal>
          <p className="mt-6 text-sm text-ink-500">
            We are a new directory and do not publish visitor numbers yet. Ask us and we will share what we have.
          </p>
        </Container>
      </section>

      {/* What a spot is, with placement cards and a live preview */}
      <section aria-labelledby="slot-heading" className="bg-cream py-16 md:py-24">
        <Container>
          <Reveal>
            <SectionHeader id="slot-heading" eyebrow="Placement" title="What a featured local sponsor spot is" />
          </Reveal>
          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
            <Reveal as="ul" stagger className="space-y-4 text-ink-700">
              <div className="flex gap-3">
                <span aria-hidden="true" className="mt-2 h-2.5 w-2.5 flex-none rounded-full bg-sun-500" />
                <span>A card with your business name, one short line about what you do, and a link to your website.</span>
              </div>
              <div className="flex gap-3">
                <span aria-hidden="true" className="mt-2 h-2.5 w-2.5 flex-none rounded-full bg-sun-500" />
                <span>
                  It shows on one town page, for example{' '}
                  <Link href="/westchester/white-plains" className="font-semibold text-pine-700 underline underline-offset-4">
                    dog runs in White Plains
                  </Link>
                  , and on every dog run page in that town.
                </span>
              </div>
              <div className="flex gap-3">
                <span aria-hidden="true" className="mt-2 h-2.5 w-2.5 flex-none rounded-full bg-sun-500" />
                <span>Groomers, vets, trainers and daycares. We keep it to a small number of sponsors per town.</span>
              </div>
              <div className="flex gap-3">
                <span aria-hidden="true" className="mt-2 h-2.5 w-2.5 flex-none rounded-full bg-sun-500" />
                <span>
                  Every card is clearly labeled &ldquo;Featured local sponsor&rdquo;. Sponsorship never changes the dog run
                  listings, the order they appear in, or what we say about them.
                </span>
              </div>
            </Reveal>

            <Reveal className="rounded-xl border border-dashed border-sun-400 bg-white/70 p-5">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink-500">Preview of the card as it looks today</p>
              <SponsorBlock townName="White Plains" className="mt-3" />
            </Reveal>
          </div>

          <Reveal as="ul" stagger className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="h-full rounded-lg border border-line bg-white p-6 shadow-2">
              <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-md bg-sun-100 text-sun-800">
                <MapPinned className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <h3 className="text-h3 mt-4 text-ink-900">Town page spot</h3>
              <p className="mt-2 text-ink-700">
                Sits in the list of runs on your town page, after the first few cards, where people compare the runs near them.
              </p>
            </div>
            <div className="h-full rounded-lg border border-line bg-white p-6 shadow-2">
              <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-md bg-sun-100 text-sun-800">
                <Tag className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <h3 className="text-h3 mt-4 text-ink-900">Run page spot</h3>
              <p className="mt-2 text-ink-700">
                Sits in the sidebar of every dog run page in your town, next to the map and directions.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* How it works */}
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

      {/* Inquiry form */}
      <section id="inquiry" aria-label="Sponsor inquiry" className="scroll-mt-24 pb-16 md:pb-24">
        <Container className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <AdvertiseForm
            endpoint={FORMSPREE_ENDPOINT}
            contactEmail={CONTACT_EMAIL}
            towns={towns.map((t) => ({ name: t.name, slug: t.slug })).sort((a, b) => a.name.localeCompare(b.name))}
          />
          <div className="space-y-4 lg:pt-2">
            <div className="rounded-lg border border-line bg-cream p-6">
              <Mail className="h-6 w-6 text-pine-600" strokeWidth={1.75} aria-hidden="true" />
              <p className="mt-3 text-ink-700">
                Prefer email? Write to{' '}
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Sponsor inquiry')}`}
                  className="break-all font-semibold text-pine-700 underline underline-offset-4"
                >
                  {CONTACT_EMAIL}
                </a>{' '}
                with your business name and town.
              </p>
            </div>
            <p className="text-sm text-ink-500">
              Spotted a mistake on a dog run page instead? Use the Report a change link on that page so we can check it.
            </p>
            <Link href="/westchester" className="group inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-pine-700">
              See every Westchester dog run
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
