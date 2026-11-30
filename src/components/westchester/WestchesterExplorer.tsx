'use client';

import { m } from 'motion/react';
import { ArrowRight, Info, List, Map as MapIcon } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { FILTERS, passesFilters, type FilterKey } from '@/lib/filters';
import type { MapRun } from '@/lib/westchester';
import { cn } from '@/lib/cn';
import { buttonClass } from '@/components/ui/Button';
import FilterChips from './FilterChips';
import RunMap from './RunMap';

export interface ExplorerItem {
  run: MapRun;
  card: ReactNode;
}

type Tally = Record<FilterKey, { yes: number; reported: number; unknown: number; no: number }>;

/**
 * Filter chips, map and list for open runs (DESIGN.md 8.4).
 * - split: desktop list on the left and a sticky map on the right; mobile map on top, list below, and a
 *   floating List / Map pill.
 * - preview: chips and a 480px map only, with a link to the full map (homepage).
 */
export default function WestchesterExplorer({
  items,
  mode = 'split',
  mapLabel = 'Map of the open Westchester dog runs that match your filters',
  noun = 'open dog runs',
  insert,
  insertAfter = 3,
  stickyChips = false,
}: {
  items: ExplorerItem[];
  mode?: 'split' | 'preview';
  mapLabel?: string;
  noun?: string;
  insert?: ReactNode;
  insertAfter?: number;
  stickyChips?: boolean;
}) {
  const [active, setActive] = useState<FilterKey[]>([]);
  const [hovered, setHovered] = useState<string | null>(null);

  const visible = useMemo(() => items.filter((i) => passesFilters(i.run.features, active)), [items, active]);
  const visibleRuns = useMemo(() => visible.map((i) => i.run), [visible]);

  const tally = useMemo(() => {
    const out = {} as Tally;
    for (const f of FILTERS) out[f.key] = { yes: 0, reported: 0, unknown: 0, no: 0 };
    for (const i of items) for (const f of FILTERS) out[f.key][i.run.features[f.key]] += 1;
    return out;
  }, [items]);
  const counts = useMemo(() => {
    const c = {} as Record<FilterKey, number>;
    for (const f of FILTERS) c[f.key] = tally[f.key].yes;
    return c;
  }, [tally]);

  function toggle(key: FilterKey) {
    setActive((cur) => (cur.includes(key) ? cur.filter((k) => k !== key) : [...cur, key]));
  }

  const hidden = items.length - visible.length;

  const status = (
    <div className="mt-3 space-y-1">
      <p className="text-sm font-medium text-ink-700" aria-live="polite" data-explorer-count={visible.length}>
        Showing <span className="tabular font-bold text-ink-900">{visible.length}</span> of {items.length} {noun}.
        {active.length > 0 && hidden > 0 ? ` ${hidden} hidden because the feature is not confirmed for them.` : ''}
      </p>
      {active.length > 0 ? (
        <ul className="space-y-0.5 text-xs text-ink-500">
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
    </div>
  );

  const note = (
    <p className="mt-2 flex items-start gap-1.5 text-xs text-ink-500">
      <Info className="mt-px h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
      <span>
        A filter only shows runs where our sources confirm that feature. When a feature is not listed, or only a directory
        site mentions it, we count it as unknown, not as a no, so a hidden run may still have it.
      </span>
    </p>
  );

  const chips = (
    <div
      className={cn(
        stickyChips &&
          'sticky top-[var(--header-h)] z-30 -mx-5 border-b border-line/70 bg-white/90 px-5 py-2 backdrop-blur-md md:-mx-8 md:px-8',
      )}
    >
      <FilterChips active={active} counts={counts} onToggle={toggle} onClear={() => setActive([])} />
    </div>
  );

  if (mode === 'preview') {
    return (
      <div>
        {chips}
        {status}
        <RunMap runs={visibleRuns} label={mapLabel} className="mt-5 h-[420px] md:h-[480px]" />
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          {note}
          <Link href="/westchester" className={buttonClass('primary', 'md', 'shrink-0')}>
            Open full map
            <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  return <Split {...{ chips, status, note, visible, visibleRuns, hovered, setHovered, mapLabel, insert, insertAfter, stickyChips }} />;
}

function Split({
  chips,
  status,
  note,
  visible,
  visibleRuns,
  hovered,
  setHovered,
  mapLabel,
  insert,
  insertAfter,
  stickyChips,
}: {
  chips: ReactNode;
  status: ReactNode;
  note: ReactNode;
  visible: ExplorerItem[];
  visibleRuns: MapRun[];
  hovered: string | null;
  setHovered: (id: string | null) => void;
  mapLabel: string;
  insert?: ReactNode;
  insertAfter: number;
  stickyChips: boolean;
}) {
  // Rows in the server HTML and the first client render are visible as is. Only rows that appear later
  // (after a filter change) fade in.
  const firstRender = useRef(true);
  useEffect(() => {
    firstRender.current = false;
  }, []);
  const mapRef = useRef<HTMLDivElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [mapInView, setMapInView] = useState(true);
  const [inSection, setInSection] = useState(false);

  // Mobile List / Map pill: shows "List" while the map is on screen, "Map" once you scroll into the list.
  // It only shows while the explorer itself is on screen.
  useEffect(() => {
    const node = mapRef.current;
    const wrap = wrapRef.current;
    if (!node || !wrap || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setMapInView(e.isIntersecting && e.intersectionRatio > 0.35), {
      threshold: [0, 0.35, 0.6],
    });
    const io2 = new IntersectionObserver(([e]) => setInSection(e.isIntersecting), { threshold: 0 });
    io.observe(node);
    io2.observe(wrap);
    return () => {
      io.disconnect();
      io2.disconnect();
    };
  }, []);

  function jump() {
    const target = mapInView ? listRef.current : mapRef.current;
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const stickyTop = stickyChips ? 'lg:top-[calc(var(--header-h)+76px)] lg:h-[calc(100vh-var(--header-h)-100px)]' : 'lg:top-[calc(var(--header-h)+16px)] lg:h-[calc(100vh-var(--header-h)-40px)]';

  const rows: ReactNode[] = [];
  visible.forEach((i, idx) => {
    rows.push(
      <m.li
        key={i.run.id}
        initial={firstRender.current ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: Math.min(idx, 8) * 0.04 }}
        onMouseEnter={() => setHovered(i.run.id)}
        onMouseLeave={() => setHovered(null)}
        onFocusCapture={() => setHovered(i.run.id)}
        onBlurCapture={() => setHovered(null)}
      >
        {i.card}
      </m.li>,
    );
    if (insert && idx === Math.min(insertAfter, visible.length) - 1) {
      rows.push(
        <li key="sponsor-insert" className="sm:col-span-2 lg:col-span-1 xl:col-span-2">
          {insert}
        </li>,
      );
    }
  });

  return (
    <div ref={wrapRef}>
      {chips}
      {status}
      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start">
        <div ref={mapRef} className={cn('scroll-mt-[calc(var(--header-h)+72px)] lg:sticky lg:order-last', stickyTop)}>
          <RunMap
            runs={visibleRuns}
            label={mapLabel}
            activeId={hovered}
            onPinHover={setHovered}
            className="h-[55vh] min-h-[320px] lg:h-full"
          />
          <div className="mt-3 hidden lg:block">{note}</div>
        </div>

        <div ref={listRef} className="scroll-mt-[calc(var(--header-h)+72px)]">
          <div className="lg:hidden">{note}</div>
          {visible.length === 0 ? (
            <div className="mt-4 rounded-lg border border-dashed border-line bg-cream p-6 text-ink-700">
              No run confirms all of those features. Try turning one filter off.
            </div>
          ) : (
            <ul className="mt-4 grid gap-6 sm:grid-cols-2 lg:mt-0 lg:grid-cols-1 xl:grid-cols-2">{rows}</ul>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={jump}
        tabIndex={inSection ? 0 : -1}
        aria-hidden={inSection ? undefined : true}
        className={cn(
          'fixed bottom-5 left-1/2 z-40 inline-flex min-h-12 -translate-x-1/2 items-center gap-2 rounded-full bg-pine-900 px-5 font-semibold text-white shadow-4 transition-[opacity,transform] duration-200 active:scale-95 lg:hidden',
          inSection ? 'opacity-100' : 'pointer-events-none translate-y-4 opacity-0',
        )}
      >
        {mapInView ? (
          <>
            <List className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
            List
          </>
        ) : (
          <>
            <MapIcon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
            Map
          </>
        )}
        <span className="sr-only">{mapInView ? ': jump to the list of runs' : ': jump to the map'}</span>
      </button>
    </div>
  );
}
