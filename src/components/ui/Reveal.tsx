'use client';

import { Children, createElement, useEffect, useLayoutEffect, useRef, type ReactNode } from 'react';

const MAX_STAGGER = 8;
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

type Tag = 'div' | 'section' | 'ul' | 'ol' | 'header' | 'aside';

/**
 * Fades content up once when it scrolls into view (opacity 0 to 1, y 16px to 0, 500ms).
 *
 * Progressive enhancement: the server HTML is always fully visible, with no inline opacity or transform.
 * After hydration, and only if the block is still below the fold, the browser supports
 * IntersectionObserver and the visitor has not asked for reduced motion, the block is "armed"
 * (the reveal-armed class hides it) and then revealed when it scrolls in. Anything already on screen
 * at load is never hidden, so above the fold content never waits on animation, and pages work the same
 * with JavaScript off.
 *
 * With stagger, each direct child is wrapped (li for lists, div otherwise) and the first 8 get a 60ms
 * step delay through a CSS variable.
 */
export default function Reveal({
  as = 'div',
  stagger = false,
  delay = 0,
  step = 0.06,
  className,
  itemClassName,
  children,
  id,
  'aria-labelledby': labelledBy,
  'aria-label': label,
}: {
  as?: Tag;
  stagger?: boolean;
  delay?: number;
  /** Seconds between staggered children. 60ms for grids, 80ms for the hero. */
  step?: number;
  className?: string;
  itemClassName?: string;
  children: ReactNode;
  id?: string;
  'aria-labelledby'?: string;
  'aria-label'?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    // Only arm blocks that start below the fold. Visible content stays visible.
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    el.classList.add('reveal-armed');
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.classList.add('reveal-in');
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      el.classList.remove('reveal-armed', 'reveal-in');
    };
  }, []);

  const common = {
    ref,
    id,
    'aria-labelledby': labelledBy,
    'aria-label': label,
    className,
    'data-reveal': '',
  };

  if (!stagger) {
    return createElement(as, { ...common, style: delay ? { ['--reveal-delay' as string]: `${delay * 1000}ms` } : undefined }, children);
  }

  const isList = as === 'ul' || as === 'ol';
  const Item = isList ? 'li' : 'div';

  return createElement(
    as,
    { ...common, 'data-reveal-stagger': '' },
    Children.toArray(children).map((c, i) =>
      createElement(
        Item,
        {
          key: i,
          className: itemClassName,
          'data-reveal-item': i < MAX_STAGGER ? '' : undefined,
          style: i < MAX_STAGGER ? { ['--reveal-delay' as string]: `${Math.round((delay + i * step) * 1000)}ms` } : undefined,
        },
        c,
      ),
    ),
  );
}
