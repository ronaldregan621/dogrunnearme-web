'use client';

import { useMemo, useState } from 'react';
import DirectoryMap from '@/components/directory/DirectoryMap';
import DirectoryNearMe from '@/components/directory/DirectoryNearMe';
import GroomerListingCard from '@/components/directory/GroomerListingCard';
import type { DirectoryMapPlace, SearchCenter } from '@/lib/directoryTypes';
import type { RestaurantExplorerPlace, RestaurantType } from '@/lib/dogFriendlyRestaurants';
import { resolveRestaurantSearchQuery } from '@/lib/dogFriendlyRestaurants';
import { cn } from '@/lib/cn';

type FilterKey = 'all' | RestaurantType;

const FILTERS: Array<{ key: FilterKey; label: string }> = [
  { key: 'all', label: 'All' },
  { key: 'restaurant', label: 'Restaurants' },
  { key: 'cafe', label: 'Cafes' },
  { key: 'brewery_bar', label: 'Breweries and bars' },
  { key: 'brunch', label: 'Brunch' },
];

function matchesFilter(place: RestaurantExplorerPlace, filter: FilterKey): boolean {
  if (filter === 'all') return true;
  return (place.types ?? []).includes(filter);
}

function groupByTown(places: RestaurantExplorerPlace[]): Array<[string, RestaurantExplorerPlace[]]> {
  const map = new Map<string, RestaurantExplorerPlace[]>();
  for (const place of places) {
    const arr = map.get(place.town) ?? [];
    arr.push(place);
    map.set(place.town, arr);
  }
  return [...map.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([town, townPlaces]) => [town, [...townPlaces].sort((a, b) => a.name.localeCompare(b.name))]);
}

export default function RestaurantExplorer({
  places,
  centers,
  mapLabel,
  nearMeTitle = 'Find dog friendly restaurants near me',
  nearMeDescription = 'Use your location, or type a town or ZIP. Call ahead to confirm patio rules.',
}: {
  places: RestaurantExplorerPlace[];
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

  const confirmedByTown = useMemo(() => groupByTown(filtered.filter((p) => p.proofLevel === 'strong')), [filtered]);
  const reportedByTown = useMemo(() => groupByTown(filtered.filter((p) => p.proofLevel === 'reported')), [filtered]);

  return (
    <div className="space-y-10">
      <div>
        <h2 className="font-display text-2xl font-bold text-pine-950">Filter by type</h2>
        <p className="mt-2 text-sm text-ink-700">Show restaurants, cafes, breweries and bars, or brunch spots.</p>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Listing type filters">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              data-restaurant-filter={f.key}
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
        resolveQuery={resolveRestaurantSearchQuery}
        hoursLabelFor={hoursLabelFor}
        title={nearMeTitle}
        description={nearMeDescription}
        doneLocationLabel="Closest spots from your location"
        doneSearchLabel={(name) => `Closest spots to ${name}`}
        emptyResultsLabel="No places with a map pin to show for this search."
        deniedHint="Type a town or ZIP above to sort places without sharing your location."
        renderResult={(place, milesLabel) => {
          const restaurant = place as RestaurantExplorerPlace;
          return (
            <GroomerListingCard
              place={restaurant}
              hoursLabel={restaurant.statusText}
              milesLabel={milesLabel}
              hasDetailPage={restaurant.hasDetailPage}
              officialUrl={restaurant.officialUrl}
              callForAddress={!restaurant.address}
              websiteLabel="Website"
            />
          );
        }}
      />

      <div>
        <h2 className="font-display text-2xl font-bold text-pine-950">Map</h2>
        <p className="mt-2 text-sm text-ink-700">Tap a pin for the place. Call ahead, especially in winter when patios may be closed.</p>
        <div className="mt-4">
          <DirectoryMap places={mapPlaces} label={mapLabel} activeId={activeId} />
        </div>
      </div>

      <div>
        <h2 className="font-display text-2xl font-bold text-pine-950">Confirmed listings</h2>
        <p className="mt-2 text-sm text-ink-700">
          {filtered.filter((p) => p.proofLevel === 'strong').length} confirmed listing
          {filtered.filter((p) => p.proofLevel === 'strong').length === 1 ? '' : 's'}
          {filter === 'all' ? '' : ' in this filter'}. These come first.
        </p>
        <TownGroups
          groups={confirmedByTown}
          idPrefix="confirmed"
          onActive={setActiveId}
          emptyLabel="No confirmed listings match this filter."
        />
      </div>

      <div>
        <h2 className="font-display text-2xl font-bold text-pine-950">Reported listings</h2>
        <p className="mt-2 text-sm text-ink-700">
          {filtered.filter((p) => p.proofLevel === 'reported').length} reported listing
          {filtered.filter((p) => p.proofLevel === 'reported').length === 1 ? '' : 's'}
          {filter === 'all' ? '' : ' in this filter'}. Each card carries the call to confirm label.
        </p>
        <TownGroups
          groups={reportedByTown}
          idPrefix="reported"
          onActive={setActiveId}
          emptyLabel="No reported listings match this filter."
        />
      </div>
    </div>
  );
}

function TownGroups({
  groups,
  idPrefix,
  onActive,
  emptyLabel,
}: {
  groups: Array<[string, RestaurantExplorerPlace[]]>;
  idPrefix: string;
  onActive: (id: string | null) => void;
  emptyLabel: string;
}) {
  if (groups.length === 0) {
    return (
      <p className="mt-6 rounded-md bg-cream px-4 py-3 text-sm text-ink-700 ring-1 ring-inset ring-line">{emptyLabel}</p>
    );
  }
  return (
    <div className="mt-6 space-y-10">
      {groups.map(([town, townPlaces]) => (
        <section key={`${idPrefix}-${town}`} aria-labelledby={`${idPrefix}-town-${town.replace(/\s+/g, '-').toLowerCase()}`}>
          <h3
            id={`${idPrefix}-town-${town.replace(/\s+/g, '-').toLowerCase()}`}
            className="font-display text-xl font-bold text-pine-950"
          >
            {town}
          </h3>
          <ul className="mt-4 grid gap-4 md:grid-cols-2">
            {townPlaces.map((place) => (
              <li
                key={place.id}
                onMouseEnter={() => onActive(place.id)}
                onMouseLeave={() => onActive(null)}
                onFocus={() => onActive(place.id)}
                onBlur={() => onActive(null)}
              >
                <GroomerListingCard
                  place={place}
                  hoursLabel={place.statusText}
                  hasDetailPage={place.hasDetailPage}
                  officialUrl={place.officialUrl}
                  callForAddress={!place.address}
                  websiteLabel="Website"
                />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
