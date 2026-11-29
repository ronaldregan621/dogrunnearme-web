'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useId, useMemo, useState } from 'react';
import {
  buildSearchIndex,
  resolveSearch,
  resultHref,
  searchSuggestions,
  townHref,
  type PlaceAlias,
  type SearchResult,
  type SearchTown,
  type ZipEntry,
} from '@/lib/search';

export default function TownSearch({
  towns,
  zips,
  aliases,
}: {
  towns: SearchTown[];
  zips: ZipEntry[];
  aliases: PlaceAlias[];
}) {
  const router = useRouter();
  const id = useId();
  const index = useMemo(() => buildSearchIndex(towns, zips, aliases), [towns, zips, aliases]);
  const suggestions = useMemo(() => searchSuggestions(index, zips, aliases), [index, zips, aliases]);
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<SearchResult | null>(null);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const r = resolveSearch(query, index);
    setResult(r);
    if (r.kind === 'match' && r.towns.length === 1) router.push(resultHref(r.towns[0].slug, r.nearest));
  }

  return (
    <div>
      <form onSubmit={onSubmit} role="search" aria-label="Find dog runs by town or ZIP code" className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={`${id}-q`} className="sr-only">
          Town or ZIP code
        </label>
        <input
          id={`${id}-q`}
          name="q"
          type="text"
          inputMode="search"
          autoComplete="off"
          list={`${id}-list`}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setResult(null);
          }}
          placeholder="Town or ZIP, like Rye or 10601"
          aria-describedby={`${id}-status`}
          className="min-h-12 w-full flex-1 rounded-xl border-2 border-[var(--wc-line)] bg-white px-4 text-base text-[var(--wc-ink)] placeholder:text-[var(--wc-muted)] focus:border-[var(--wc-green)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[var(--wc-green)]/20"
        />
        <datalist id={`${id}-list`}>
          {suggestions.map((s) => (
            <option key={s} value={s} />
          ))}
        </datalist>
        <button
          type="submit"
          className="min-h-12 rounded-xl bg-[var(--wc-green)] px-6 font-semibold text-white transition hover:bg-[var(--wc-green-dark)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wc-green-dark)]"
        >
          Find dog runs
        </button>
      </form>
      <div id={`${id}-status`} aria-live="polite" className="mt-3 text-sm text-[var(--wc-body)]">
        <SearchMessage result={result} />
      </div>
    </div>
  );
}

function SearchMessage({ result }: { result: SearchResult | null }) {
  if (!result) return null;
  const linkClass = 'font-semibold text-[var(--wc-green-dark)] underline underline-offset-4';
  switch (result.kind) {
    case 'empty':
      return <p>Type a Westchester town name or a 5 digit ZIP code.</p>;
    case 'match':
      if (result.towns.length === 1) {
        if (result.nearest) {
          return (
            <p>
              {result.nearest.place} does not have its own page yet. Opening {result.towns[0].name}, the closest town page,
              about {result.nearest.miles.toFixed(1)} miles away.
            </p>
          );
        }
        return <p>Opening {result.towns[0].name}.</p>;
      }
      return (
        <p>
          {result.via === 'zip' ? `ZIP ${result.label} covers more than one town: ` : 'Did you mean: '}
          {result.towns.map((t, i) => (
            <span key={t.slug}>
              {i > 0 ? ', ' : ''}
              <Link href={townHref(t.slug)} className={linkClass}>
                {t.name}
              </Link>
            </span>
          ))}
        </p>
      );
    case 'unknown_zip':
      return (
        <p>
          ZIP {result.zip} is not one of the Westchester ZIP codes we cover yet.{' '}
          <Link href="/westchester" className={linkClass}>
            Browse every Westchester dog run
          </Link>{' '}
          or see <Link href="/parks" className={linkClass}>NYC dog parks</Link>.
        </p>
      );
    case 'none':
      return (
        <p>
          We could not match &ldquo;{result.query}&rdquo; to a Westchester town. Try the town name or ZIP code, or{' '}
          <Link href="/westchester" className={linkClass}>
            browse every Westchester dog run
          </Link>
          .
        </p>
      );
  }
}
