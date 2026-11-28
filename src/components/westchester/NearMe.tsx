'use client';

import Link from 'next/link';
import { LocateFixed } from 'lucide-react';
import { useState } from 'react';
import {
  formatMiles,
  geoFailureFromCode,
  geoFailureMessage,
  rankByDistance,
  type GeoFailure,
} from '@/lib/geo';
import type { MapRun } from '@/lib/westchester';

// Beyond this distance the visitor is probably not in Westchester, so we say so and point to NYC too.
const FAR_MILES = 15;

type State =
  | { kind: 'idle' }
  | { kind: 'locating' }
  | { kind: 'failed'; failure: GeoFailure }
  | { kind: 'done'; results: { item: MapRun; miles: number }[] };

export default function NearMe({ runs, limit = 5 }: { runs: MapRun[]; limit?: number }) {
  const [state, setState] = useState<State>({ kind: 'idle' });

  function locate() {
    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
      setState({ kind: 'failed', failure: 'unsupported' });
      return;
    }
    setState({ kind: 'locating' });
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setState({ kind: 'done', results: rankByDistance(runs, pos.coords.latitude, pos.coords.longitude, limit) });
      },
      (err) => setState({ kind: 'failed', failure: geoFailureFromCode(err.code) }),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
    );
  }

  const linkClass = 'font-semibold text-[var(--wc-green-dark)] underline underline-offset-4';

  return (
    <div>
      <button
        type="button"
        onClick={locate}
        disabled={state.kind === 'locating'}
        className="inline-flex min-h-12 items-center gap-2 rounded-xl border-2 border-[var(--wc-green)] bg-white px-5 font-semibold text-[var(--wc-green-dark)] transition hover:bg-[var(--wc-green-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wc-green-dark)] disabled:cursor-wait disabled:opacity-70"
      >
        <LocateFixed className="h-5 w-5" aria-hidden="true" />
        {state.kind === 'locating' ? 'Finding your location' : 'Dog runs near me'}
      </button>

      <div aria-live="polite" className="mt-3 text-sm text-[var(--wc-body)]" data-near-me-status={state.kind === 'failed' ? state.failure : state.kind}>
        {state.kind === 'failed' ? (
          <p role="status">
            {geoFailureMessage(state.failure)}{' '}
            <Link href="/westchester" className={linkClass}>
              See every Westchester run
            </Link>
            .
          </p>
        ) : null}

        {state.kind === 'done' ? (
          state.results.length === 0 ? (
            <p>We do not have any open runs to show right now.</p>
          ) : (
            <div>
              {state.results[0].miles > FAR_MILES ? (
                <p className="mb-2">
                  You seem to be outside Westchester. These are the closest Westchester runs we list. For the city, see{' '}
                  <Link href="/parks" className={linkClass}>
                    NYC dog parks
                  </Link>
                  .
                </p>
              ) : (
                <p className="mb-2">Open dog runs closest to you, in a straight line:</p>
              )}
              <ol className="space-y-1 text-left">
                {state.results.map(({ item, miles }) => (
                  <li key={item.id}>
                    <Link href={item.path} className={linkClass}>
                      {item.name}
                    </Link>
                    <span className="text-[var(--wc-muted)]">
                      {' '}
                      in {item.town}, {formatMiles(miles)}
                      {item.status === 'seasonal_currently_open' ? ` (${item.statusText})` : ''}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          )
        ) : null}
      </div>
    </div>
  );
}
