import { ChevronDown } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import Icon from './Icon';

export interface AccordionItem {
  id: string;
  title: ReactNode;
  meta?: ReactNode;
  body: ReactNode;
}

/**
 * Accordion built on native details and summary. The answers are always in the served HTML, so search
 * engines and AI crawlers can read them, and it works with no JavaScript. Height animates where the
 * browser supports interpolate-size.
 */
export default function Accordion({ items, className, defaultOpen = 0 }: { items: AccordionItem[]; className?: string; defaultOpen?: number }) {
  return (
    <div className={cn('divide-y divide-line overflow-hidden rounded-lg border border-line bg-white shadow-2', className)}>
      {items.map((it, i) => (
        <details key={it.id} className="accordion group" open={i < defaultOpen}>
          <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-cream focus-visible:outline-offset-[-2px]">
            <span>
              <span className="text-h3 block text-[1.05rem] text-ink-900">{it.title}</span>
              {it.meta ? <span className="mt-0.5 block text-sm text-ink-500">{it.meta}</span> : null}
            </span>
            <span className="icon-tile grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-pine-50 text-pine-700 ring-1 ring-inset ring-pine-100">
              <Icon icon={ChevronDown} size={20} className="accordion-chevron" />
            </span>
          </summary>
          <div className="px-5 pb-5 text-ink-700">{it.body}</div>
        </details>
      ))}
    </div>
  );
}
