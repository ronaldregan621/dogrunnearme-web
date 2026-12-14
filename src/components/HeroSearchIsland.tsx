'use client';

import dynamic from 'next/dynamic';
import type { PlaceAlias, SearchTown, ZipEntry } from '@/lib/search';
import type { MapRun } from '@/lib/westchester';

function SearchFallback() {
  return (
    <form aria-label="Find dog runs by town or ZIP code" data-hero-search-fallback className="rounded-xl border border-line bg-white p-2 shadow-4">
      <label className="sr-only" htmlFor="hero-search-fallback">
        Town or ZIP
      </label>
      <input
        id="hero-search-fallback"
        type="search"
        name="q"
        placeholder="Town or ZIP, like Rye or 10580"
        disabled
        className="min-h-12 w-full rounded-md border border-line bg-cream px-4 text-ink-500"
      />
    </form>
  );
}

function NearMeFallback() {
  return (
    <button type="button" data-near-me-button disabled className="inline-flex min-h-12 items-center rounded-full border border-line bg-white px-4 text-sm font-semibold text-ink-500 shadow-1">
      Use my location
    </button>
  );
}

const TownSearch = dynamic(() => import('@/components/westchester/TownSearch'), {
  ssr: false,
  loading: () => <SearchFallback />,
});

const NearMe = dynamic(() => import('@/components/westchester/NearMe'), {
  ssr: false,
  loading: () => <NearMeFallback />,
});

/** Hero search controls: deferred so motion-heavy autocomplete is not in first load JS. */
export default function HeroSearchIsland({
  towns,
  zips,
  aliases,
  nearMeRuns,
}: {
  towns: SearchTown[];
  zips: ZipEntry[];
  aliases: PlaceAlias[];
  nearMeRuns: MapRun[];
}) {
  return (
    <div data-hero-search>
      <TownSearch towns={towns} zips={zips} aliases={aliases} />
      <div className="mt-4 flex flex-wrap items-start gap-3">
        <NearMe runs={nearMeRuns} className="w-full sm:w-auto" />
      </div>
    </div>
  );
}
