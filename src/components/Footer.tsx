import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import { ICONS } from '@/components/ui/icons';
import { formatDate, listedRuns, marketVerifiedDate, townPath, towns } from '@/lib/westchester';
import { CONTACT_EMAIL } from '@/lib/site';
import Logo from '@/components/Logo';
import { AdvertiseLink, OutboundTrackedLink } from '@/components/analytics/TrackedLinks';

// The 8 towns with the most listed dog runs, ties by name.
const topTowns = towns
  .filter((t) => t.has_runs)
  .map((t) => ({ ...t, n: listedRuns.filter((r) => r.town === t.name && r.status !== 'closed').length }))
  .filter((t) => t.n > 0)
  .sort((a, b) => b.n - a.n || a.name.localeCompare(b.name))
  .slice(0, 8);

const explore = [
  { href: '/parks', label: 'Dog parks near me' },
  { href: '/westchester', label: 'Westchester dog runs' },
  { href: '/westchester/best-dog-runs', label: 'Best dog runs in Westchester' },
  { href: '/westchester/dog-park-rules', label: 'Westchester rules by town' },
  { href: '/westchester/seasonal-conditions', label: 'Seasonal conditions' },
  { href: '/fairfield-county', label: 'Fairfield County, CT guide' },
  { href: '/nyc', label: 'NYC dog parks' },
  { href: '/trails', label: 'Dog friendly trails' },
  { href: '/trails/westchester', label: 'Westchester trails' },
  { href: '/swimming', label: 'Dog beaches and swimming' },
  { href: '/swimming/fairfield-county', label: 'Fairfield dog beaches' },
  { href: '/dog-licenses', label: 'Dog licenses by town' },
  { href: '/emergency-vets', label: 'Emergency vets' },
  { href: '/dog-groomers', label: 'Dog groomers' },
  { href: '/self-serve-dog-wash', label: 'Self serve dog wash' },
  { href: '/dog-daycare', label: 'Dog daycare' },
  { href: '/dog-boarding', label: 'Dog boarding' },
  { href: '/dog-training', label: 'Dog training' },
  { href: '/dog-friendly-restaurants', label: 'Dog friendly restaurants' },
  { href: '/low-cost-vets', label: 'Low cost vet care' },
  { href: '/dog-rules', label: 'NYC dog park rules' },
  { href: '/questions', label: 'Questions and answers' },
  { href: '/faq', label: 'FAQ' },
];

const linkClass =
  'inline-flex min-h-10 items-center rounded-sm text-[0.95rem] text-cream/80 transition-colors hover:text-white focus-visible:outline-sun-400';

function Column({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <nav aria-labelledby={id}>
      <h2 id={id} className="font-sans text-xs font-bold uppercase tracking-[0.12em] text-sun-400">
        {title}
      </h2>
      <ul className="mt-4 space-y-0.5">{children}</ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <div className="bg-cream pt-10 md:pt-16">
      <footer className="bg-pine-900 text-cream md:mx-3 md:rounded-t-xl">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-16">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <Link href="/" className="inline-block rounded-md focus-visible:outline-sun-400" aria-label="DogRunNearMe home">
                <Logo tone="light" />
              </Link>
              <p className="mt-4 max-w-xs text-[0.95rem] leading-relaxed text-cream/75">
                A local guide to public dog runs in Westchester County, Fairfield County, and New York City. We list hours,
                permit rules and amenities as each town or park publishes them, and link to the source.
              </p>
            </div>

            <Column id="footer-towns" title="Westchester towns">
              {topTowns.map((t) => (
                <li key={t.slug}>
                  <Link href={townPath(t.slug)} className={linkClass}>
                    Dog runs in {t.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/westchester#towns-heading" className={`${linkClass} font-semibold text-sun-400 hover:text-sun-200`}>
                  All {towns.length} towns
                </Link>
              </li>
            </Column>

            <Column id="footer-explore" title="Explore">
              {explore.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </Column>

            <Column id="footer-business" title="For businesses">
              <li>
                <AdvertiseLink href="/advertise" placement="footer" className={linkClass}>
                  Advertise with us
                </AdvertiseLink>
              </li>
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
                  Contact
                </a>
              </li>
              <li>
                <Link href="/privacy" className={linkClass}>
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/#about" className={linkClass}>
                  Our story
                </Link>
              </li>
              <li>
                <OutboundTrackedLink
                  href="https://github.com/ronaldregan621/dogrunnearme-web"
                  destination="https://github.com/ronaldregan621/dogrunnearme-web"
                  placement="footer_github"
                  target="_blank"
                  rel="noreferrer"
                  className={linkClass}
                >
                  GitHub
                </OutboundTrackedLink>
              </li>
            </Column>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-cream/65 sm:flex-row sm:items-center sm:justify-between">
            <p>&copy; {new Date().getFullYear()} DogRunNearMe. All rights reserved.</p>
            <p>
              <Link href="/privacy" className="rounded-sm underline-offset-4 hover:text-white hover:underline focus-visible:outline-sun-400">
                Privacy
              </Link>
            </p>
            <p className="inline-flex items-center gap-1.5">
              <Icon icon={ICONS.verified} size={16} className="text-pine-300" />
              Westchester data last verified {formatDate(marketVerifiedDate)}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
