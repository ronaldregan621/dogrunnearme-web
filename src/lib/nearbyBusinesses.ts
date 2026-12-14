// Nearby pet stores and veterinary clinics for Westchester run pages.
// Source: data/westchester/nearby-businesses.json from OpenStreetMap Overpass (shop=pet, amenity=veterinary).
// Never invent a business: if a run has no nearby OSM matches, the section is omitted.

import nearbyFile from '../../data/westchester/nearby-businesses.json';

export type NearbyKind = 'pet_store' | 'veterinary';

export interface NearbyBusiness {
  name: string;
  kind: NearbyKind;
  town: string | null;
  address: string | null;
  website: string | null;
  miles: number;
  osm_id: string;
}

interface NearbyFile {
  source: string;
  source_url: string;
  fetched_note: string;
  radius_miles: number;
  by_run: Record<string, NearbyBusiness[]>;
}

const file = nearbyFile as NearbyFile;

export const NEARBY_SOURCE_LABEL = 'OpenStreetMap';
export const NEARBY_SOURCE_URL = file.source_url;
export const NEARBY_RADIUS_MILES = file.radius_miles;

export function nearbyForRun(runId: string): NearbyBusiness[] {
  return file.by_run[runId] || [];
}

export function nearbyKindLabel(kind: NearbyKind): string {
  return kind === 'pet_store' ? 'Pet store' : 'Veterinary';
}

/** Customer facing OSM text: no spaced hyphens used as dashes. */
export function nearbyPublicText(input: string): string {
  return input
    .replace(/\s+-\s+/g, ', ')
    .replace(/[\u2013\u2014]/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}
