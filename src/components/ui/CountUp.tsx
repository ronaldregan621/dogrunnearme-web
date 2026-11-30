'use client';

import { animate } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

/**
 * Counts up to a number when it scrolls into view.
 *
 * Progressive enhancement: the served HTML and the first paint always show the real number. The count
 * up only runs for numbers that start below the fold, and it starts from 0 only at the moment the
 * number scrolls into view, so nothing on screen at load ever shows a placeholder value. Reduced motion
 * and browsers without IntersectionObserver keep the real number.
 */
export default function CountUp({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    let stop: (() => void) | undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const controls = animate(0, value, {
          duration: Math.min(1.4, 0.6 + value / 60),
          ease: [0.22, 1, 0.36, 1],
          onUpdate: (v) => setShown(Math.round(v)),
          onComplete: () => setShown(value),
        });
        stop = () => controls.stop();
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      stop?.();
      setShown(value);
    };
  }, [value]);

  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">{shown}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
