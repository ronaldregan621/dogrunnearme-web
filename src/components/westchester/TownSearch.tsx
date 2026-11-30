'use client';

import { AnimatePresence, m } from 'motion/react';
import { Search } from 'lucide-react';
import Icon from '@/components/ui/Icon';
import { ICONS } from '@/components/ui/icons';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useId, useMemo, useRef, useState } from 'react';
import {
  buildSearchIndex,
  normalizeQuery,
  resolveSearch,
  resultHref,
  searchSuggestions,
  townHref,
  type PlaceAlias,
  type SearchResult,
  type SearchTown,
  type ZipEntry,
} from '@/lib/search';
import { cn } from '@/lib/cn';
import { buttonClass } from '@/components/ui/Button';

interface Suggestion {
  value: string;
  label: string;
  hint: string;
}

const MAX_SUGGESTIONS = 7;

function Highlight({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  if (!q) return <>{text}</>;
  const at = text.toLowerCase().indexOf(q.toLowerCase());
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <mark className="bg-transparent font-bold text-pine-700">{text.slice(at, at + q.length)}</mark>
      {text.slice(at + q.length)}
    </>
  );
}

/**
 * HeroSearch (DESIGN.md 8.2): a big white search panel with an autocomplete list that works with the
 * keyboard (arrow keys, Enter, Escape) and follows the ARIA combobox pattern.
 */
export default function TownSearch({
  towns,
  zips,
  aliases,
  size = 'lg',
  className,
}: {
  towns: SearchTown[];
  zips: ZipEntry[];
  aliases: PlaceAlias[];
  size?: 'lg' | 'md';
  className?: string;
}) {
  const router = useRouter();
  const id = useId();
  const listId = `${id}-list`;
  const inputRef = useRef<HTMLInputElement | null>(null);
  const index = useMemo(() => buildSearchIndex(towns, zips, aliases), [towns, zips, aliases]);
  const townNames = useMemo(() => new Set(towns.map((t) => t.name)), [towns]);
  const names = useMemo(() => searchSuggestions(index, zips, aliases), [index, zips, aliases]);
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<SearchResult | null>(null);
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);

  const suggestions: Suggestion[] = useMemo(() => {
    const raw = query.trim();
    if (!raw) return [];
    if (/^\d{1,5}/.test(raw)) {
      const digits = raw.replace(/\D/g, '').slice(0, 5);
      return zips
        .filter((z) => z.zip.startsWith(digits))
        .slice(0, MAX_SUGGESTIONS)
        .map((z) => ({ value: z.zip, label: z.zip, hint: z.place }));
    }
    const q = normalizeQuery(raw);
    if (!q) return [];
    const scored = names
      .map((n) => {
        const nn = normalizeQuery(n);
        const at = nn.indexOf(q);
        return { n, at, word: at === 0 || nn.includes(` ${q}`) };
      })
      .filter((x) => x.at >= 0)
      .sort((a, b) => Number(b.at === 0) - Number(a.at === 0) || Number(b.word) - Number(a.word) || a.n.localeCompare(b.n));
    return scored.slice(0, MAX_SUGGESTIONS).map((x) => ({
      value: x.n,
      label: x.n,
      hint: townNames.has(x.n) ? 'Town page' : 'Place',
    }));
  }, [query, names, zips, townNames]);

  const showList = open && suggestions.length > 0;

  function go(value: string) {
    const r = resolveSearch(value, index);
    setResult(r);
    setOpen(false);
    setActiveIdx(-1);
    if (r.kind === 'match' && r.towns.length === 1) router.push(resultHref(r.towns[0].slug, r.nearest));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    go(query);
  }

  function choose(s: Suggestion) {
    setQuery(s.value);
    go(s.value);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      setActiveIdx((i) => (suggestions.length ? (i + 1) % suggestions.length : -1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((i) => (suggestions.length ? (i <= 0 ? suggestions.length - 1 : i - 1) : -1));
    } else if (e.key === 'Enter' && showList && activeIdx >= 0) {
      e.preventDefault();
      choose(suggestions[activeIdx]);
    } else if (e.key === 'Escape') {
      setOpen(false);
      setActiveIdx(-1);
    }
  }

  const big = size === 'lg';

  return (
    <div className={cn('relative', className)}>
      <form
        onSubmit={onSubmit}
        role="search"
        aria-label="Find dog runs by town or ZIP code"
        className={cn(
          'flex items-center gap-2 rounded-xl border border-line bg-white p-2 transition-shadow duration-[250ms] ease-out-expo',
          big ? 'shadow-4 focus-within:shadow-[var(--shadow-4),0_0_0_4px_rgba(45,106,79,.14)]' : 'shadow-2 focus-within:shadow-3',
        )}
      >
        <label htmlFor={`${id}-q`} className="sr-only">
          Town or ZIP code
        </label>
        <Icon icon={Search} size={big ? 24 : 20} className="ml-2.5 text-pine-600" />
        <input
          ref={inputRef}
          id={`${id}-q`}
          name="q"
          type="text"
          inputMode="search"
          autoComplete="off"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={showList}
          aria-controls={listId}
          aria-activedescendant={showList && activeIdx >= 0 ? `${id}-opt-${activeIdx}` : undefined}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setResult(null);
            setOpen(true);
            setActiveIdx(-1);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onKeyDown={onKeyDown}
          placeholder="Town or ZIP, like Rye or 10580"
          aria-describedby={`${id}-status`}
          className={cn(
            'min-w-0 flex-1 bg-transparent text-ink-900 placeholder:text-ink-500 focus:outline-none',
            big ? 'min-h-14 text-lg' : 'min-h-12 text-base',
          )}
        />
        <button type="submit" className={buttonClass('primary', big ? 'lg' : 'md', 'shrink-0 px-5 sm:px-7')}>
          Search
        </button>
      </form>

      <AnimatePresence>
        {showList ? (
          <m.ul
            key="list"
            id={listId}
            role="listbox"
            aria-label="Suggestions"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-x-0 top-full z-40 mt-2 overflow-hidden rounded-lg border border-line bg-white py-1.5 shadow-3"
          >
            {suggestions.map((s, i) => (
              <li
                key={`${s.value}-${i}`}
                id={`${id}-opt-${i}`}
                role="option"
                aria-selected={i === activeIdx}
                onMouseDown={(e) => {
                  e.preventDefault();
                  choose(s);
                }}
                onMouseEnter={() => setActiveIdx(i)}
                className={cn(
                  'flex min-h-11 cursor-pointer items-center gap-3 px-4 py-2 text-ink-900',
                  i === activeIdx ? 'bg-pine-50' : 'bg-white',
                )}
              >
                <Icon icon={ICONS.address} size={16} className="text-pine-600" />
                <span className="flex-1">
                  <Highlight text={s.label} query={query.trim()} />
                </span>
                <span className="text-xs text-ink-500">{s.hint}</span>
              </li>
            ))}
          </m.ul>
        ) : null}
      </AnimatePresence>

      <div id={`${id}-status`} aria-live="polite" className="text-sm text-ink-700 empty:hidden [&>p]:mt-3">
        <SearchMessage result={result} />
      </div>
    </div>
  );
}

function SearchMessage({ result }: { result: SearchResult | null }) {
  if (!result) return null;
  const linkClass = 'font-semibold text-pine-700 underline underline-offset-4 hover:text-pine-900';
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
