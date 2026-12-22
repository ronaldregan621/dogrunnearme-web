import { ExternalLink } from 'lucide-react';
import Icon from '@/components/ui/Icon';
import { IconTile } from '@/components/ui/FeatureBadge';
import { ICONS } from '@/components/ui/icons';
import { formatMiles } from '@/lib/westchester';
import {
  NEARBY_RADIUS_MILES,
  NEARBY_SOURCE_LABEL,
  NEARBY_SOURCE_URL,
  nearbyForRun,
  nearbyKindLabel,
  nearbyPublicText,
  type NearbyBusiness,
} from '@/lib/nearbyBusinesses';
import { OutboundTrackedLink } from '@/components/analytics/TrackedLinks';

function placeLine(b: NearbyBusiness): string {
  const bits = [b.address, b.town].filter(Boolean).map((x) => nearbyPublicText(String(x)));
  return bits.join(', ');
}

/**
 * Real pet stores and vets near a run, from OpenStreetMap Overpass tags only.
 * Hidden when OSM has no named matches within the stored radius.
 */
export default function NearbyBusinesses({ runId, runName }: { runId: string; runName: string }) {
  const items = nearbyForRun(runId);
  if (items.length === 0) return null;

  const pets = items.filter((b) => b.kind === 'pet_store');
  const vets = items.filter((b) => b.kind === 'veterinary');

  return (
    <section aria-labelledby="nearby-biz-heading" className="rounded-xl border border-line bg-white p-6 shadow-2 md:p-8">
      <div className="flex items-start gap-4">
        <IconTile icon={ICONS.address} tone="pine" size="lg" />
        <div className="min-w-0 flex-1">
          <p className="eyebrow">Around the park</p>
          <h2 id="nearby-biz-heading" className="text-h3 mt-1 text-ink-900">
            Nearby pet stores and vets
          </h2>
          <p className="mt-2 text-ink-700">
            Places mapped within about {NEARBY_RADIUS_MILES} miles of {runName}, pulled from {NEARBY_SOURCE_LABEL}. Distances
            are straight line. We do not endorse these businesses; confirm hours on their own site.
          </p>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {[
              { title: 'Pet stores', list: pets },
              { title: 'Veterinary clinics', list: vets },
            ].map(({ title, list }) =>
              list.length === 0 ? null : (
                <div key={title}>
                  <h3 className="text-sm font-bold uppercase tracking-[0.08em] text-ink-500">{title}</h3>
                  <ul className="mt-3 divide-y divide-line">
                    {list.map((b) => (
                      <li key={b.osm_id} className="py-3">
                        <p className="font-semibold text-ink-900">{nearbyPublicText(b.name)}</p>
                        <p className="mt-0.5 text-sm text-ink-500">
                          {nearbyKindLabel(b.kind)}
                          {placeLine(b) ? ` · ${placeLine(b)}` : ''}
                          {' · '}
                          <span className="tabular">{formatMiles(b.miles)}</span>
                        </p>
                        {b.website ? (
                          <OutboundTrackedLink
                            href={b.website}
                            destination={b.website}
                            placement={`nearby_${b.kind}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1 inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-pine-700 underline underline-offset-4 hover:text-pine-900"
                          >
                            Visit website
                            <Icon icon={ExternalLink} size={16} />
                          </OutboundTrackedLink>
                        ) : (
                          <p className="mt-1 text-sm text-ink-500">No website listed in OpenStreetMap.</p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ),
            )}
          </div>

          <p className="mt-5 text-xs text-ink-500">
            Map data ©{' '}
            <OutboundTrackedLink
              href={NEARBY_SOURCE_URL}
              destination={NEARBY_SOURCE_URL}
              placement="nearby_osm_attribution"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
            >
              OpenStreetMap contributors
            </OutboundTrackedLink>
            . Names and websites come from OSM tags, not from paid listings.
          </p>
        </div>
      </div>
    </section>
  );
}
