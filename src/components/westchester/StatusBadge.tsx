import type { WestchesterRun } from '@/lib/westchester';
import { seasonText, statusLabel } from '@/lib/westchester';

const STYLES: Record<WestchesterRun['status'], string> = {
  open: 'bg-[var(--wc-green-soft)] text-[var(--wc-green-dark)] ring-[var(--wc-green)]/30',
  seasonal_currently_open: 'bg-[var(--wc-sun-soft)] text-[#7a5600] ring-[var(--wc-sun)]/60',
  closed: 'bg-red-50 text-red-800 ring-red-300',
  uncertain: 'bg-gray-100 text-gray-800 ring-gray-300',
};

export default function StatusBadge({ run, showSeason = false }: { run: WestchesterRun; showSeason?: boolean }) {
  const season = showSeason ? seasonText(run) : '';
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ring-1 ${STYLES[run.status]}`}
    >
      {statusLabel(run.status)}
      {season ? <span className="font-medium normal-case tracking-normal">: {season}</span> : null}
    </span>
  );
}
