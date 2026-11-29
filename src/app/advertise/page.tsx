import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_URL, recommendableRuns, towns } from '@/lib/westchester';
import { dogParks } from '@/data/dogParks';
import { CONTACT_EMAIL, FORMSPREE_ENDPOINT } from '@/lib/site';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import AdvertiseForm from '@/components/AdvertiseForm';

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

export default function AdvertisePage() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Advertise' }]} />

        <header className="mt-6 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-[var(--wc-green-dark)]">For local pet businesses</p>
          <h1 className="mt-2 font-display text-4xl leading-tight text-[var(--wc-ink)] sm:text-5xl">
            Advertise to dog owners at Westchester dog runs
          </h1>
          <p className="mt-4 text-lg text-[var(--wc-body)]">
            DogRunNearMe lists {recommendableRuns.length} open dog runs across {openRunTowns} Westchester towns, with a page
            for each of {towns.length} towns and {dogParks.length} New York City dog parks. If you groom, train, treat or
            care for dogs near one of them, a featured local sponsor spot puts your business on the pages your neighbors
            read before they head out.
          </p>
        </header>

        <section aria-labelledby="who-heading" className="mt-12">
          <h2 id="who-heading" className="font-display text-2xl text-[var(--wc-ink)] sm:text-3xl">
            Who visits
          </h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-3">
            <div className="rounded-2xl bg-[var(--wc-green-soft)] p-5">
              <h3 className="font-semibold text-[var(--wc-ink)]">Local dog owners</h3>
              <p className="mt-2 text-[var(--wc-body)]">
                People looking for a dog park in their own town, or the closest one when their town has none.
              </p>
            </div>
            <div className="rounded-2xl bg-[var(--wc-green-soft)] p-5">
              <h3 className="font-semibold text-[var(--wc-ink)]">Owners planning a visit</h3>
              <p className="mt-2 text-[var(--wc-body)]">
                People checking hours, permit rules and whether a run has a small dog area before they drive over.
              </p>
            </div>
            <div className="rounded-2xl bg-[var(--wc-green-soft)] p-5">
              <h3 className="font-semibold text-[var(--wc-ink)]">New neighbors</h3>
              <p className="mt-2 text-[var(--wc-body)]">
                People who just moved to Westchester with a dog and are finding their regular spots, including a groomer and
                a vet.
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm text-[var(--wc-muted)]">
            We are a new directory and do not publish visitor numbers yet. Ask us and we will share what we have.
          </p>
        </section>

        <section aria-labelledby="slot-heading" className="mt-12">
          <h2 id="slot-heading" className="font-display text-2xl text-[var(--wc-ink)] sm:text-3xl">
            What a featured local sponsor spot is
          </h2>
          <ul className="mt-4 space-y-3 text-[var(--wc-body)]">
            <li className="flex gap-3">
              <span aria-hidden="true" className="mt-2 h-2.5 w-2.5 flex-none rounded-full bg-[var(--wc-sun)]" />
              <span>
                A card with your business name, one short line about what you do, and a link to your website.
              </span>
            </li>
            <li className="flex gap-3">
              <span aria-hidden="true" className="mt-2 h-2.5 w-2.5 flex-none rounded-full bg-[var(--wc-sun)]" />
              <span>
                It shows on one town page, for example{' '}
                <Link href="/westchester/white-plains" className="font-semibold text-[var(--wc-green-dark)] underline underline-offset-4">
                  dog runs in White Plains
                </Link>
                , and on every dog run page in that town.
              </span>
            </li>
            <li className="flex gap-3">
              <span aria-hidden="true" className="mt-2 h-2.5 w-2.5 flex-none rounded-full bg-[var(--wc-sun)]" />
              <span>Groomers, vets, trainers and daycares. We keep it to a small number of sponsors per town.</span>
            </li>
            <li className="flex gap-3">
              <span aria-hidden="true" className="mt-2 h-2.5 w-2.5 flex-none rounded-full bg-[var(--wc-sun)]" />
              <span>
                Every card is clearly labeled &ldquo;Featured local sponsor&rdquo;. Sponsorship never changes the dog run
                listings, the order they appear in, or what we say about them.
              </span>
            </li>
          </ul>
        </section>

        <section aria-labelledby="how-heading" className="mt-12">
          <h2 id="how-heading" className="font-display text-2xl text-[var(--wc-ink)] sm:text-3xl">
            How it works
          </h2>
          <ol className="mt-4 grid gap-5 sm:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-[var(--wc-line)] p-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--wc-sun)] font-display text-lg text-[var(--wc-ink)]">
                  {i + 1}
                </span>
                <h3 className="mt-3 font-semibold text-[var(--wc-ink)]">{s.title}</h3>
                <p className="mt-1 text-[var(--wc-body)]">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="inquiry" aria-label="Sponsor inquiry" className="mt-12 grid gap-8 lg:grid-cols-[1fr_16rem]">
          <AdvertiseForm
            endpoint={FORMSPREE_ENDPOINT}
            contactEmail={CONTACT_EMAIL}
            towns={towns.map((t) => ({ name: t.name, slug: t.slug })).sort((a, b) => a.name.localeCompare(b.name))}
          />
          <div className="space-y-4 text-[var(--wc-body)]">
            <p>
              Prefer email? Write to{' '}
              <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Sponsor inquiry')}`} className="font-semibold text-[var(--wc-green-dark)] underline underline-offset-4">
                {CONTACT_EMAIL}
              </a>{' '}
              with your business name and town.
            </p>
            <p className="text-sm text-[var(--wc-muted)]">
              Spotted a mistake on a dog run page instead? Use the Report a change link on that page so we can check it.
            </p>
            <p className="text-sm">
              <Link href="/westchester" className="font-semibold text-[var(--wc-green-dark)] underline underline-offset-4">
                See every Westchester dog run
              </Link>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
