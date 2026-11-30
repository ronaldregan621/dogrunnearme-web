import type { LucideIcon } from 'lucide-react';
import type { FeatureState } from '@/lib/filters';
import { cn } from '@/lib/cn';
import Icon, { type IconSize } from './Icon';

/**
 * Soft rounded icon tiles (DESIGN.md section 7, Icons).
 * Tile geometry is one rule at every size: the icon is half the tile, the padding a quarter,
 * and the corner radius a quarter. sm 32px (16 icon), md 40px (20 icon), lg 48px (24 icon).
 */
export type TileTone = 'pine' | 'sun' | 'neutral' | 'danger' | 'white' | 'dark';
export type TileSize = 'sm' | 'md' | 'lg';

const TILE: Record<TileSize, { box: string; icon: IconSize }> = {
  sm: { box: 'h-8 w-8 rounded-[8px]', icon: 16 },
  md: { box: 'h-10 w-10 rounded-[10px]', icon: 20 },
  lg: { box: 'h-12 w-12 rounded-[12px]', icon: 24 },
};

export const TILE_TONE: Record<TileTone, string> = {
  pine: 'bg-pine-50 text-pine-700 ring-pine-100 hover:bg-pine-100',
  sun: 'bg-sun-100 text-sun-800 ring-sun-200 hover:bg-sun-200',
  neutral: 'bg-cream text-ink-500 ring-line hover:bg-white',
  danger: 'bg-[#fff1ea] text-danger ring-[#fbd5c3] hover:bg-[#ffe6da]',
  white: 'bg-white text-pine-600 ring-line shadow-1 hover:ring-pine-100',
  dark: 'bg-white/10 text-sun-400 ring-white/15 hover:bg-white/15',
};

/** An icon in a soft tile. Decorative unless `label` is given (then it is read out and shown as a tooltip). */
export function IconTile({
  icon,
  tone = 'pine',
  size = 'md',
  label,
  className,
}: {
  icon: LucideIcon;
  tone?: TileTone;
  size?: TileSize;
  label?: string;
  className?: string;
}) {
  const t = TILE[size];
  return (
    <span
      title={label}
      aria-hidden={label ? undefined : true}
      className={cn('icon-tile inline-grid shrink-0 place-items-center ring-1 ring-inset', t.box, TILE_TONE[tone], className)}
    >
      <Icon icon={icon} size={t.icon} />
      {label ? <span className="sr-only">{label}</span> : null}
    </span>
  );
}

/** Tone for a feature state. Unknown is never styled as a no; both stay neutral and the words say which. */
export function toneForState(state: FeatureState): TileTone {
  if (state === 'yes') return 'pine';
  if (state === 'reported') return 'sun';
  return 'neutral';
}

/**
 * A feature (free, small dog area, water, shade, fenced, parking, hours and so on).
 * - `tile`: icon only in a sm tile, with the full state text for screen readers and as a tooltip.
 * - `pill`: icon and short label in a white pill, for badges laid over photos.
 */
export default function FeatureBadge({
  icon,
  label,
  state = 'yes',
  layout = 'tile',
  className,
}: {
  icon: LucideIcon;
  label: string;
  state?: FeatureState;
  layout?: 'tile' | 'pill';
  className?: string;
}) {
  if (layout === 'pill') {
    return (
      <span
        className={cn(
          'icon-pill inline-flex h-7 items-center gap-1.5 rounded-full bg-white/95 pl-2 pr-2.5 text-xs font-semibold leading-none text-pine-800 shadow-1 backdrop-blur-sm',
          className,
        )}
      >
        <Icon icon={icon} size={16} className="text-pine-600" />
        {label}
      </span>
    );
  }
  return <IconTile icon={icon} tone={toneForState(state)} size="sm" label={label} className={className} />;
}
