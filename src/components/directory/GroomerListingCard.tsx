import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import Icon from '@/components/ui/Icon';
import type { DirectoryPlace } from '@/lib/directoryTypes';
import { cn } from '@/lib/cn';
import { buttonClass } from '@/components/ui/Button';

export default function GroomerListingCard({
  place,
  hoursLabel,
  milesLabel,
  hasDetailPage,
  officialUrl,
  callForAddress = false,
  websiteLabel = 'Shop website',
  className,
}: {
  place: DirectoryPlace;
  hoursLabel: string;
  milesLabel?: string | null;
  hasDetailPage: boolean;
  officialUrl: string;
  callForAddress?: boolean;
  websiteLabel?: string;
  className?: string;
}) {
  return (
    <article
      id={place.slug}
      className={cn('rounded-xl border border-line bg-white p-5 shadow-1', className)}
      data-directory-card={place.slug}
    >
      <div>
        <h3 className="font-display text-xl font-bold text-pine-950">
          {hasDetailPage ? (
            <Link href={place.path} className="hover:underline">
              {place.name}
            </Link>
          ) : (
            place.name
          )}
        </h3>
        <p className="mt-1 text-sm text-ink-600">
          {place.town}, {place.state}
        </p>
        <span className="mt-2 inline-flex rounded-md bg-cream px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-ink-800 ring-1 ring-inset ring-line">
          {hoursLabel}
        </span>
      </div>

      {place.address ? (
        <p className="mt-3 text-sm text-ink-700">{place.address}</p>
      ) : callForAddress ? (
        <p className="mt-3 text-sm text-ink-700">Call for the address.</p>
      ) : null}
      {place.hoursText ? <p className="mt-2 text-sm text-ink-700">{place.hoursText}</p> : null}
      {milesLabel ? <p className="mt-1 text-sm font-semibold text-pine-800">{milesLabel}</p> : null}
      <p className="mt-3 text-ink-700">{place.summary}</p>

      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        {place.phone && place.phoneDigits ? (
          <a href={`tel:+1${place.phoneDigits.replace(/\D/g, '')}`} className={buttonClass('accent', 'sm')}>
            <Icon icon={Phone} size={20} />
            Call {place.phone}
          </a>
        ) : null}
        {hasDetailPage ? (
          <Link href={place.path} className={buttonClass('outline', 'sm')}>
            Details
            <Icon icon={ArrowRight} size={16} />
          </Link>
        ) : (
          <a
            href={officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass('outline', 'sm')}
          >
            {websiteLabel}
            <Icon icon={ArrowRight} size={16} />
          </a>
        )}
      </div>
    </article>
  );
}
