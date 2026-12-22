import { ArrowUpRight } from 'lucide-react';
import Icon from '@/components/ui/Icon';
import { ICONS } from '@/components/ui/icons';
import sponsorsFile from '../../../data/sponsors.json';
import { cn } from '@/lib/cn';
import { buttonClass } from '@/components/ui/Button';
import { AdvertiseLink, SponsorTrackedLink } from '@/components/analytics/TrackedLinks';

// FeaturedSponsorCard (DESIGN.md 8.8), the yellow box.
// Reads data/sponsors.json, which stays an empty array until a real sponsor signs up.
// Never add fake or sample sponsors to that file. Each entry looks like:
// { "name": "...", "town": "<towns.json slug>", "category": "groomer" | "vet" | "trainer" | "daycare" | "other",
//   "url": "https://...", "blurb": "One short line in plain words." }
// This is a server component on purpose: sponsor data never ships in client JavaScript.
export interface Sponsor {
  name: string;
  town: string;
  category: string;
  url?: string;
  blurb?: string;
}

export const SPONSOR_CATEGORIES: Record<string, string> = {
  groomer: 'Groomer',
  vet: 'Veterinarian',
  trainer: 'Trainer',
  daycare: 'Dog daycare',
  other: 'Local business',
};

const MAX_SHOWN = 2;

function validSponsors(): Sponsor[] {
  const raw = Array.isArray(sponsorsFile) ? (sponsorsFile as unknown[]) : [];
  return raw.filter((s): s is Sponsor => {
    if (!s || typeof s !== 'object') return false;
    const o = s as Record<string, unknown>;
    return typeof o.name === 'string' && o.name.trim() !== '' && typeof o.town === 'string' && typeof o.category === 'string';
  });
}

/** Sponsors for one town, optionally one category. Exported so pages and tests share the rule. */
export function sponsorsFor(townSlug: string, category?: string): Sponsor[] {
  return validSponsors()
    .filter((s) => s.town === townSlug && (!category || s.category === category))
    .slice(0, MAX_SHOWN);
}

const shell =
  'on-sun sheen rounded-xl border-[1.5px] border-sun-400 bg-sun-100 p-6 shadow-sun transition-[transform,box-shadow] duration-[250ms] ease-out-expo';

function Eyebrow() {
  return (
    <p className="relative z-[2] flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-sun-800">
      <Icon icon={ICONS.sponsor} size={16} />
      Featured local sponsor
    </p>
  );
}

/**
 * With a town, shows that town's sponsors (or the empty card). Without a town (hub, homepage, advertise
 * preview), always shows the empty card, since sponsors are sold per town.
 */
export default function SponsorBlock({
  townSlug,
  townName,
  category,
  className,
  layout = 'stack',
  audience = 'dog-runs',
}: {
  townSlug?: string;
  townName?: string;
  category?: string;
  className?: string;
  layout?: 'stack' | 'wide';
  /** dog-runs keeps existing town page copy. local is for emergency and similar pages. */
  audience?: 'dog-runs' | 'local';
}) {
  const matches = townSlug ? sponsorsFor(townSlug, category) : [];
  const where = townName || 'Westchester';
  const reachLine =
    audience === 'local'
      ? 'Reach local dog owners.'
      : `Reach dog owners looking at dog runs in ${where}.`;
  const detailLine =
    audience === 'local'
      ? 'Groomers, vets, trainers and daycares can feature their business in this spot for local dog owners.'
      : `Groomers, vets, trainers and daycares in ${where} can feature their business in this spot for dog owners looking at runs nearby.`;
  const rankingLine =
    audience === 'local'
      ? 'Sponsors pay to appear here. Sponsorship never changes hospital order or emergency details.'
      : 'Sponsors pay to appear here. We do not rank dog runs by sponsorship.';

  if (matches.length === 0) {
    return (
      <aside aria-label="Featured local sponsor" data-sponsor-block="empty" className={cn(shell, className)}>
        <div className={cn('relative z-[2]', layout === 'wide' && 'md:flex md:items-center md:justify-between md:gap-8')}>
          <div>
            <Eyebrow />
            <p className="mt-3 font-display text-2xl font-bold leading-tight text-pine-900">Your business here</p>
            <p className="mt-2 font-semibold text-ink-900">{reachLine}</p>
            <p className="mt-1 text-sm text-ink-700">{detailLine}</p>
            <p className="mt-3 text-sm font-semibold text-pine-800" data-sponsor-callout>
              Own a local pet business?{' '}
              <AdvertiseLink
                href="/advertise"
                placement="sponsor_block_empty_inline"
                className="underline underline-offset-2 hover:text-pine-900"
              >
                Sponsor this page.
              </AdvertiseLink>
            </p>
          </div>
          <AdvertiseLink
            href="/advertise"
            placement="sponsor_block_empty_cta"
            className={buttonClass('primary', 'sm', cn('mt-5', layout === 'wide' && 'md:mt-0 md:shrink-0'))}
          >
            Advertise with us
          </AdvertiseLink>
        </div>
      </aside>
    );
  }

  return (
    <aside aria-label="Featured local sponsor" data-sponsor-block="filled" className={cn(shell, className)}>
      <div className="relative z-[2]">
        <Eyebrow />
        <ul className="mt-4 space-y-5">
          {matches.map((s) => {
            const live = Boolean(s.url && /^https:\/\//.test(s.url));
            return (
              <li key={`${s.town}-${s.name}`} data-sponsor-name={s.name} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white font-display text-xl font-bold text-pine-800 shadow-1 ring-1 ring-sun-400"
                >
                  {s.name.trim().charAt(0).toUpperCase()}
                </span>
                <div className="min-w-0">
                  <span className="inline-flex rounded-full bg-white px-2.5 py-1 text-xs font-semibold leading-none text-sun-800 ring-1 ring-inset ring-sun-200">
                    {SPONSOR_CATEGORIES[s.category] || SPONSOR_CATEGORIES.other} in {where}
                  </span>
                  <p className="mt-2 font-display text-xl font-bold leading-snug text-pine-900">{s.name}</p>
                  {s.blurb ? <p className="mt-1 text-sm text-ink-700">{s.blurb}</p> : null}
                  {live ? (
                    <SponsorTrackedLink
                      href={s.url!}
                      sponsorName={s.name}
                      placement="sponsor_block"
                      rel="sponsored noopener"
                      target="_blank"
                      className={buttonClass('primary', 'sm', 'mt-3')}
                    >
                      Visit {s.name}
                      <Icon icon={ArrowUpRight} size={16} />
                      <span className="sr-only">(opens in a new tab)</span>
                    </SponsorTrackedLink>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-5 text-xs text-ink-700">
          {rankingLine}{' '}
          <AdvertiseLink
            href="/advertise"
            placement="sponsor_block_filled_footer"
            className="font-semibold underline underline-offset-2 hover:text-pine-800"
          >
            Advertise with us
          </AdvertiseLink>
        </p>
      </div>
    </aside>
  );
}
