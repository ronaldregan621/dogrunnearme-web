import type { LucideIcon } from 'lucide-react';
import type { FeatureState, FilterKey } from '@/lib/filters';
import { ICONS } from '@/components/ui/icons';

// One icon and label per filter feature, shared by cards, chips and the run page. Icons come from the
// shared registry so a feature has the same glyph everywhere.
export const FEATURE_META: Record<FilterKey, { label: string; short: string; Icon: LucideIcon }> = {
  free: { label: 'Free (no permit fee)', short: 'Free', Icon: ICONS.free },
  small: { label: 'Small dog area', short: 'Small dog area', Icon: ICONS.small },
  water: { label: 'Water', short: 'Water', Icon: ICONS.water },
  shade: { label: 'Shade', short: 'Shade', Icon: ICONS.shade },
  fenced: { label: 'Fenced', short: 'Fenced', Icon: ICONS.fenced },
};

/** Plain words for a feature state. Unknown is never shown as a no. */
export function featureStateText(key: FilterKey, state: FeatureState): string {
  const name = FEATURE_META[key].short;
  switch (state) {
    case 'yes':
      return key === 'free' ? 'Free, no permit fee listed' : `${name}: yes`;
    case 'no':
      return key === 'free' ? 'A permit fee is listed' : `${name}: no`;
    case 'reported':
      return `${name}: mentioned only by directory sites`;
    default:
      return `${name}: not listed`;
  }
}
