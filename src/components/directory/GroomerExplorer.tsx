'use client';

import { useMemo, useState } from 'react';
import DirectoryMap from '@/components/directory/DirectoryMap';
import DirectoryNearMe from '@/components/directory/DirectoryNearMe';
import GroomerListingCard from '@/components/directory/GroomerListingCard';
import type { DirectoryMapPlace, SearchCenter } from '@/lib/directoryTypes';
import type { GroomerExplorerPlace, GroomerType } from '@/lib/dogGroomers';
import { resolveGroomerSearchQuery } from '@/lib/dogGroomers';
import { cn } from '@/lib/cn';

type FilterKey = 'all' | GroomerType;

const FILTERS: Array<{ key: FilterKey; label: string }> = [
  { key: 'all', label: 'All' },
  { key: 'groomer', label: 'Groomers' },
  { key: 'self_serve_wash', label: 'Self serve wash' },
  { key: 'mobile_groomer', label: 'Mobile groomers' },
];

function matchesFilter(place: GroomerExplorerPlace, filter: FilterKey): boolean {
  if (filter === 'all') return true;
  return (place.types ?? []).includes(filter);
}

export type GroomerMapPlace = GroomerExplorerPlace;

export default function GroomerExplorer({
  places,
  centers,
  mapLabel,
  nearMeTitle = 'Find a dog groomer near me',
  nearMeDescription = 'Use your location, or type a town or ZIP. Call or book ahead.',
}: {
  places: GroomerExplorerPlace[];
  centers: SearchCenter[];
  mapLabel: string;
  nearMeTitle?: string;
  nearMeDescription?: string;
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
    const map = new Map<string, GroomerMapPlace[]>();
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
      <div>
        <h2 className="font-display text-2xl font-bold text-pine-950">Filter by type</h2>
        <p className="mt-2 text-sm text-ink-700">Show groomers, self serve washes, or mobile vans.</p>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Listing type filters">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              data-groomer-filter={f.key}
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

      <DirectoryNearMe
        places={mapPlaces}
        centers={centers}
        resolveQuery={resolveGroomerSearchQuery}
        hoursLabelFor={hoursLabelFor}
        title={nearMeTitle}
        description={nearMeDescription}
        doneLocationLabel="Closest shops from your location"
        doneSearchLabel={(name) => `Closest shops to ${name}`}
        emptyResultsLabel="No shops with a map pin to show for this search."
        deniedHint="Type a town or ZIP above to sort shops without sharing your location."
        renderResult={(place, milesLabel) => {
          const groomer = place as GroomerExplorerPlace;
          return (
            <GroomerListingCard
              place={groomer}
              hoursLabel={groomer.statusText}
              milesLabel={milesLabel}
              hasDetailPage={groomer.hasDetailPage}
              officialUrl={groomer.officialUrl}
              callForAddress={!groomer.address && groomer.statusText !== 'Mobile groomer'}
            />
          );
        }}
      />

      <div>
        <h2 className="font-display text-2xl font-bold text-pine-950">Map</h2>
        <p className="mt-2 text-sm text-ink-700">
          Tap a pin for the shop. Mobile groomers and studios that do not publish a street address are listed below the map, not as pins.
        </p>
        <div className="mt-4">
          <DirectoryMap places={mapPlaces} label={mapLabel} activeId={activeId} />
        </div>
      </div>

      <div>
        <h2 className="font-display text-2xl font-bold text-pine-950">By town</h2>
        <p className="mt-2 text-sm text-ink-700">
          {filtered.length} listing{filtered.length === 1 ? '' : 's'}
          {filter === 'all' ? '' : ` in this filter`}.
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
                      callForAddress={!place.address && place.statusText !== 'Mobile groomer'}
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
