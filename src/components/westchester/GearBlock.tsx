import affiliate from '../../../data/affiliate.json';

// M1 placeholder. Items with a placeholder url render without a link. M3 finishes this block.
interface GearItem {
  id: string;
  name: string;
  why: string;
  retailer: string;
  url: string;
}

const items = (affiliate as unknown as { items: GearItem[] }).items;
const disclosure = (affiliate as unknown as { disclosure: string }).disclosure;

export default function GearBlock() {
  return (
    <section aria-labelledby="gear-heading" className="rounded-2xl border border-[var(--wc-line)] bg-white p-5">
      <h2 id="gear-heading" className="font-display text-xl text-[var(--wc-ink)]">
        What to bring
      </h2>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {items.map((g) => (
          <li key={g.id} className="rounded-xl bg-[var(--wc-green-soft)] p-4">
            {/^https:\/\//.test(g.url) ? (
              <a href={g.url} rel="sponsored nofollow noopener" target="_blank" className="font-semibold text-[var(--wc-green-dark)] hover:underline">
                {g.name}
              </a>
            ) : (
              <span className="font-semibold text-[var(--wc-ink)]">{g.name}</span>
            )}
            <p className="mt-1 text-sm text-[var(--wc-body)]">{g.why}</p>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-[var(--wc-muted)]">{disclosure}</p>
    </section>
  );
}
