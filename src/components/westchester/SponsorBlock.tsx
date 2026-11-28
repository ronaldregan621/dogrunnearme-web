import sponsorsFile from '../../../data/sponsors.json';

// M1 placeholder. Reads data/sponsors.json (an empty array until real sponsors sign up).
// Never add fake sponsors. M3 finishes this block and links the empty state to /advertise.
export interface Sponsor {
  name: string;
  town: string; // town slug
  category: 'groomer' | 'vet' | 'trainer' | 'daycare' | string;
  url?: string;
  blurb?: string;
}

const sponsors = sponsorsFile as unknown as Sponsor[];

export default function SponsorBlock({ townSlug, category }: { townSlug: string; category?: string }) {
  const matches = sponsors.filter((s) => s.town === townSlug && (!category || s.category === category));

  if (matches.length === 0) {
    return (
      <aside
        aria-label="Featured local sponsor"
        className="rounded-2xl border border-dashed border-[var(--wc-line)] bg-[var(--wc-sun-soft)] p-5"
      >
        <p className="text-xs font-semibold uppercase tracking-wide text-[#7a5600]">Featured local sponsor</p>
        <p className="mt-2 font-display text-lg text-[var(--wc-ink)]">Your business here</p>
        <p className="mt-1 text-sm text-[var(--wc-body)]">
          Groomers, vets, trainers and daycares near this run can feature their business in this spot.
        </p>
      </aside>
    );
  }

  return (
    <aside aria-label="Featured local sponsor" className="rounded-2xl border border-[var(--wc-line)] bg-white p-5">
      <p className="text-xs font-semibold uppercase tracking-wide text-[var(--wc-muted)]">Featured local sponsor</p>
      <ul className="mt-3 space-y-3">
        {matches.map((s) => (
          <li key={s.name}>
            {s.url ? (
              <a href={s.url} rel="sponsored noopener" target="_blank" className="font-display text-lg text-[var(--wc-green-dark)] hover:underline">
                {s.name}
              </a>
            ) : (
              <span className="font-display text-lg text-[var(--wc-ink)]">{s.name}</span>
            )}
            {s.blurb ? <p className="text-sm text-[var(--wc-body)]">{s.blurb}</p> : null}
          </li>
        ))}
      </ul>
    </aside>
  );
}
