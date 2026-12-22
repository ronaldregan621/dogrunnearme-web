import { ArrowUpRight, Link as LinkGlyph, GlassWater, Package, Target, type LucideIcon } from 'lucide-react';
import affiliate from '../../../data/affiliate.json';
import { cn } from '@/lib/cn';
import { buttonClass } from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import { IconTile } from '@/components/ui/FeatureBadge';
import { OutboundTrackedLink } from '@/components/analytics/TrackedLinks';

// Generic gear picks from data/affiliate.json. An item whose url does not start with https:// is a placeholder
// and renders as plain text with no link. The disclosure line always shows, under the heading and above the picks.
interface GearItem {
  id: string;
  name: string;
  why: string;
  retailer: string;
  url: string;
}

const file = affiliate as unknown as { disclosure: string; items: GearItem[] };
export const GEAR_DISCLOSURE = file.disclosure;
const items = file.items.slice(0, 4);

// Dog means "small dog area" elsewhere, so the leash gets its own glyph.
const GEAR_ICONS: Record<string, LucideIcon> = {
  leash: LinkGlyph,
  'water-bottle': GlassWater,
  'waste-bags': Package,
  'ball-launcher': Target,
};

export function isLiveAffiliateUrl(url: string): boolean {
  return /^https:\/\//.test(url);
}

export default function GearBlock({ headingId = 'gear-heading', className }: { headingId?: string; className?: string }) {
  return (
    <section aria-labelledby={headingId} data-gear-block className={cn('rounded-xl border border-line bg-white p-6 shadow-2 md:p-8', className)}>
      <p className="eyebrow">Before you go</p>
      <h2 id={headingId} className="text-h2 mt-2">
        Gear to bring to the dog run
      </h2>
      <p data-affiliate-disclosure className="mt-2 text-sm text-ink-500">
        {GEAR_DISCLOSURE}
      </p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((g) => {
          const Glyph = GEAR_ICONS[g.id] || Package;
          const live = isLiveAffiliateUrl(g.url);
          return (
            <li key={g.id} className="icon-row flex flex-col rounded-lg bg-cream p-5 ring-1 ring-inset ring-line">
              <IconTile icon={Glyph} tone="white" size="lg" />
              <p className="mt-4 font-semibold leading-snug text-ink-900">{g.name}</p>
              <p className="mt-1.5 text-sm text-ink-700">{g.why}</p>
              {live ? (
                <div className="mt-auto pt-4">
                  <OutboundTrackedLink
                    href={g.url}
                    destination={g.url}
                    placement={`affiliate_${g.id}`}
                    rel="sponsored nofollow noopener"
                    target="_blank"
                    data-affiliate-link
                    className={buttonClass('outline', 'sm', 'w-full')}
                  >
                    See price
                    <Icon icon={ArrowUpRight} size={16} />
                    <span className="sr-only"> for {g.name} (opens {g.retailer} in a new tab)</span>
                  </OutboundTrackedLink>
                  <p className="mt-2 text-center text-xs text-ink-500">At {g.retailer}</p>
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
