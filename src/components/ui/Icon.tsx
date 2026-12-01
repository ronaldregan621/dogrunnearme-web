import type { LucideIcon, LucideProps } from 'lucide-react';
import { cn } from '@/lib/cn';

/**
 * The one way to draw an icon (DESIGN.md section 7, Icons).
 * - lucide-react only.
 * - One stroke: 1.75px at every size (absoluteStrokeWidth), so a 16px icon is as heavy as a 24px one.
 * - Sizes on the 4px grid: 16 (inline with small text, pills), 20 (body text, buttons), 24 (headings, tiles).
 * - Decorative by default (aria-hidden). Pass `label` only when the icon carries meaning on its own.
 * - `firstLine` wraps the icon in a box one line of text tall, so it centers on the first line of
 *   text that wraps (use it in rows with items-start instead of hand tuned margins).
 */
export type IconSize = 16 | 20 | 24;
export const ICON_STROKE = 1.75;

export default function Icon({
  icon: Glyph,
  size = 20,
  label,
  firstLine = false,
  className,
  ...rest
}: {
  icon: LucideIcon;
  size?: IconSize;
  label?: string;
  firstLine?: boolean;
  className?: string;
} & Omit<LucideProps, 'size' | 'strokeWidth' | 'absoluteStrokeWidth' | 'ref'>) {
  const svg = (
    <Glyph
      width={size}
      height={size}
      strokeWidth={ICON_STROKE}
      absoluteStrokeWidth
      focusable="false"
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? 'img' : undefined}
      className={cn('shrink-0', !firstLine && className)}
      {...rest}
    />
  );
  if (!firstLine) return svg;
  return <span className={cn('inline-flex h-[1lh] shrink-0 items-center', className)}>{svg}</span>;
}
