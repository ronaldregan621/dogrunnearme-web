// Map filters for the Westchester hub. Pure functions, no data imports.
//
// Rule: a filter only matches a run when the data says yes. A blank field is unknown, never no.
// A feature that only a secondary website mentions is "reported", which does not match a filter
// but is counted so visitors know it may exist.

export type FilterKey = 'free' | 'small' | 'water' | 'shade' | 'fenced';
export type FeatureState = 'yes' | 'no' | 'reported' | 'unknown';

export const FILTERS: { key: FilterKey; label: string; field: string }[] = [
  { key: 'free', label: 'Free (no permit fee)', field: 'permit_cost' },
  { key: 'small', label: 'Small dog area', field: 'small_dog_section' },
  { key: 'water', label: 'Water', field: 'water' },
  { key: 'shade', label: 'Shade', field: 'shade' },
  { key: 'fenced', label: 'Fenced', field: 'fenced' },
];

/** small_dog_section, water, shade, fenced. */
export function classifyAmenity(value: string | null | undefined): FeatureState {
  const v = (value || '').trim();
  if (!v) return 'unknown';
  if (/^yes\b/i.test(v)) return 'yes';
  if (/^no\b/i.test(v)) return 'no';
  if (/\(secondary\)/i.test(v)) return 'reported';
  // Any other detail sentence (for example "bring your own bowl") does not confirm the feature.
  return 'unknown';
}

/**
 * permit_cost. Yes when the data says free, $0, or that the official pages state no fee or permit,
 * and no other required cost appears. No when any fee above $0, a nonresident fee, membership,
 * resident pass, or required parking permit/sticker appears.
 * Do not treat "no permit" / "no membership" sentences as a required permit.
 */
export function classifyFree(permitCost: string | null | undefined): FeatureState {
  const v = (permitCost || '').trim();
  if (!v) return 'unknown';
  if (/^no\b[^.]*\b(fee|permit|membership)\b/i.test(v)) return 'yes';
  if (/non-?resident fee/i.test(v)) return 'no';
  if (/\$\s*(?!0+(?:\.0+)?\b)\d/.test(v)) return 'no';
  if (
    /\b(membership required|permit required|resident pass|parking permit required|parking sticker required)\b/i.test(
      v,
    )
  ) {
    return 'no';
  }
  if (/^free\b/i.test(v) || /\$\s*0+(?:\.0+)?\b/.test(v)) return 'yes';
  if (/\b(permit|membership|pass|sticker)\b/i.test(v) && !/\bno\b/i.test(v)) return 'no';
  return 'unknown';
}

/** True only when the permit/fee field shows a real required fee, membership, pass, or sticker. */
export function requiresPermitOrPass(permitCost: string | null | undefined): boolean {
  return classifyFree(permitCost) === 'no';
}

export function classifyAll(run: {
  permit_cost: string;
  small_dog_section: string;
  water: string;
  shade: string;
  fenced: string;
}): Record<FilterKey, FeatureState> {
  return {
    free: classifyFree(run.permit_cost),
    small: classifyAmenity(run.small_dog_section),
    water: classifyAmenity(run.water),
    shade: classifyAmenity(run.shade),
    fenced: classifyAmenity(run.fenced),
  };
}

/** A run passes when every active filter is a confirmed yes. */
export function passesFilters(features: Record<FilterKey, FeatureState>, active: FilterKey[]): boolean {
  return active.every((k) => features[k] === 'yes');
}
