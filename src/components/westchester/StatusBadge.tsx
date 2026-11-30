import type { WestchesterRun } from '@/lib/westchester';
import { seasonText, statusLabel } from '@/lib/westchester';
import { cn } from '@/lib/cn';
import Icon from '@/components/ui/Icon';
import { ICONS } from '@/components/ui/icons';

const STYLES: Record<WestchesterRun['status'], string> = {
  open: 'bg-pine-100 text-pine-800',
  seasonal_currently_open: 'bg-sun-100 text-sun-800 ring-1 ring-inset ring-sun-400',
  closed: 'bg-[#fff1ea] text-danger ring-1 ring-inset ring-[#f6c4ab]',
  uncertain: 'bg-cream text-ink-700 ring-1 ring-inset ring-line',
};

const STATUS_ICONS = {
  open: ICONS.open,
  seasonal_currently_open: ICONS.seasonal,
  closed: ICONS.closed,
  uncertain: ICONS.uncertain,
} as const;

export default function StatusBadge({
  run,
  showSeason = false,
  className,
}: {
  run: WestchesterRun;
  showSeason?: boolean;
  className?: string;
}) {
  const season = showSeason ? seasonText(run) : '';
  return (
    <span
      className={cn(
        'inline-flex h-7 items-center gap-1.5 whitespace-nowrap rounded-full pl-2 pr-2.5 text-xs font-semibold leading-none',
        STYLES[run.status],
        className,
      )}
    >
      <Icon icon={STATUS_ICONS[run.status]} size={16} />
      {statusLabel(run.status)}
      {season ? <span className="font-medium">: {season}</span> : null}
    </span>
  );
}
