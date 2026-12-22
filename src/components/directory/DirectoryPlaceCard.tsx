import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import Icon from '@/components/ui/Icon';
import type { DirectoryPlace } from '@/lib/directoryTypes';
import { cn } from '@/lib/cn';
import { buttonClass } from '@/components/ui/Button';

function statusClass(open24: boolean): string {
  return open24
    ? 'bg-pine-100 text-pine-900 ring-1 ring-inset ring-pine-200'
    : 'bg-cream text-ink-800 ring-1 ring-inset ring-line';
}

/**
 * Listing card for local directories. Interaction container (call + detail link), so a card shell is intentional.
 * Hours status always sits under the town line so long names do not push it onto a separate wrap beside the title.
 */
export default function DirectoryPlaceCard({
  place,
  hoursLabel,
  milesLabel,
  showCall = true,
  className,
}: {
  place: DirectoryPlace;
  hoursLabel: string;
  milesLabel?: string | null;
  showCall?: boolean;
  className?: string;
}) {
  return (
    <article
      className={cn('rounded-xl border border-line bg-white p-5 shadow-1', className)}
      data-directory-card={place.slug}
    >
      <div>
        <h3 className="font-display text-xl font-bold text-pine-950">
          <Link href={place.path} className="hover:underline">
            {place.name}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-ink-600">
          {place.town}, {place.state}
          {place.outsideMarketLabel ? ` · ${place.outsideMarketLabel}` : ''}
        </p>
        <span
          className={cn(
            'mt-2 inline-flex rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap',
            statusClass(place.open24Hours),
          )}
        >
          {hoursLabel}
        </span>
      </div>

      {place.address ? <p className="mt-3 text-sm text-ink-700">{place.address}</p> : null}
      {milesLabel ? <p className="mt-1 text-sm font-semibold text-pine-800">{milesLabel}</p> : null}
      <p className="mt-3 text-ink-700">{place.summary}</p>

      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        {showCall && place.phone && place.phoneDigits ? (
          <a href={`tel:+1${place.phoneDigits.replace(/\D/g, '')}`} className={buttonClass('accent', 'sm')}>
            <Icon icon={Phone} size={20} />
            Call {place.phone}
          </a>
        ) : null}
        <Link href={place.path} className={buttonClass('outline', 'sm')}>
          Details
          <Icon icon={ArrowRight} size={16} />
        </Link>
      </div>
    </article>
  );
}
