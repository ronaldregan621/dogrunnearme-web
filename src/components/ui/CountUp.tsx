'use client';

import { animate, useInView, useReducedMotion } from 'motion/react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * Counts up to a number when it scrolls into view. The served HTML always holds the real number, so
 * crawlers, screen readers and visitors with reduced motion get it as is.
 */
export default function CountUp({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(value);
  const started = useRef(false);

  // Before the first paint after hydration, drop to 0 so the count up has somewhere to start.
  useIsoLayoutEffect(() => {
    if (!reduce && !started.current) setShown(0);
  }, []);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;
    if (reduce) {
      setShown(value);
      return;
    }
    const controls = animate(0, value, {
      duration: Math.min(1.4, 0.6 + value / 60),
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setShown(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">{shown}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
