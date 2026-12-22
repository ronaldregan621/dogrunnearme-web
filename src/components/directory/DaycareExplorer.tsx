'use client';

import { useMemo, useState } from 'react';
import DirectoryMap from '@/components/directory/DirectoryMap';
import DirectoryNearMe from '@/components/directory/DirectoryNearMe';
import GroomerListingCard from '@/components/directory/GroomerListingCard';
import type { DirectoryMapPlace, SearchCenter } from '@/lib/directoryTypes';
import type { DaycareExplorerPlace, DaycareType } from '@/lib/dogDaycare';
import { resolveDaycareSearchQuery } from '@/lib/dogDaycare';
import { cn } from '@/lib/cn';

type FilterKey = 'all' | DaycareType;

const FILTERS: Array<{ key: FilterKey; label: string }> = [
  { key: 'all', label: 'All' },
  { key: 'daycare', label: 'Daycare' },
  { key: 'boarding', label: 'Boarding' },
  { key: 'training', label: 'Training' },
];

function matchesFilter(place: DaycareExplorerPlace, filter: FilterKey): boolean {
  if (filter === 'all') return true;
  return (place.types ?? []).includes(filter);
}

export default function DaycareExplorer({
  places,
  centers,
  mapLabel,
  nearMeTitle = 'Find dog daycare near me',
  nearMeDescription = 'Use your location, or type a town or ZIP. Call ahead to confirm hours and booking.',
  showFilters = true,
}: {
  places: DaycareExplorerPlace[];
  centers: SearchCenter[];
  mapLabel: string;
  nearMeTitle?: string;
  nearMeDescription?: string;
  showFilters?: boolean;
}) {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [activeId, setActiveId] = useState<string | null>(null);

  const filtered = useMemo(() => places.filter((p) => matchesFilter(p, filter)), [places, filter]);
  const mapPlaces = useMemo(
    () => filtered.filter((p) => typeof p.lat === 'number' && typeof p.lng === 'number'),
    [filtered],
  );

  const hoursLabelFor = useMemo(() => (place: DirectoryMapPlace) => place.statusText, []);

  const byTown = useMemo(() => {
    const map = new Map<string, DaycareExplorerPlace[]>();
    for (const place of filtered) {
      const key = place.town;
      const arr = map.get(key) ?? [];
      arr.push(place);
      map.set(key, arr);
    }
    return [...map.entries()].sort(([a], [b]) => a.localeCompare(b));
  }, [filtered]);

  return (
    <div className="space-y-10">
      {showFilters ? (
        <div>
          <h2 className="font-display text-2xl font-bold text-pine-950">Filter by type</h2>
          <p className="mt-2 text-sm text-ink-700">Show daycare, boarding, or training listings.</p>
          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Listing type filters">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                data-daycare-filter={f.key}
                aria-pressed={filter === f.key}
                onClick={() => setFilter(f.key)}
                className={cn(
                  'min-h-11 rounded-md px-4 text-sm font-semibold ring-1 ring-inset transition-colors',
                  filter === f.key
                    ? 'bg-pine-800 text-white ring-pine-800'
                    : 'bg-white text-pine-900 ring-line hover:bg-cream',
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <DirectoryNearMe
        places={mapPlaces}
        centers={centers}
        resolveQuery={resolveDaycareSearchQuery}
        hoursLabelFor={hoursLabelFor}
        title={nearMeTitle}
        description={nearMeDescription}
        doneLocationLabel="Closest places from your location"
        doneSearchLabel={(name) => `Closest places to ${name}`}
        emptyResultsLabel="No places with a map pin to show for this search."
        deniedHint="Type a town or ZIP above to sort places without sharing your location."
        renderResult={(place, milesLabel) => {
          const listing = place as DaycareExplorerPlace;
          return (
            <GroomerListingCard
              place={listing}
              hoursLabel={listing.statusText}
              milesLabel={milesLabel}
              hasDetailPage={listing.hasDetailPage}
              officialUrl={listing.officialUrl}
              websiteLabel="Website"
              callForAddress={!listing.address && !listing.statusText.toLowerCase().includes('mobile')}
            />
          );
        }}
      />

      <div>
        <h2 className="font-display text-2xl font-bold text-pine-950">Map</h2>
        <p className="mt-2 text-sm text-ink-700">
          Tap a pin for the place. Trainers who travel and studios that do not publish a street address are listed below
          the map, not as pins.
        </p>
        <div className="mt-4">
          <DirectoryMap places={mapPlaces} label={mapLabel} activeId={activeId} />
        </div>
      </div>

      <div>
        <h2 className="font-display text-2xl font-bold text-pine-950">By town</h2>
        <p className="mt-2 text-sm text-ink-700">
          {filtered.length} listing{filtered.length === 1 ? '' : 's'}
          {showFilters && filter !== 'all' ? ' in this filter' : ''}.
        </p>
        <div className="mt-6 space-y-10">
          {byTown.map(([town, townPlaces]) => (
            <section key={town} aria-labelledby={`town-${town.replace(/\s+/g, '-').toLowerCase()}`}>
              <h3
                id={`town-${town.replace(/\s+/g, '-').toLowerCase()}`}
                className="font-display text-xl font-bold text-pine-950"
              >
                {town}
              </h3>
              <ul className="mt-4 grid gap-4 md:grid-cols-2">
                {townPlaces.map((place) => (
                  <li
                    key={place.id}
                    onMouseEnter={() => setActiveId(place.id)}
                    onMouseLeave={() => setActiveId(null)}
                    onFocus={() => setActiveId(place.id)}
                    onBlur={() => setActiveId(null)}
                  >
                    <GroomerListingCard
                      place={place}
                      hoursLabel={place.statusText}
                      hasDetailPage={place.hasDetailPage}
                      officialUrl={place.officialUrl}
                      websiteLabel="Website"
                      callForAddress={!place.address && !place.statusText.toLowerCase().includes('mobile')}
                    />
                  </li>
                ))}
              </ul>
            </section>
          ))}
          {byTown.length === 0 ? (
            <p className="rounded-md bg-cream px-4 py-3 text-sm text-ink-700 ring-1 ring-inset ring-line">
              No listings match this filter.
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
