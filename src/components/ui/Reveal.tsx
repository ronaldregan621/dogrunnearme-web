'use client';

import { m, type Variants } from 'motion/react';
import { Children, type ReactNode } from 'react';

const EASE = [0.22, 1, 0.36, 1] as const;
const MAX_STAGGER = 8;
const VIEWPORT = { once: true, margin: '0px 0px -10% 0px' };

type Tag = 'div' | 'section' | 'ul' | 'ol' | 'header' | 'aside';

/**
 * Fades content up once when it scrolls into view (opacity 0 to 1, y 16px to 0, 500ms).
 * With stagger, each direct child is wrapped (li for lists, div otherwise) and animates 60ms after the
 * previous one, for the first 8 children.
 * Reduced motion: MotionProvider sets reducedMotion "user", so transforms are skipped and only the fade
 * remains; globals.css also cuts durations to near zero. The content is always in the served HTML, and a
 * noscript rule in the layout keeps it visible when JS is off.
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
  const MotionTag = m[as];

  if (!stagger) {
    return (
      <MotionTag
        data-reveal=""
        id={id}
        aria-labelledby={labelledBy}
        aria-label={label}
        className={className}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.5, ease: EASE, delay }}
      >
        {children}
      </MotionTag>
    );
  }

  const container: Variants = { hidden: {}, show: { transition: { staggerChildren: step, delayChildren: delay } } };
  const item: Variants = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
  };
  const isList = as === 'ul' || as === 'ol';
  const Item = isList ? m.li : m.div;

  return (
    <MotionTag
      id={id}
      aria-labelledby={labelledBy}
      aria-label={label}
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={container}
    >
      {Children.toArray(children).map((c, i) =>
        i < MAX_STAGGER ? (
          <Item key={i} data-reveal="" variants={item} className={itemClassName}>
            {c}
          </Item>
        ) : (
          <Item key={i} className={itemClassName}>
            {c}
          </Item>
        ),
      )}
    </MotionTag>
  );
}
