'use client';

import { AnimatePresence, m } from 'motion/react';
import { Check } from 'lucide-react';
import { FILTERS, type FilterKey } from '@/lib/filters';
import { cn } from '@/lib/cn';
import Icon from '@/components/ui/Icon';
import { FEATURE_META } from './features';

/**
 * Filter chips (DESIGN.md 8.3). Each chip is a toggle button with aria-pressed. The count is the number of
 * runs where our sources confirm the feature. Scrolls sideways on small screens, wraps on desktop.
 */
export default function FilterChips({
  active,
  counts,
  onToggle,
  onClear,
  className,
}: {
  active: FilterKey[];
  counts: Record<FilterKey, number>;
  onToggle: (key: FilterKey) => void;
  onClear?: () => void;
  className?: string;
}) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div
        role="group"
        aria-label="Show only runs that list"
        className="chip-rail -mx-5 flex snap-x snap-mandatory gap-2 overflow-x-auto px-5 py-1.5 md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
      >
        {FILTERS.map((f) => {
          const on = active.includes(f.key);
          const { Icon: Glyph, label } = FEATURE_META[f.key];
          return (
            <m.button
              key={f.key}
              type="button"
              aria-pressed={on}
              data-filter={f.key}
              onClick={() => onToggle(f.key)}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.15 }}
              className={cn(
                'relative inline-flex min-h-11 shrink-0 snap-start items-center gap-2 rounded-full border pl-3.5 pr-2 text-sm font-semibold',
                'transition-[background-color,color,border-color,box-shadow] duration-150 ease-out-expo',
                on
                  ? 'border-pine-600 bg-pine-600 text-white shadow-2'
                  : 'border-line bg-white text-ink-900 shadow-1 hover:border-pine-300 hover:bg-pine-50 hover:shadow-2',
              )}
            >
              <AnimatePresence initial={false}>
                {on ? (
                  <m.span
                    key="check"
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 'auto', opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="-mr-1 inline-flex overflow-hidden"
                    aria-hidden="true"
                  >
                    <Icon icon={Check} size={16} />
                  </m.span>
                ) : null}
              </AnimatePresence>
              <Icon icon={Glyph} size={20} className={on ? 'text-white' : 'text-pine-600'} />
              {label}
              <span
                className={cn(
                  'relative tabular grid min-w-6 place-items-center rounded-full px-1.5 py-0.5 text-xs font-bold',
                  on ? 'bg-white/20 text-white' : 'bg-pine-50 text-pine-700',
                )}
              >
                {counts[f.key]}
                <span className="sr-only"> confirmed</span>
              </span>
            </m.button>
          );
        })}
      </div>
      {onClear && active.length > 0 ? (
        <button
          type="button"
          onClick={onClear}
          className="hidden min-h-11 shrink-0 rounded-md px-3 text-sm font-semibold text-pine-700 underline underline-offset-4 hover:text-pine-900 md:inline-flex md:items-center"
        >
          Clear filters
        </button>
      ) : null}
    </div>
  );
}
