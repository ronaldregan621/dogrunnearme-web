'use client';

import { useMemo, useState } from 'react';
import DirectoryMap from '@/components/directory/DirectoryMap';
import DirectoryNearMe from '@/components/directory/DirectoryNearMe';
import GroomerListingCard from '@/components/directory/GroomerListingCard';
import type { DirectoryMapPlace, SearchCenter } from '@/lib/directoryTypes';
import type { LowCostVetExplorerPlace, LowCostVetService } from '@/lib/lowCostVets';
import { resolveLowCostVetSearchQuery, SERVICE_FILTER_LABELS } from '@/lib/lowCostVets';
import { cn } from '@/lib/cn';

type FilterKey = 'all' | LowCostVetService;

const FILTERS: Array<{ key: FilterKey; label: string }> = [
  { key: 'all', label: 'All' },
  { key: 'low_cost_spay_neuter', label: SERVICE_FILTER_LABELS.low_cost_spay_neuter },
  { key: 'vaccine_clinic', label: SERVICE_FILTER_LABELS.vaccine_clinic },
  { key: 'rabies_clinic', label: SERVICE_FILTER_LABELS.rabies_clinic },
  { key: 'wellness_care', label: SERVICE_FILTER_LABELS.wellness_care },
  { key: 'help_paying_vet_bills', label: SERVICE_FILTER_LABELS.help_paying_vet_bills },
];

function matchesFilter(place: LowCostVetExplorerPlace, filter: FilterKey): boolean {
  if (filter === 'all') return true;
  return (place.services ?? []).includes(filter);
}

export default function LowCostVetExplorer({
  places,
  centers,
  mapLabel,
  nearMeTitle = 'Find low cost vet care near me',
  nearMeDescription = 'Use your location, or type a town or ZIP. Confirm fees on the official page before you go.',
}: {
  places: LowCostVetExplorerPlace[];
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
    const map = new Map<string, LowCostVetExplorerPlace[]>();
    for (const place of filtered) {
      const key = place.town;
      const arr = map.get(key) ?? [];
      arr.push(place);
      map.set(key, arr);
    }
    return [...map.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(
        ([town, townPlaces]) =>
          [
            town,
            [...townPlaces].sort((a, b) => {
              if (Boolean(a.outsideMarketLabel) !== Boolean(b.outsideMarketLabel)) {
                return a.outsideMarketLabel ? 1 : -1;
              }
              return a.name.localeCompare(b.name);
            }),
          ] as [string, LowCostVetExplorerPlace[]],
      );
  }, [filtered]);

  return (
    <div className="space-y-10">
      <div>
        <h2 className="font-display text-2xl font-bold text-pine-950">Filter by service</h2>
        <p className="mt-2 text-sm text-ink-700">
          Show low cost spay and neuter, vaccine clinics, rabies clinics, wellness care, or help paying vet bills.
        </p>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Service filters">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              data-low-cost-vet-filter={f.key}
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
        resolveQuery={resolveLowCostVetSearchQuery}
        hoursLabelFor={hoursLabelFor}
        title={nearMeTitle}
        description={nearMeDescription}
        doneLocationLabel="Closest listings from your location"
        doneSearchLabel={(name) => `Closest listings to ${name}`}
        emptyResultsLabel="No places with a map pin to show for this search."
        deniedHint="Type a town or ZIP above to sort places without sharing your location."
        renderResult={(place, milesLabel) => {
          const listing = place as LowCostVetExplorerPlace;
          return (
            <GroomerListingCard
              place={listing}
              hoursLabel={listing.statusText}
              milesLabel={milesLabel}
              hasDetailPage={listing.hasDetailPage}
              officialUrl={listing.officialUrl}
              callForAddress={!listing.address && !listing.officeMailingOnly}
              websiteLabel="Official page"
            />
          );
        }}
      />

      <div>
        <h2 className="font-display text-2xl font-bold text-pine-950">Map</h2>
        <p className="mt-2 text-sm text-ink-700">
          Tap a pin for a clinic. Programs without a visit location are listed below without a pin.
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
                      callForAddress={!place.address && !place.officeMailingOnly}
                      websiteLabel="Official page"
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
