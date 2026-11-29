'use client';

import { AnimatePresence, m } from 'motion/react';
import { ArrowRight, LoaderCircle, LocateFixed } from 'lucide-react';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import {
  formatMiles,
  geoFailureFromCode,
  geoFailureMessage,
  rankByDistance,
  type GeoFailure,
} from '@/lib/geo';
import type { MapRun } from '@/lib/westchester';
import { cn } from '@/lib/cn';

// Beyond this distance the visitor is probably not in Westchester, so we say so and point to NYC too.
const FAR_MILES = 15;

type State =
  | { kind: 'idle' }
  | { kind: 'locating' }
  | { kind: 'failed'; failure: GeoFailure }
  | { kind: 'done'; results: { item: MapRun; miles: number }[] };

/**
 * "Use my location": ranks open runs by straight line distance from the browser location.
 * With autoFromHash, it also starts when the page is opened at #near-me (the header button links there).
 */
export default function NearMe({
  runs,
  limit = 5,
  autoFromHash = false,
  className,
}: {
  runs: MapRun[];
  limit?: number;
  autoFromHash?: boolean;
  className?: string;
}) {
  const [state, setState] = useState<State>({ kind: 'idle' });

  const locate = useCallback(() => {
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
  }, [runs, limit]);

  useEffect(() => {
    if (!autoFromHash) return;
    const check = () => {
      if (window.location.hash === '#near-me') locate();
    };
    check();
    window.addEventListener('hashchange', check);
    return () => window.removeEventListener('hashchange', check);
  }, [autoFromHash, locate]);

  const linkClass = 'font-semibold text-pine-700 underline underline-offset-4 hover:text-pine-900';
  const busy = state.kind === 'locating';

  return (
    <div className={className}>
      <button
        type="button"
        onClick={locate}
        disabled={busy}
        data-near-me-button
        className={cn(
          'motion-lift inline-flex min-h-12 items-center gap-2 rounded-full border border-line bg-white px-5 font-semibold text-pine-800 shadow-1',
          'transition-[transform,box-shadow,border-color,background-color] duration-[250ms] ease-out-expo',
          'hover:-translate-y-px hover:border-pine-300 hover:bg-pine-50 hover:shadow-2 active:scale-[.98] disabled:cursor-wait',
        )}
      >
        {busy ? (
          <LoaderCircle className="h-5 w-5 animate-spin text-pine-600" strokeWidth={1.75} aria-hidden="true" />
        ) : (
          <LocateFixed className="h-5 w-5 text-pine-600" strokeWidth={1.75} aria-hidden="true" />
        )}
        {busy ? 'Finding your location' : 'Use my location'}
      </button>

      <div aria-live="polite" className="text-sm text-ink-700" data-near-me-status={state.kind === 'failed' ? state.failure : state.kind}>
        <AnimatePresence initial={false}>
          {state.kind === 'failed' ? (
            <m.p
              key="failed"
              role="status"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 rounded-md bg-cream px-4 py-3 ring-1 ring-inset ring-line"
            >
              {geoFailureMessage(state.failure)}{' '}
              <Link href="/westchester" className={linkClass}>
                See every Westchester run
              </Link>
              .
            </m.p>
          ) : null}

          {state.kind === 'done' ? (
            <m.div key="done" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mt-3">
              {state.results.length === 0 ? (
                <p>We do not have any open runs to show right now.</p>
              ) : (
                <div className="rounded-lg border border-line bg-white p-4 shadow-3">
                  {state.results[0].miles > FAR_MILES ? (
                    <p className="mb-2">
                      You seem to be outside Westchester. These are the closest Westchester runs we list. For the city, see{' '}
                      <Link href="/parks" className={linkClass}>
                        NYC dog parks
                      </Link>
                      .
                    </p>
                  ) : (
                    <p className="mb-2 font-semibold text-ink-900">Open dog runs closest to you, in a straight line:</p>
                  )}
                  <ol className="divide-y divide-line">
                    {state.results.map(({ item, miles }) => (
                      <li key={item.id}>
                        <Link href={item.path} className="group flex min-h-11 items-center justify-between gap-3 py-2">
                          <span>
                            <span className="font-semibold text-pine-800 group-hover:underline group-hover:underline-offset-4">{item.name}</span>
                            <span className="block text-xs text-ink-500">
                              in {item.town}
                              {item.status === 'seasonal_currently_open' ? ` (${item.statusText})` : ''}
                            </span>
                          </span>
                          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-pine-700">
                            <span className="tabular">{formatMiles(miles)}</span>
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={2} aria-hidden="true" />
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </m.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
