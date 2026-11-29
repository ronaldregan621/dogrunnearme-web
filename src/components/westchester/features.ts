import { BadgeDollarSign, Dog, Droplets, Fence, Trees, type LucideIcon } from 'lucide-react';
import type { FeatureState, FilterKey } from '@/lib/filters';

// One icon and label per filter feature, shared by cards, chips and the run page.
export const FEATURE_META: Record<FilterKey, { label: string; short: string; Icon: LucideIcon }> = {
  free: { label: 'Free (no permit fee)', short: 'Free', Icon: BadgeDollarSign },
  small: { label: 'Small dog area', short: 'Small dog area', Icon: Dog },
  water: { label: 'Water', short: 'Water', Icon: Droplets },
  shade: { label: 'Shade', short: 'Shade', Icon: Trees },
  fenced: { label: 'Fenced', short: 'Fenced', Icon: Fence },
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
