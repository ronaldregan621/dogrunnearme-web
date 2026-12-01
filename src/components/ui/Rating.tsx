import { Star } from 'lucide-react';
import { cn } from '@/lib/cn';
import Icon from './Icon';

/** Google rating as stars (with halves), the value, and the review count. Only render it with real data. */
export default function Rating({
  value,
  count,
  size = 'md',
  className,
}: {
  value: number;
  count?: number;
  size?: 'sm' | 'md';
  className?: string;
}) {
  // Stars are the one filled icon in the system (DESIGN.md section 7): same lucide Star, same 1.75 stroke, filled.
  const px = size === 'sm' ? 16 : 20;
  const box = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';
  const rounded = Math.round(value * 2) / 2;
  return (
    <span className={cn('inline-flex items-center gap-1.5', className)}>
      <span className="inline-flex items-center gap-px" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((i) => {
          const fill = rounded >= i ? 1 : rounded >= i - 0.5 ? 0.5 : 0;
          return (
            <span key={i} className={cn('relative', box)}>
              <Icon icon={Star} size={px} className="absolute inset-0 text-sun-200" fill="currentColor" />
              {fill > 0 ? (
                <span className="absolute inset-0 overflow-hidden" style={{ width: fill === 1 ? '100%' : '50%' }}>
                  <Icon icon={Star} size={px} className="text-sun-500" fill="currentColor" />
                </span>
              ) : null}
            </span>
          );
        })}
      </span>
      <span className={cn('tabular font-semibold text-ink-900', size === 'sm' ? 'text-sm' : 'text-[0.95rem]')}>
        {value.toFixed(1)}
      </span>
      {typeof count === 'number' ? (
        <span className={cn('tabular text-ink-500', size === 'sm' ? 'text-xs' : 'text-sm')}>
          ({count.toLocaleString('en-US')} Google {count === 1 ? 'review' : 'reviews'})
        </span>
      ) : null}
      <span className="sr-only">{`Rated ${value.toFixed(1)} out of 5 on Google`}</span>
    </span>
  );
}
