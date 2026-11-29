import Link from 'next/link';
import sponsorsFile from '../../../data/sponsors.json';

// Reads data/sponsors.json, which stays an empty array until a real sponsor signs up.
// Never add fake or sample sponsors to that file. Each entry looks like:
// { "name": "...", "town": "<towns.json slug>", "category": "groomer" | "vet" | "trainer" | "daycare" | "other",
//   "url": "https://...", "blurb": "One short line in plain words." }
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

export default function SponsorBlock({
  townSlug,
  townName,
  category,
}: {
  townSlug: string;
  townName: string;
  category?: string;
}) {
  const matches = sponsorsFor(townSlug, category);

  if (matches.length === 0) {
    return (
      <aside
        aria-label="Featured local sponsor"
        data-sponsor-block="empty"
        className="rounded-2xl border-2 border-dashed border-[var(--wc-sun)] bg-[var(--wc-sun-soft)] p-5"
      >
        <p className="text-xs font-semibold uppercase tracking-wide text-[#7a5600]">Featured local sponsor</p>
        <p className="mt-2 font-display text-lg text-[var(--wc-ink)]">Your business here</p>
        <p className="mt-1 text-sm text-[var(--wc-body)]">
          Groomers, vets, trainers and daycares in {townName} can feature their business in this spot for dog owners
          looking at runs nearby.
        </p>
        <Link
          href="/advertise"
          className="mt-3 inline-flex items-center rounded-full bg-[var(--wc-ink)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--wc-green-dark)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wc-green-dark)]"
        >
          Advertise with us
        </Link>
      </aside>
    );
  }

  return (
    <aside aria-label="Featured local sponsor" data-sponsor-block="filled" className="rounded-2xl border border-[var(--wc-line)] bg-white p-5">
      <p className="text-xs font-semibold uppercase tracking-wide text-[var(--wc-muted)]">Featured local sponsor</p>
      <ul className="mt-3 space-y-4">
        {matches.map((s) => (
          <li key={`${s.town}-${s.name}`} data-sponsor-name={s.name}>
            <p className="text-xs text-[var(--wc-muted)]">{SPONSOR_CATEGORIES[s.category] || SPONSOR_CATEGORIES.other} in {townName}</p>
            {s.url && /^https:\/\//.test(s.url) ? (
              <a
                href={s.url}
                rel="sponsored noopener"
                target="_blank"
                className="font-display text-lg text-[var(--wc-green-dark)] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wc-green)]"
              >
                {s.name}
              </a>
            ) : (
              <span className="font-display text-lg text-[var(--wc-ink)]">{s.name}</span>
            )}
            {s.blurb ? <p className="mt-1 text-sm text-[var(--wc-body)]">{s.blurb}</p> : null}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-[var(--wc-muted)]">
        Sponsors pay to appear here. We do not rank dog runs by sponsorship.{' '}
        <Link href="/advertise" className="underline underline-offset-2 hover:text-[var(--wc-green-dark)]">
          Advertise with us
        </Link>
      </p>
    </aside>
  );
}
