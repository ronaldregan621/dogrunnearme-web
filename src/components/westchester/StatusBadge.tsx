import { CalendarRange, CircleCheck, CircleSlash, CircleHelp } from 'lucide-react';
import type { WestchesterRun } from '@/lib/westchester';
import { seasonText, statusLabel } from '@/lib/westchester';
import { cn } from '@/lib/cn';

const STYLES: Record<WestchesterRun['status'], string> = {
  open: 'bg-pine-100 text-pine-800',
  seasonal_currently_open: 'bg-sun-100 text-sun-800 ring-1 ring-inset ring-sun-400',
  closed: 'bg-[#fff1ea] text-danger ring-1 ring-inset ring-[#f6c4ab]',
  uncertain: 'bg-cream text-ink-700 ring-1 ring-inset ring-line',
};

const ICONS = {
  open: CircleCheck,
  seasonal_currently_open: CalendarRange,
  closed: CircleSlash,
  uncertain: CircleHelp,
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
  const Icon = ICONS[run.status];
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold leading-none',
        STYLES[run.status],
        className,
      )}
    >
      <Icon className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
      {statusLabel(run.status)}
      {season ? <span className="font-medium">: {season}</span> : null}
    </span>
  );
}
