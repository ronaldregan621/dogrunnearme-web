import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/cn';

export interface Crumb {
  name: string;
  href?: string;
}

export default function Breadcrumbs({ items, className, tone = 'dark' }: { items: Crumb[]; className?: string; tone?: 'dark' | 'light' }) {
  const light = tone === 'light';
  return (
    <nav aria-label="Breadcrumb" className={cn('text-sm', light ? 'text-pine-100' : 'text-ink-500', className)}>
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
        {items.map((c, i) => (
          <li key={`${c.name}-${i}`} className="flex items-center gap-1.5">
            {i > 0 ? <ChevronRight className="h-3.5 w-3.5 opacity-60" strokeWidth={2} aria-hidden="true" /> : null}
            {c.href ? (
              <Link
                href={c.href}
                className={cn(
                  'inline-flex min-h-8 items-center rounded-sm underline-offset-4 hover:underline',
                  light ? 'hover:text-white' : 'hover:text-pine-700',
                )}
              >
                {c.name}
              </Link>
            ) : (
              <span aria-current="page" className={cn('font-semibold', light ? 'text-white' : 'text-ink-900')}>
                {c.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
