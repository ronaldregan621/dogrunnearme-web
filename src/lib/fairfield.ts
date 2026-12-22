// Fairfield County CT dog parks. Source of truth: data/fairfield/dog_parks.json.
// Official town pages only. Unknown fields stay blank.

import parksFile from '../../data/fairfield/dog_parks.json';
import { classifyAll, type FeatureState, type FilterKey } from './filters';
import { slugify } from './westchester';

export type FairfieldStatus = 'open' | 'closed' | 'uncertain';
export type FairfieldType = 'fenced_dog_park' | 'unfenced_off_leash_area';

export interface FairfieldPark {
  id: string;
  slug: string;
  name: string;
  town: string;
  townSlug: string;
  path: string;
  address: string;
  latitude: number | null;
  longitude: number | null;
  coordinate_source: string;
  type: FairfieldType;
  status: FairfieldStatus;
  hours: string;
  access: string;
  permit_cost: string;
  resident_rules: string;
  size: string;
  small_dog_section: string;
  water: string;
  shade: string;
  parking: string;
  fenced: string;
  rules_summary: string;
  summary: string;
  official_source_url: string;
  source_name: string;
  additional_sources: string[];
  checked_date: string;
  notes: string;
}

interface RawPark {
  id: string;
  slug: string;
  name: string;
  town: string;
  address: string;
  latitude?: number | null;
  longitude?: number | null;
  coordinate_source?: string;
  type: FairfieldType;
  status: FairfieldStatus;
  hours?: string;
  access?: string;
  permit_cost?: string;
  resident_rules?: string;
  size?: string;
  small_dog_section?: string;
  water?: string;
  shade?: string;
  parking?: string;
  fenced?: string;
  rules_summary?: string;
  summary?: string;
  official_source_url: string;
  source_name: string;
  additional_sources?: string[];
  checked_date: string;
  notes?: string;
}

interface OmittedTown {
  town: string;
  reason: string;
}

const file = parksFile as {
  market: string;
  verified_date: string;
  methodology: string;
  county_leash_note: string;
  note: string;
  omitted_towns: OmittedTown[];
  parks: RawPark[];
};

export const fairfieldMarket = file.market;
export const fairfieldVerifiedDate = file.verified_date;
export const fairfieldMethodology = file.methodology;
export const fairfieldNote = file.note;
export const fairfieldLeashNote = file.county_leash_note;
export const fairfieldOmittedTowns = file.omitted_towns;

export function fairfieldParkPath(town: string, slug: string): string {
  return `/fairfield-county/${slugify(town)}/${slug}`;
}

function fromRaw(p: RawPark): FairfieldPark {
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    town: p.town,
    townSlug: slugify(p.town),
    path: fairfieldParkPath(p.town, p.slug),
    address: p.address,
    latitude: typeof p.latitude === 'number' ? p.latitude : null,
    longitude: typeof p.longitude === 'number' ? p.longitude : null,
    coordinate_source: p.coordinate_source ?? '',
    type: p.type,
    status: p.status,
    hours: p.hours ?? '',
    access: p.access ?? '',
    permit_cost: p.permit_cost ?? '',
    resident_rules: p.resident_rules ?? '',
    size: p.size ?? '',
    small_dog_section: p.small_dog_section ?? '',
    water: p.water ?? '',
    shade: p.shade ?? '',
    parking: p.parking ?? '',
    fenced: p.fenced ?? '',
    rules_summary: p.rules_summary ?? '',
    summary: p.summary ?? '',
    official_source_url: p.official_source_url,
    source_name: p.source_name,
    additional_sources: p.additional_sources ?? [],
    checked_date: p.checked_date,
    notes: p.notes ?? '',
  };
}

export const fairfieldParks: FairfieldPark[] = file.parks.map(fromRaw);

/** Parks shown in the main Fairfield list and counts. Uncertain stays labeled or out of open counts. */
export function isFairfieldListed(p: FairfieldPark): boolean {
  return p.status !== 'uncertain';
}

export function isFairfieldOpen(p: FairfieldPark): boolean {
  return p.status === 'open';
}

export const fairfieldListedParks = fairfieldParks.filter(isFairfieldListed);
export const fairfieldOpenParks = fairfieldParks.filter(isFairfieldOpen);

export function getFairfieldPark(townSlug: string, slug: string): FairfieldPark | undefined {
  return fairfieldParks.find((p) => p.townSlug === townSlug && p.slug === slug);
}

export function fairfieldTypeLabel(type: FairfieldType): string {
  switch (type) {
    case 'fenced_dog_park':
      return 'Fenced dog park';
    case 'unfenced_off_leash_area':
      return 'Unfenced off leash area';
  }
}

export function fairfieldStatusLabel(status: FairfieldStatus): string {
  switch (status) {
    case 'open':
      return 'Open';
    case 'closed':
      return 'Closed';
    case 'uncertain':
      return 'Status not confirmed';
  }
}

export function fairfieldFeatures(p: FairfieldPark): Record<FilterKey, FeatureState> {
  return classifyAll({
    permit_cost: p.permit_cost,
    small_dog_section: p.small_dog_section,
    water: p.water,
    shade: p.shade,
    fenced: p.fenced,
  });
}

/** Legacy guide card shape used by the Fairfield hub intro. */
export interface FairfieldRun {
  id: string;
  name: string;
  town: string;
  address: string;
  summary: string;
  status_note: string;
  source_name: string;
  source_url: string;
}

export const fairfieldRuns: FairfieldRun[] = fairfieldParks.map((p) => ({
  id: p.id,
  name: p.name,
  town: p.town,
  address: p.address,
  summary: p.summary,
  status_note: p.status === 'uncertain' ? p.rules_summary || p.notes : p.notes,
  source_name: p.source_name,
  source_url: p.official_source_url,
}));

export const fairfieldTowns = Array.from(new Set(fairfieldParks.map((p) => p.town))).sort((a, b) =>
  a.localeCompare(b),
);
