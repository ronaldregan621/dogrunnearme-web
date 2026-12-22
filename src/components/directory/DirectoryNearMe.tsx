'use client';

import { useCallback, useMemo, useState } from 'react';
import { LoaderCircle, LocateFixed, Search } from 'lucide-react';
import Icon from '@/components/ui/Icon';
import { formatMiles, geoFailureFromCode, haversineMiles, type GeoFailure } from '@/lib/geo';
import type { DirectoryMapPlace } from '@/lib/directoryTypes';
import type { SearchCenter } from '@/lib/emergencyVets';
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
    .map((place) => ({ place, miles: haversineMiles(lat, lng, place.lat, place.lng) }))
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
  limit = 5,
  className,
}: {
  places: DirectoryMapPlace[];
  centers: SearchCenter[];
  resolveQuery: (query: string) => SearchCenter | null;
  hoursLabelFor: (place: DirectoryMapPlace) => string;
  limit?: number;
  className?: string;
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
          label: 'Closest hospitals from your location (straight line)',
          results: rankPlaces(places, pos.coords.latitude, pos.coords.longitude, limit),
        });
      },
      (err) => setState({ kind: 'failed', failure: geoFailureFromCode(err.code) }),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
    );
  }, [places, limit]);

  const search = useCallback(() => {
    setSearchError(null);
    const center = resolveQuery(query);
    if (!center) {
      setSearchError('No match for that town or Westchester ZIP. Try a town name from the list, or use your location.');
      return;
    }
    setState({
      kind: 'done',
      label: `Closest hospitals to ${center.name} (straight line)`,
      results: rankPlaces(places, center.lat, center.lng, limit),
    });
  }, [query, resolveQuery, places, limit]);

  const busy = state.kind === 'locating';

  return (
    <div className={cn('rounded-xl border border-pine-200 bg-white p-5 shadow-1', className)} data-directory-near-me>
      <h2 className="font-display text-2xl font-bold text-pine-950">Find an emergency vet near me</h2>
      <p className="mt-2 text-sm text-ink-700">
        Use your location, or type a town or Westchester ZIP. Distances are straight line, labeled about X miles. Call
        before you drive.
      </p>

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
          Town or Westchester ZIP
        </label>
        <input
          id="directory-near-me-query"
          list="directory-near-me-towns"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Town or Westchester ZIP"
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
            Type a town or Westchester ZIP above to sort hospitals without sharing your location.
          </p>
        ) : null}

        {state.kind === 'done' ? (
          <div>
            <p className="mb-3 font-semibold text-ink-900">{state.label}</p>
            {state.results.length === 0 ? (
              <p>No hospitals to show.</p>
            ) : (
              <ul className="space-y-4">
                {state.results.map(({ place, miles }) => (
                  <li key={place.id}>
                    <DirectoryPlaceCard
                      place={place}
                      hoursLabel={hoursLabelFor(place)}
                      milesLabel={formatMiles(miles)}
                    />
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
