'use client';

import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { LoaderCircle, LocateFixed, Search } from 'lucide-react';
import Icon from '@/components/ui/Icon';
import { formatMiles, geoFailureFromCode, haversineMiles, type GeoFailure } from '@/lib/geo';
import type { DirectoryMapPlace, SearchCenter } from '@/lib/directoryTypes';
import DirectoryPlaceCard from '@/components/directory/DirectoryPlaceCard';
import { buttonClass } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

type Ranked = { place: DirectoryMapPlace; miles: number };

type State =
  | { kind: 'idle' }
  | { kind: 'locating' }
  | { kind: 'failed'; failure: GeoFailure }
  | { kind: 'done'; label: string; results: Ranked[] };

function rankPlaces(places: DirectoryMapPlace[], lat: number, lng: number, limit: number): Ranked[] {
  return places
    .filter((place) => typeof place.lat === 'number' && typeof place.lng === 'number')
    .map((place) => ({ place, miles: haversineMiles(lat, lng, place.lat as number, place.lng as number) }))
    .sort((a, b) => a.miles - b.miles)
    .slice(0, limit);
}

/**
 * Near-me for directory listings. Works with browser geolocation, and also with town or ZIP
 * search so results still sort when location permission is denied.
 */
export default function DirectoryNearMe({
  places,
  centers,
  resolveQuery,
  hoursLabelFor,
  title = 'Find an emergency vet near me',
  description = 'Use your location, or type a town or ZIP. Call ahead if you can.',
  doneLocationLabel = 'Closest hospitals from your location',
  doneSearchLabel = (name: string) => `Closest hospitals to ${name}`,
  emptyResultsLabel = 'No hospitals to show.',
  deniedHint = 'Type a town or ZIP above to sort hospitals without sharing your location.',
  limit = 5,
  className,
  renderResult,
}: {
  places: DirectoryMapPlace[];
  centers: SearchCenter[];
  resolveQuery: (query: string) => SearchCenter | null;
  hoursLabelFor: (place: DirectoryMapPlace) => string;
  title?: string;
  description?: string;
  doneLocationLabel?: string;
  doneSearchLabel?: (name: string) => string;
  emptyResultsLabel?: string;
  deniedHint?: string;
  limit?: number;
  className?: string;
  renderResult?: (place: DirectoryMapPlace, milesLabel: string) => ReactNode;
}) {
  const [state, setState] = useState<State>({ kind: 'idle' });
  const [query, setQuery] = useState('');
  const [searchError, setSearchError] = useState<string | null>(null);

  const suggestions = useMemo(
    () => centers.map((c) => c.name).sort((a, b) => a.localeCompare(b)),
    [centers],
  );

  const locate = useCallback(() => {
    setSearchError(null);
    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
      setState({ kind: 'failed', failure: 'unsupported' });
      return;
    }
    setState({ kind: 'locating' });
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setState({
          kind: 'done',
          label: doneLocationLabel,
          results: rankPlaces(places, pos.coords.latitude, pos.coords.longitude, limit),
        });
      },
      (err) => setState({ kind: 'failed', failure: geoFailureFromCode(err.code) }),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
    );
  }, [places, limit, doneLocationLabel]);

  const search = useCallback(() => {
    setSearchError(null);
    const center = resolveQuery(query);
    if (!center) {
      setSearchError('No match for that town or ZIP. Try another town name, or use your location.');
      setState({ kind: 'idle' });
      return;
    }
    setState({
      kind: 'done',
      label: doneSearchLabel(center.name),
      results: rankPlaces(places, center.lat, center.lng, limit),
    });
  }, [query, resolveQuery, places, limit, doneSearchLabel]);

  const busy = state.kind === 'locating';

  return (
    <div className={cn('rounded-xl border border-pine-200 bg-white p-5 shadow-1', className)} data-directory-near-me>
      <h2 className="font-display text-2xl font-bold text-pine-950">{title}</h2>
      <p className="mt-2 text-sm text-ink-700">{description}</p>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <button
          type="button"
          onClick={locate}
          disabled={busy}
          data-near-me-button
          className={buttonClass('primary', 'md', 'w-full sm:w-auto')}
        >
          {busy ? (
            <Icon icon={LoaderCircle} size={20} className="animate-spin" />
          ) : (
            <Icon icon={LocateFixed} size={20} />
          )}
          {busy ? 'Finding your location' : 'Use my location'}
        </button>
      </div>

      <form
        className="mt-4 flex flex-col gap-2 sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          search();
        }}
      >
        <label className="sr-only" htmlFor="directory-near-me-query">
          Town or ZIP
        </label>
        <input
          id="directory-near-me-query"
          list="directory-near-me-towns"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Town or ZIP"
          className="min-h-12 flex-1 rounded-md border border-line bg-cream px-4 text-ink-900 outline-none ring-pine-400 focus:ring-2"
          autoComplete="off"
        />
        <datalist id="directory-near-me-towns">
          {suggestions.map((name) => (
            <option key={name} value={name} />
          ))}
        </datalist>
        <button type="submit" className={buttonClass('outline', 'md')} data-near-me-search>
          <Icon icon={Search} size={20} />
          Sort by town
        </button>
      </form>

      <div aria-live="polite" className="mt-4 text-sm text-ink-700" data-near-me-status={state.kind}>
        {searchError ? <p className="rounded-md bg-cream px-4 py-3 ring-1 ring-inset ring-line">{searchError}</p> : null}

        {state.kind === 'failed' ? (
          <p className="rounded-md bg-cream px-4 py-3 ring-1 ring-inset ring-line">
            {state.failure === 'denied'
              ? 'Location access is turned off for this site.'
              : state.failure === 'timeout'
                ? 'Finding your location took too long.'
                : state.failure === 'unsupported'
                  ? 'This browser does not share location.'
                  : 'We could not get your location right now.'}{' '}
            {deniedHint}
          </p>
        ) : null}

        {state.kind === 'done' ? (
          <div>
            <p className="mb-3 font-semibold text-ink-900">{state.label}</p>
            {state.results.length === 0 ? (
              <p>{emptyResultsLabel}</p>
            ) : (
              <ul className="space-y-4">
                {state.results.map(({ place, miles }) => (
                  <li key={place.id}>
                    {renderResult ? (
                      renderResult(place, formatMiles(miles))
                    ) : (
                      <DirectoryPlaceCard
                        place={place}
                        hoursLabel={hoursLabelFor(place)}
                        milesLabel={formatMiles(miles)}
                      />
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}
