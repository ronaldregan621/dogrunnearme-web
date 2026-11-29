import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

/** Eyebrow, H2 and an optional "see all" link on the right. */
export default function SectionHeader({
  id,
  eyebrow,
  title,
  intro,
  link,
  align = 'left',
  className,
  tone = 'light',
}: {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  link?: { href: string; label: string };
  align?: 'left' | 'center';
  className?: string;
  tone?: 'light' | 'dark';
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4 md:flex-row md:items-end md:justify-between',
        align === 'center' && 'items-center text-center md:flex-col md:items-center',
        className,
      )}
    >
      <div className={cn('max-w-2xl', align === 'center' && 'mx-auto')}>
        {eyebrow ? <p className={cn('eyebrow', tone === 'dark' && 'text-sun-400')}>{eyebrow}</p> : null}
        <h2 id={id} className={cn('text-h2 mt-2', tone === 'dark' && 'text-white')}>
          {title}
        </h2>
        {intro ? (
          <div className={cn('text-body-lg mt-3', tone === 'dark' ? 'text-pine-100' : 'text-ink-700')}>{intro}</div>
        ) : null}
      </div>
      {link ? (
        <Link
          href={link.href}
          className={cn(
            'group inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-md font-semibold',
            tone === 'dark' ? 'text-sun-400 hover:text-sun-200' : 'text-pine-700 hover:text-pine-900',
          )}
        >
          {link.label}
          <ArrowRight
            className="h-4 w-4 transition-transform duration-[250ms] ease-out-expo group-hover:translate-x-1"
            strokeWidth={2}
            aria-hidden="true"
          />
        </Link>
      ) : null}
    </div>
  );
}
