// Unified directory listings for /parks.
// Westchester comes from data/westchester/westchester_dog_runs.json via westchester.ts (no duplicate dataset).
// Fairfield comes from data/fairfield/dog_parks.json.
// NYC comes from src/data/dogParks.ts with features mapped only when the NYC record supports them.

import { dogParks } from '@/data/dogParks';
import type { DogPark } from '@/types/dogPark';
import {
  fairfieldFeatures,
  fairfieldListedParks,
  fairfieldOpenParks,
  fairfieldParks,
  fairfieldStatusLabel,
  fairfieldTypeLabel,
  type FairfieldPark,
} from './fairfield';
import { classifyAmenity, classifyFree, requiresPermitOrPass, type FeatureState, type FilterKey } from './filters';
import {
  cleanText,
  displayHours,
  listedRuns,
  recommendableRuns,
  statusLabel,
  toMapRun,
  typeLabel,
  type MapRun,
  type RunWithSlugs,
} from './westchester';

export type DirectoryArea = 'westchester' | 'fairfield' | 'nyc';

export interface DirectoryPark {
  id: string;
  name: string;
  area: DirectoryArea;
  areaLabel: string;
  town: string;
  path: string;
  address: string;
  lat: number | null;
  lng: number | null;
  status: string;
  statusLabel: string;
  typeLabel: string;
  hours: string;
  access: string;
  permitCost: string;
  features: Record<FilterKey, FeatureState>;
  /** Included in main list and public counts (excludes Westchester uncertain and Fairfield uncertain). */
  inMainList: boolean;
  /** Eligible for near me ranking. */
  nearMeEligible: boolean;
  state: string;
}

const AREA_LABEL: Record<DirectoryArea, string> = {
  westchester: 'Westchester County, NY',
  fairfield: 'Fairfield County, CT',
  nyc: 'New York City',
};

/** Full hours for detail contexts; ranges use "to", not en dashes. */
export function directoryHoursFull(raw: string): string {
  return displayHours(raw) || cleanText(raw).trim();
}

/** Short hours line for directory cards. */
export function directoryHoursCard(raw: string): string {
  const full = directoryHoursFull(raw);
  if (!full) return '';
  if (full.length <= 64) return full;
  const cut = full.slice(0, 61).replace(/\s+\S*$/, '');
  return `${cut}…`;
}

function fromWestchester(r: RunWithSlugs): DirectoryPark {
  const map = toMapRun(r);
  const hoursRaw = (r.hours || '').trim();
  return {
    id: `wc-${r.id}`,
    name: r.name,
    area: 'westchester',
    areaLabel: AREA_LABEL.westchester,
    town: r.town,
    path: r.path,
    address: cleanText([r.address, r.city_state_zip].filter(Boolean).join(', ')),
    lat: r.latitude,
    lng: r.longitude,
    status: r.status,
    statusLabel: statusLabel(r.status),
    typeLabel: typeLabel(r.type),
    hours: directoryHoursCard(hoursRaw),
    access: cleanText((r.access || '').trim()),
    permitCost: cleanText((r.permit_cost || '').trim()),
    features: map.features,
    inMainList: r.status !== 'uncertain',
    nearMeEligible: r.status === 'open' || r.status === 'seasonal_currently_open',
    state: 'NY',
  };
}

function fromFairfield(p: FairfieldPark): DirectoryPark {
  const hoursRaw = cleanText((p.hours || '').trim());
  return {
    id: `ff-${p.id}`,
    name: p.name,
    area: 'fairfield',
    areaLabel: AREA_LABEL.fairfield,
    town: p.town,
    path: p.path,
    address: cleanText(p.address),
    lat: p.latitude,
    lng: p.longitude,
    status: p.status,
    statusLabel: fairfieldStatusLabel(p.status),
    typeLabel: fairfieldTypeLabel(p.type),
    hours: directoryHoursCard(hoursRaw),
    access: cleanText((p.access || '').trim()),
    permitCost: cleanText((p.permit_cost || '').trim()),
    features: fairfieldFeatures(p),
    inMainList: p.status !== 'uncertain',
    nearMeEligible: p.status === 'open',
    state: 'CT',
  };
}

/** NYC amenity flags are booleans. Only treat true as confirmed yes; false stays unknown, not no. */
function nycFeatures(p: DogPark): Record<FilterKey, FeatureState> {
  const free: FeatureState = 'yes';
  const small: FeatureState = p.features.separateAreas || p.safety.separateSmallDogArea ? 'yes' : 'unknown';
  const water: FeatureState = p.features.waterFountain ? 'yes' : 'unknown';
  const shade: FeatureState = p.features.shade ? 'yes' : 'unknown';
  const offLeash = p.listingKind === 'off_leash_area';
  const fenced: FeatureState = offLeash ? 'no' : p.listingKind === 'dog_run' ? 'yes' : 'unknown';
  return { free, small, water, shade, fenced };
}

function nycHours(p: DogPark): string {
  const open = (p.hours.open || '').trim();
  const close = (p.hours.close || '').trim();
  if (!open) return '';
  if (!close) return open;
  if (/during/i.test(open) || /until/i.test(open)) return open;
  return `${open} to ${close}`;
}

function fromNyc(p: DogPark): DirectoryPark {
  const kind = p.listingKind === 'off_leash_area' ? 'Designated off leash area' : 'Dog run';
  return {
    id: `nyc-${p.id}`,
    name: p.name,
    area: 'nyc',
    areaLabel: AREA_LABEL.nyc,
    town: p.location.borough,
    path: `/park/${p.slug}`,
    address: cleanText(p.location.address),
    lat: p.location.coordinates?.lat ?? null,
    lng: p.location.coordinates?.lng ?? null,
    status: p.status,
    statusLabel: p.status === 'open' ? 'Open' : p.status === 'maintenance' ? 'Maintenance' : 'Closed',
    typeLabel: kind,
    hours: nycHours(p),
    access: '',
    permitCost:
      p.listingKind === 'off_leash_area'
        ? 'No dog park permit fee is listed. Carry proof of dog license and rabies vaccination. Off leash only in designated areas at the posted times.'
        : 'No dog park permit fee is listed for these NYC area dog runs. Carry proof of dog license and rabies vaccination.',
    features: nycFeatures(p),
    inMainList: true,
    nearMeEligible: p.status === 'open',
    state: 'NY',
  };
}

function sortDirectory(a: DirectoryPark, b: DirectoryPark): number {
  const areaOrder: Record<DirectoryArea, number> = { westchester: 0, fairfield: 1, nyc: 2 };
  const d = areaOrder[a.area] - areaOrder[b.area];
  if (d !== 0) return d;
  const statusRank = (s: string) => {
    if (s === 'open' || s === 'seasonal_currently_open') return 0;
    if (s === 'uncertain') return 2;
    if (s === 'closed' || s === 'maintenance') return 3;
    return 1;
  };
  const sd = statusRank(a.status) - statusRank(b.status);
  if (sd !== 0) return sd;
  return a.name.localeCompare(b.name);
}

export const allDirectoryParks: DirectoryPark[] = [
  ...listedRuns.map(fromWestchester),
  // Include Fairfield uncertain so it can appear with a clear label when we choose to show it.
  ...fairfieldParks.map(fromFairfield),
  ...dogParks.map(fromNyc),
].sort(sortDirectory);

export const mainDirectoryParks = allDirectoryParks.filter((p) => p.inMainList);

export const directoryCounts = {
  westchester: listedRuns.length,
  westchesterOpen: recommendableRuns.length,
  fairfield: fairfieldListedParks.length,
  fairfieldOpen: fairfieldOpenParks.length,
  fairfieldUncertain: fairfieldParks.filter((p) => p.status === 'uncertain').length,
  nyc: dogParks.length,
  totalMain: mainDirectoryParks.length,
};

export function directoryTowns(area?: DirectoryArea): string[] {
  const src = area ? mainDirectoryParks.filter((p) => p.area === area) : mainDirectoryParks;
  return Array.from(new Set(src.map((p) => p.town))).sort((a, b) => a.localeCompare(b));
}

export function toDirectoryMapRun(p: DirectoryPark): MapRun | null {
  if (p.lat == null || p.lng == null) return null;
  return {
    id: p.id,
    name: p.name,
    town: p.town,
    path: p.path,
    lat: p.lat,
    lng: p.lng,
    status: p.status === 'seasonal_currently_open' ? 'seasonal_currently_open' : p.status === 'closed' ? 'closed' : p.status === 'uncertain' ? 'uncertain' : 'open',
    statusText: p.statusLabel,
    typeText: p.typeLabel,
    features: p.features,
    photo: null,
    state: p.state,
  };
}

export function nearMeMapRuns(): MapRun[] {
  return mainDirectoryParks
    .filter((p) => p.nearMeEligible)
    .map(toDirectoryMapRun)
    .filter((r): r is MapRun => Boolean(r));
}

/** Re-export classifiers used by FAQ copy builders. */
export { classifyAmenity, classifyFree, requiresPermitOrPass };

/** Distinct Westchester towns where permit_cost shows a real required fee, membership, or pass. */
export function westchesterPermitTowns(limit = 5): string[] {
  const towns: string[] = [];
  const seen = new Set<string>();
  for (const r of listedRuns) {
    if (!requiresPermitOrPass(r.permit_cost)) continue;
    if (seen.has(r.town)) continue;
    seen.add(r.town);
    towns.push(r.town);
    if (towns.length >= limit) break;
  }
  return towns;
}
