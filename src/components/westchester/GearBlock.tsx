import affiliate from '../../../data/affiliate.json';

// Generic gear picks from data/affiliate.json. An item whose url does not start with https:// is a placeholder
// and renders as plain text with no link. The disclosure line always shows, above the picks.
interface GearItem {
  id: string;
  name: string;
  why: string;
  retailer: string;
  url: string;
}

const file = affiliate as unknown as { disclosure: string; items: GearItem[] };
export const GEAR_DISCLOSURE = file.disclosure;
const items = file.items.slice(0, 4);

export function isLiveAffiliateUrl(url: string): boolean {
  return /^https:\/\//.test(url);
}

export default function GearBlock({ headingId = 'gear-heading' }: { headingId?: string }) {
  return (
    <section aria-labelledby={headingId} data-gear-block className="rounded-2xl border border-[var(--wc-line)] bg-white p-5">
      <h2 id={headingId} className="font-display text-xl text-[var(--wc-ink)]">
        What to bring
      </h2>
      <p data-affiliate-disclosure className="mt-1 text-xs text-[var(--wc-muted)]">
        {GEAR_DISCLOSURE}
      </p>
      <ul className="mt-3 grid gap-3">
        {items.map((g) => (
          <li key={g.id} className="rounded-xl bg-[var(--wc-green-soft)] p-4">
            {isLiveAffiliateUrl(g.url) ? (
              <a
                href={g.url}
                rel="sponsored nofollow noopener"
                target="_blank"
                data-affiliate-link
                className="font-semibold text-[var(--wc-green-dark)] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wc-green)]"
              >
                {g.name}
                <span className="sr-only"> (opens {g.retailer} in a new tab)</span>
              </a>
            ) : (
              <span className="font-semibold text-[var(--wc-ink)]">{g.name}</span>
            )}
            <p className="mt-1 text-sm text-[var(--wc-body)]">{g.why}</p>
            {isLiveAffiliateUrl(g.url) ? <p className="mt-1 text-xs text-[var(--wc-muted)]">At {g.retailer}</p> : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
