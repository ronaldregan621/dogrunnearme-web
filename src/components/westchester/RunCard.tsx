import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import type { RunWithSlugs } from '@/lib/westchester';
import { cleanBody, displayHours, formatMiles, isRecommendable, showableRating, typeLabel } from '@/lib/westchester';
import { classifyAll, type FilterKey } from '@/lib/filters';
import { cn } from '@/lib/cn';
import FeatureBadge from '@/components/ui/FeatureBadge';
import Icon from '@/components/ui/Icon';
import { ICONS } from '@/components/ui/icons';
import Rating from '@/components/ui/Rating';
import RunPhoto from './RunPhoto';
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
  const hours = run.hours ? displayHours(run.hours) || 'Hours not listed' : 'Hours not listed';

  return (
    <article
      className={cn(
        'group motion-lift relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white shadow-2',
        'transition-[transform,box-shadow,border-color] duration-[250ms] ease-out-expo',
        'hover:-translate-y-1 hover:shadow-3 focus-within:-translate-y-1 focus-within:border-pine-300 focus-within:shadow-3',
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-pine-100">
        <div className="motion-zoom relative h-full w-full transition-transform duration-[250ms] ease-out-expo group-hover:scale-[1.04]">
          <RunPhoto runId={run.id} runName={run.name} sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" />
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-pine-900/25 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-pine-900/20 to-transparent" />
        <div className="absolute left-3 top-3 flex max-w-[75%] flex-wrap gap-1.5">
          {showStatus ? <StatusBadge run={run} className="shadow-1" /> : null}
          {shownBadges.map((k) => {
            const { Icon: Glyph, short } = FEATURE_META[k];
            return <FeatureBadge key={k} icon={Glyph} label={short} layout="pill" />;
          })}
          {extra > 0 ? (
            <span className="inline-flex h-7 items-center rounded-full bg-white/95 px-2.5 text-xs font-semibold leading-none text-ink-700 shadow-1">
              +{extra}
              <span className="sr-only"> more confirmed features</span>
            </span>
          ) : null}
        </div>
        {typeof miles === 'number' ? (
          <span className="absolute right-3 top-3 inline-flex h-7 items-center gap-1.5 rounded-full bg-pine-800/90 pl-2 pr-2.5 text-xs font-semibold leading-none text-white shadow-1 backdrop-blur-sm">
            <Icon icon={ICONS.directions} size={16} />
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
        <p className="mt-1.5 flex items-start gap-1.5 text-sm text-ink-500">
          <Icon icon={ICONS.address} size={16} firstLine />
          <span className="line-clamp-2">
            {run.address ? cleanBody(run.address) : null}
            {run.address ? (showTown ? ` · ${run.town}` : '') : showTown ? `${run.town}, NY` : run.city_state_zip}
          </span>
        </p>

        {rating ? <Rating value={rating.rating} count={rating.count} size="sm" className="mt-3" /> : null}

        <p className="mt-3 flex items-start gap-1.5 text-sm text-ink-700">
          <Icon icon={ICONS.hours} size={16} firstLine className="text-pine-600" />
          <span className="line-clamp-2">{hours}</span>
        </p>

        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between gap-3 border-t border-line pt-4">
            {/* Above the card link overlay so each tile shows its tooltip and hover. */}
            <ul className="relative z-20 flex items-center gap-2" aria-label="Amenities">
              {ICON_ROW.map((k) => {
                const { Icon: Glyph } = FEATURE_META[k];
                const state = features[k];
                return (
                  <li key={k}>
                    <FeatureBadge icon={Glyph} label={featureStateText(k, state)} state={state} />
                  </li>
                );
              })}
            </ul>
            <span aria-hidden="true" className="inline-flex items-center gap-1 text-sm font-semibold text-pine-700">
              View details
              <Icon
                icon={ArrowRight}
                size={16}
                className="transition-transform duration-[250ms] ease-out-expo group-hover:translate-x-1"
              />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
