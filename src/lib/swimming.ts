import regionalFile from '../../data/swimming/regional-swimming.json';
import { dogSwimmingSpots } from '@/data/dogSwimmingSpots';

export type SwimRegion = 'westchester' | 'fairfield' | 'nyc';

export type SwimListing = {
  id: string;
  slug: string;
  name: string;
  region: SwimRegion;
  county: string;
  state: string;
  town: string;
  address: string;
  latitude: number | null;
  longitude: number | null;
  type: string;
  seasonal_dates: string | null;
  leash_rules: string;
  resident_or_permit: string | null;
  parking: string | null;
  water_access: string | null;
  water_quality: string | null;
  rules: string;
  summary: string;
  official_source_url: string | null;
  source_name: string | null;
  additional_sources: string[];
  checked_date: string | null;
  notes: string | null;
};

type RegionalSwimRaw = {
  id: string;
  slug: string;
  name: string;
  county: string;
  region: string;
  town?: string;
  state: string;
  address?: string;
  type?: string;
  seasonal_dates?: string;
  leash_rules?: string;
  resident_or_permit?: string;
  parking?: string;
  water_access?: string;
  rules?: string;
  official_source_url?: string;
  source_name?: string;
  additional_sources?: string[];
  checked_date?: string;
  summary?: string;
  latitude?: number | null;
  longitude?: number | null;
  notes?: string | null;
};

const file = regionalFile as {
  verified_date: string;
  methodology: string;
  note?: string;
  spots: RegionalSwimRaw[];
};

export const swimmingVerifiedDate = file.verified_date;
export const swimmingMethodology = file.methodology;
export const swimmingNote = file.note ?? '';

export const SWIM_HUB_SLUGS = new Set(['westchester', 'fairfield-county']);

function fromRegional(s: RegionalSwimRaw): SwimListing {
  const region: SwimRegion = s.region === 'fairfield' ? 'fairfield' : 'westchester';
  return {
    id: s.id,
    slug: s.slug,
    name: s.name,
    region,
    county: s.county,
    state: s.state,
    town: s.town ?? s.county,
    address: s.address ?? '',
    latitude: typeof s.latitude === 'number' ? s.latitude : null,
    longitude: typeof s.longitude === 'number' ? s.longitude : null,
    type: s.type ?? 'Beach',
    seasonal_dates: s.seasonal_dates ?? null,
    leash_rules: s.leash_rules ?? 'Confirm leash rules on the official page before you go.',
    resident_or_permit: s.resident_or_permit ?? null,
    parking: s.parking ?? null,
    water_access: s.water_access ?? null,
    water_quality: null,
    rules: s.rules ?? '',
    summary: s.summary ?? '',
    official_source_url: s.official_source_url ?? null,
    source_name: s.source_name ?? null,
    additional_sources: s.additional_sources ?? [],
    checked_date: s.checked_date ?? null,
    notes: s.notes ?? null,
  };
}

function fromNyc(): SwimListing[] {
  return dogSwimmingSpots.map((s) => ({
    id: s.id,
    slug: s.slug,
    name: s.name,
    region: 'nyc' as const,
    county: 'New York City',
    state: 'NY',
    town: s.location.area,
    address: s.location.address,
    latitude: s.location.coordinates.lat,
    longitude: s.location.coordinates.lng,
    type: s.type,
    seasonal_dates: null,
    leash_rules: s.rules,
    resident_or_permit: null,
    parking: null,
    water_access: s.description,
    water_quality: s.water_quality,
    rules: s.rules,
    summary: s.description,
    official_source_url: null,
    source_name: null,
    additional_sources: [],
    checked_date: null,
    notes: null,
  }));
}

const regional = file.spots.map(fromRegional);
const nyc = fromNyc();

export const allSwimSpots: SwimListing[] = [...regional, ...nyc];

export function swimByRegion(region: SwimRegion): SwimListing[] {
  return allSwimSpots.filter((s) => s.region === region);
}

export function getSwimSpot(slug: string): SwimListing | undefined {
  if (SWIM_HUB_SLUGS.has(slug)) return undefined;
  return allSwimSpots.find((s) => s.slug === slug);
}

export function swimPath(slug: string): string {
  return `/swimming/${slug}`;
}

export function swimHubPath(region: 'westchester' | 'fairfield'): string {
  return region === 'westchester' ? '/swimming/westchester' : '/swimming/fairfield-county';
}

export function formatSwimCheckedDate(iso: string | null): string | null {
  if (!iso) return null;
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}
