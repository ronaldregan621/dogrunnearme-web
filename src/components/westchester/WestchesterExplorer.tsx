'use client';

import { useId, useMemo, useState, type ReactNode } from 'react';
import { FILTERS, passesFilters, type FilterKey } from '@/lib/filters';
import type { MapRun } from '@/lib/westchester';
import RunMap from './RunMap';

export interface ExplorerItem {
  run: MapRun;
  card: ReactNode;
}

export default function WestchesterExplorer({ items }: { items: ExplorerItem[] }) {
  const id = useId();
  const [active, setActive] = useState<FilterKey[]>([]);

  const visible = useMemo(() => items.filter((i) => passesFilters(i.run.features, active)), [items, active]);
  const visibleRuns = useMemo(() => visible.map((i) => i.run), [visible]);

  const tally = useMemo(() => {
    const out = {} as Record<FilterKey, { yes: number; reported: number; unknown: number; no: number }>;
    for (const f of FILTERS) out[f.key] = { yes: 0, reported: 0, unknown: 0, no: 0 };
    for (const i of items) for (const f of FILTERS) out[f.key][i.run.features[f.key]] += 1;
    return out;
  }, [items]);

  function toggle(key: FilterKey) {
    setActive((cur) => (cur.includes(key) ? cur.filter((k) => k !== key) : [...cur, key]));
  }

  const hidden = items.length - visible.length;

  return (
    <div>
      <fieldset className="rounded-2xl border border-[var(--wc-line)] bg-[var(--wc-green-soft)]/60 p-4 sm:p-5">
        <legend className="px-1 text-sm font-semibold text-[var(--wc-ink)]">Show only runs that list</legend>
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const checked = active.includes(f.key);
            const inputId = `${id}-${f.key}`;
            return (
              <div key={f.key}>
                <input
                  id={inputId}
                  type="checkbox"
                  className="peer sr-only"
                  checked={checked}
                  onChange={() => toggle(f.key)}
                  data-filter={f.key}
                />
                <label
                  htmlFor={inputId}
                  className="inline-flex min-h-11 cursor-pointer select-none items-center gap-2 rounded-full border-2 border-[var(--wc-line)] bg-white px-4 text-sm font-medium text-[var(--wc-ink)] transition hover:border-[var(--wc-green)] peer-checked:border-[var(--wc-green)] peer-checked:bg-[var(--wc-green)] peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--wc-green-dark)]"
                >
                  {f.label}
                  <span className={checked ? 'text-white/85' : 'text-[var(--wc-muted)]'}>({tally[f.key].yes})</span>
                </label>
              </div>
            );
          })}
        </div>
        <p className="mt-3 text-xs text-[var(--wc-muted)]">
          A filter only shows runs where our sources confirm that feature. When a feature is not listed, or only a
          directory site mentions it, we count it as unknown, not as a no, so a hidden run may still have it.
        </p>
      </fieldset>

      <p className="mt-4 text-sm text-[var(--wc-body)]" aria-live="polite" data-explorer-count={visible.length}>
        Showing {visible.length} of {items.length} open dog runs.
        {active.length > 0 && hidden > 0 ? ` ${hidden} hidden because the feature is not confirmed for them.` : ''}
      </p>
      {active.length > 0 ? (
        <ul className="mt-1 space-y-0.5 text-xs text-[var(--wc-muted)]">
          {FILTERS.filter((f) => active.includes(f.key)).map((f) => {
            const t = tally[f.key];
            return (
              <li key={f.key}>
                {f.label}: {t.yes} confirmed, {t.no} listed as no
                {t.reported ? `, ${t.reported} mentioned only by directory sites` : ''}, {t.unknown} not listed.
              </li>
            );
          })}
        </ul>
      ) : null}

      <div className="mt-4">
        <RunMap runs={visibleRuns} label="Map of the open Westchester dog runs that match your filters" />
      </div>

      {visible.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-dashed border-[var(--wc-line)] p-5 text-[var(--wc-body)]">
          No run confirms all of those features. Try turning one filter off.
        </p>
      ) : (
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((i) => (
            <li key={i.run.id}>{i.card}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
