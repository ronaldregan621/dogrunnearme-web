import { ArrowRight, Clock, MapPin, Navigation } from 'lucide-react';
import Link from 'next/link';
import type { RunWithSlugs } from '@/lib/westchester';
import { firstSentence, formatMiles, isRecommendable, showableRating, typeLabel } from '@/lib/westchester';
import { classifyAll, type FilterKey } from '@/lib/filters';
import { cn } from '@/lib/cn';
import PhotoPlaceholder from '@/components/ui/PhotoPlaceholder';
import Rating from '@/components/ui/Rating';
import StatusBadge from './StatusBadge';
import { FEATURE_META, featureStateText } from './features';

const BADGE_ORDER: FilterKey[] = ['free', 'small', 'fenced', 'water', 'shade'];
const ICON_ROW: FilterKey[] = ['water', 'shade', 'fenced'];

export default function RunCard({
  run,
  miles,
  showTown = true,
  headingLevel = 3,
  className,
}: {
  run: RunWithSlugs;
  miles?: number;
  showTown?: boolean;
  headingLevel?: 2 | 3;
  className?: string;
}) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  const features = classifyAll(run);
  const confirmed = BADGE_ORDER.filter((k) => features[k] === 'yes');
  const showStatus = run.status !== 'open';
  const slots = showStatus ? 1 : 2;
  const shownBadges = confirmed.slice(0, slots);
  const extra = confirmed.length - shownBadges.length;
  const rating = isRecommendable(run) ? showableRating(run) : null;
  const hours = run.hours ? firstSentence(run.hours) : 'Hours not listed';

  return (
    <article
      className={cn(
        'group motion-lift relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white shadow-2',
        'transition-[transform,box-shadow,border-color] duration-[250ms] ease-out-expo',
        'hover:-translate-y-1 hover:shadow-3 focus-within:-translate-y-1 focus-within:border-pine-300 focus-within:shadow-3',
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <div className="motion-zoom h-full w-full transition-transform duration-[250ms] ease-out-expo group-hover:scale-[1.04]">
          <PhotoPlaceholder seed={run.id} label={`Illustration of a dog run. We do not have a photo of ${run.name} yet.`} />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-pine-900/15 to-transparent" />
        <div className="absolute left-3 top-3 flex max-w-[75%] flex-wrap gap-1.5">
          {showStatus ? <StatusBadge run={run} className="shadow-1" /> : null}
          {shownBadges.map((k) => {
            const { Icon, short } = FEATURE_META[k];
            return (
              <span
                key={k}
                className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold leading-none text-pine-800 shadow-1 backdrop-blur-sm"
              >
                <Icon className="h-3.5 w-3.5 text-pine-600" strokeWidth={2} aria-hidden="true" />
                {short}
              </span>
            );
          })}
          {extra > 0 ? (
            <span className="inline-flex items-center rounded-full bg-white/95 px-2 py-1 text-xs font-semibold leading-none text-ink-700 shadow-1">
              +{extra}
              <span className="sr-only"> more confirmed features</span>
            </span>
          ) : null}
        </div>
        {typeof miles === 'number' ? (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-pine-800/90 px-2.5 py-1 text-xs font-semibold leading-none text-white shadow-1 backdrop-blur-sm">
            <Navigation className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
            <span className="tabular">{formatMiles(miles)}</span>
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-500">{typeLabel(run.type)}</p>
        <Heading className="text-h3 mt-1.5 text-ink-900">
          <Link
            href={run.path}
            className="rounded-sm after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:outline-none"
          >
            {run.name}
          </Link>
        </Heading>
        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-ink-500">
          <MapPin className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          {showTown ? `${run.town}, NY` : run.city_state_zip}
        </p>

        {rating ? <Rating value={rating.rating} count={rating.count} size="sm" className="mt-3" /> : null}

        <p className="mt-3 flex items-start gap-1.5 text-sm text-ink-700">
          <Clock className="mt-0.5 h-4 w-4 shrink-0 text-pine-500" strokeWidth={1.75} aria-hidden="true" />
          <span className="line-clamp-2">{hours}</span>
        </p>

        <div className="mt-auto pt-4">
        <div className="flex items-center justify-between gap-3 border-t border-line pt-4">
          <ul className="flex items-center gap-1.5" aria-label="Amenities">
            {ICON_ROW.map((k) => {
              const { Icon } = FEATURE_META[k];
              const state = features[k];
              const text = featureStateText(k, state);
              return (
                <li
                  key={k}
                  title={text}
                  className={cn(
                    'grid h-8 w-8 place-items-center rounded-full',
                    state === 'yes' ? 'bg-pine-50 text-pine-600' : 'bg-cream text-ink-500/60',
                  )}
                >
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                  <span className="sr-only">{text}</span>
                </li>
              );
            })}
          </ul>
          <span aria-hidden="true" className="inline-flex items-center gap-1 text-sm font-semibold text-pine-700">
            View details
            <ArrowRight
              className="h-4 w-4 transition-transform duration-[250ms] ease-out-expo group-hover:translate-x-1"
              strokeWidth={2}
            />
          </span>
        </div>
        </div>
      </div>
    </article>
  );
}
