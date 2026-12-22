'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { LocateFixed, LoaderCircle, List, Map as MapIcon } from 'lucide-react';
import Icon from '@/components/ui/Icon';
import { ICONS } from '@/components/ui/icons';
import FilterChips from '@/components/westchester/FilterChips';
import RunMap from '@/components/westchester/RunMap';
import { buttonClass } from '@/components/ui/Button';
import { cn } from '@/lib/cn';
import { FILTERS, passesFilters, type FilterKey } from '@/lib/filters';
import {
  formatMiles,
  geoFailureFromCode,
  haversineMiles,
  type GeoFailure,
} from '@/lib/geo';
import type { DirectoryArea, DirectoryPark } from '@/lib/directoryParks';
import { toDirectoryMapRun } from '@/lib/directoryParks';
import type { MapRun } from '@/lib/westchester';

const AREA_OPTIONS: { key: DirectoryArea | 'all'; label: string }[] = [
  { key: 'all', label: 'All areas' },
  { key: 'westchester', label: 'Westchester' },
  { key: 'fairfield', label: 'Fairfield' },
  { key: 'nyc', label: 'NYC' },
];

type NearState =
  | { kind: 'idle' }
  | { kind: 'locating' }
  | { kind: 'failed'; failure: GeoFailure }
  | { kind: 'done'; lat: number; lng: number };

function factChip(label: string, show: boolean) {
  if (!show) return null;
  return (
    <span className="rounded-md bg-pine-50 px-2 py-0.5 text-xs font-medium text-pine-800">{label}</span>
  );
}

function DirectoryCard({
  park,
  miles,
  active,
  onHover,
}: {
  park: DirectoryPark;
  miles?: number;
  active: boolean;
  onHover: (id: string | null) => void;
}) {
  return (
    <article
      id={park.id}
      className={cn(
        'rounded-xl border bg-white p-4 shadow-1 transition-[border-color,box-shadow] duration-150',
        active ? 'border-pine-400 shadow-2' : 'border-line hover:border-pine-200',
      )}
      onMouseEnter={() => onHover(park.id)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(park.id)}
      onBlur={() => onHover(null)}
    >
      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide text-ink-500">
        <span>{park.areaLabel}</span>
        <span aria-hidden="true">·</span>
        <span className="text-pine-700">{park.statusLabel}</span>
        {typeof miles === 'number' && Number.isFinite(miles) ? (
          <>
            <span aria-hidden="true">·</span>
            <span>{formatMiles(miles)}</span>
          </>
        ) : null}
      </div>
      <h3 className="mt-2 text-lg font-semibold text-ink-900">
        <Link href={park.path} className="hover:text-pine-800 hover:underline">
          {park.name}
        </Link>
      </h3>
      <p className="mt-1 text-sm text-ink-600">
        {park.town}
        {park.address ? ` · ${park.address}` : ''}
      </p>
      <p className="mt-1 text-sm text-ink-500">{park.typeLabel}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {factChip(park.hours ? `Hours: ${park.hours}` : '', Boolean(park.hours))}
        {factChip(
          park.permitCost ? (park.permitCost.length > 80 ? 'Permit or pass rules apply' : park.permitCost) : '',
          Boolean(park.permitCost),
        )}
        {factChip('Small dog area', park.features.small === 'yes')}
        {factChip('Water', park.features.water === 'yes')}
        {factChip('Fenced', park.features.fenced === 'yes')}
        {factChip('Unfenced', park.features.fenced === 'no')}
        {factChip('Free entry', park.features.free === 'yes')}
      </div>
      <Link href={park.path} className="mt-3 inline-flex text-sm font-semibold text-pine-700 underline underline-offset-4">
        Details
      </Link>
    </article>
  );
}

export default function ParksDirectory({
  parks,
  uncertainParks = [],
}: {
  parks: DirectoryPark[];
  uncertainParks?: DirectoryPark[];
}) {
  const [area, setArea] = useState<DirectoryArea | 'all'>('all');
  const [activeFilters, setActiveFilters] = useState<FilterKey[]>([]);
  const [townJump, setTownJump] = useState('');
  const [near, setNear] = useState<NearState>({ kind: 'idle' });
  const [hovered, setHovered] = useState<string | null>(null);
  const [mobileView, setMobileView] = useState<'list' | 'map'>('list');

  const locate = useCallback(() => {
    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
      setNear({ kind: 'failed', failure: 'unsupported' });
      return;
    }
    setNear({ kind: 'locating' });
    navigator.geolocation.getCurrentPosition(
      (pos) => setNear({ kind: 'done', lat: pos.coords.latitude, lng: pos.coords.longitude }),
      (err) => setNear({ kind: 'failed', failure: geoFailureFromCode(err.code) }),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
    );
  }, []);

  useEffect(() => {
    const check = () => {
      if (window.location.hash === '#near-me') locate();
    };
    check();
    window.addEventListener('hashchange', check);
    return () => window.removeEventListener('hashchange', check);
  }, [locate]);

  const filtered = useMemo(() => {
    let list = parks.filter((p) => (area === 'all' ? true : p.area === area));
    if (activeFilters.length > 0) {
      list = list.filter((p) => passesFilters(p.features, activeFilters));
    }
    if (townJump) {
      list = list.filter((p) => p.town === townJump);
    }
    if (near.kind === 'done') {
      list = [...list].sort((a, b) => {
        const da = a.lat != null && a.lng != null ? haversineMiles(near.lat, near.lng, a.lat, a.lng) : Infinity;
        const db = b.lat != null && b.lng != null ? haversineMiles(near.lat, near.lng, b.lat, b.lng) : Infinity;
        return da - db;
      });
    }
    return list;
  }, [parks, area, activeFilters, townJump, near]);

  const milesFor = useCallback(
    (p: DirectoryPark): number | undefined => {
      if (near.kind !== 'done' || p.lat == null || p.lng == null) return undefined;
      return haversineMiles(near.lat, near.lng, p.lat, p.lng);
    },
    [near],
  );

  const mapRuns: MapRun[] = useMemo(
    () => filtered.map(toDirectoryMapRun).filter((r): r is MapRun => Boolean(r)),
    [filtered],
  );

  const towns = useMemo(() => {
    const src = area === 'all' ? parks : parks.filter((p) => p.area === area);
    return Array.from(new Set(src.map((p) => p.town))).sort((a, b) => a.localeCompare(b));
  }, [parks, area]);

  const filterCounts = useMemo(() => {
    const base = area === 'all' ? parks : parks.filter((p) => p.area === area);
    const c = {} as Record<FilterKey, number>;
    for (const f of FILTERS) c[f.key] = base.filter((p) => p.features[f.key] === 'yes').length;
    return c;
  }, [parks, area]);

  function toggleFilter(key: FilterKey) {
    setActiveFilters((cur) => (cur.includes(key) ? cur.filter((k) => k !== key) : [...cur, key]));
  }

  const busy = near.kind === 'locating';

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-line bg-white p-4 shadow-1 md:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-ink-900">Find a park</h2>
            <p className="mt-1 text-sm text-ink-600">
              Location is optional. The full list works without it.
            </p>
          </div>
          <button
            type="button"
            id="near-me"
            onClick={locate}
            disabled={busy}
            className={buttonClass('primary', 'md', 'inline-flex')}
          >
            {busy ? <Icon icon={LoaderCircle} size={20} className="animate-spin" /> : <Icon icon={LocateFixed} size={20} />}
            {busy ? 'Finding you' : 'Near me'}
          </button>
        </div>
        {near.kind === 'failed' ? (
          <p className="mt-3 text-sm text-ink-600" role="status">
            {near.failure === 'denied'
              ? 'Location access is turned off for this site, so we cannot sort by distance automatically.'
              : near.failure === 'timeout'
                ? 'Finding your location took too long. Try again when you are ready.'
                : near.failure === 'unsupported'
                  ? 'This browser does not share location.'
                  : 'We could not get your location right now.'}{' '}
            You can still browse by area or town below.
          </p>
        ) : null}
        {near.kind === 'done' ? (
          <p className="mt-3 text-sm text-pine-800" role="status">
            Sorted by straight line distance from your location.
          </p>
        ) : null}

        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Area filters">
          {AREA_OPTIONS.map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => {
                setArea(opt.key);
                setTownJump('');
              }}
              className={cn(
                'min-h-10 rounded-full border px-4 text-sm font-semibold transition-colors',
                area === opt.key
                  ? 'border-pine-600 bg-pine-700 text-white'
                  : 'border-line bg-cream text-ink-800 hover:border-pine-300',
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="mt-4">
          <FilterChips active={activeFilters} counts={filterCounts} onToggle={toggleFilter} />
        </div>

        <div className="mt-4">
          <label htmlFor="town-jump" className="text-sm font-semibold text-ink-800">
            Jump to a town or borough
          </label>
          <div className="mt-2 flex flex-wrap gap-2">
            <select
              id="town-jump"
              value={townJump}
              onChange={(e) => setTownJump(e.target.value)}
              className="min-h-11 rounded-md border border-line bg-white px-3 text-sm text-ink-900"
            >
              <option value="">All towns</option>
              {towns.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            {townJump ? (
              <button type="button" className="text-sm font-semibold text-pine-700 underline" onClick={() => setTownJump('')}>
                Clear town
              </button>
            ) : null}
          </div>
          <ul className="chip-rail -mx-1 mt-3 flex gap-2 overflow-x-auto px-1 pb-1 md:flex-wrap md:overflow-visible">
            {towns.slice(0, 24).map((t) => (
              <li key={t} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setTownJump(t)}
                  className={cn(
                    'inline-flex min-h-9 items-center rounded-full border px-3 text-xs font-semibold',
                    townJump === t ? 'border-pine-600 bg-pine-50 text-pine-900' : 'border-line bg-white text-ink-700',
                  )}
                >
                  {t}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="text-sm font-medium text-ink-700" aria-live="polite">
        Showing <span className="font-bold text-ink-900">{filtered.length}</span> of {parks.length} listings
        {area !== 'all' ? ` in ${AREA_OPTIONS.find((a) => a.key === area)?.label}` : ''}.
      </p>

      <div className="flex justify-center lg:hidden">
        <div className="inline-flex rounded-full border border-line bg-white p-1 shadow-1">
          <button
            type="button"
            className={cn('inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-sm font-semibold', mobileView === 'list' && 'bg-pine-700 text-white')}
            onClick={() => setMobileView('list')}
          >
            <Icon icon={List} size={16} /> List
          </button>
          <button
            type="button"
            className={cn('inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-sm font-semibold', mobileView === 'map' && 'bg-pine-700 text-white')}
            onClick={() => setMobileView('map')}
          >
            <Icon icon={MapIcon} size={16} /> Map
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className={cn(mobileView === 'map' && 'hidden lg:block')}>
          <ul className="space-y-3">
            {filtered.map((park) => (
              <li key={park.id}>
                <DirectoryCard park={park} miles={milesFor(park)} active={hovered === park.id} onHover={setHovered} />
              </li>
            ))}
          </ul>
          {filtered.length === 0 ? (
            <p className="rounded-xl border border-dashed border-line bg-cream p-8 text-center text-ink-600">
              No parks match these filters. Clear a filter or pick another area.
            </p>
          ) : null}
          {uncertainParks.length > 0 && area !== 'nyc' ? (
            <div className="mt-8 rounded-xl border border-amber-200 bg-amber-50/60 p-4">
              <p className="flex items-start gap-2 text-sm font-semibold text-ink-900">
                <Icon icon={ICONS.info} size={16} firstLine />
                Status not confirmed
              </p>
              <ul className="mt-2 space-y-2 text-sm text-ink-700">
                {uncertainParks
                  .filter((p) => area === 'all' || p.area === area)
                  .map((p) => (
                    <li key={p.id}>
                      <Link href={p.path} className="font-semibold text-pine-800 underline underline-offset-2">
                        {p.name}
                      </Link>
                      {' '}in {p.town}. Confirm on the official source before you go.
                    </li>
                  ))}
              </ul>
            </div>
          ) : null}
        </div>
        <div className={cn('lg:sticky lg:top-24 lg:self-start', mobileView === 'list' && 'hidden lg:block')}>
          <div className="h-[min(70vh,36rem)] w-full">
            <RunMap runs={mapRuns} label="Map of dog parks matching your filters" activeId={hovered} onPinHover={setHovered} className="h-full w-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
