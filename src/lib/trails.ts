import regionalFile from '../../data/trails/regional-trails.json';
import { dogFriendlyTrails } from '@/data/dogFriendlyTrails';

export type TrailRegion = 'westchester' | 'fairfield' | 'nyc';

export type TrailListing = {
  id: string;
  slug: string;
  name: string;
  region: TrailRegion;
  county: string;
  state: string;
  town: string;
  address: string;
  latitude: number | null;
  longitude: number | null;
  length: string;
  surface: string | null;
  leash_rule: string;
  parking: string | null;
  water: string | null;
  shade: string | null;
  difficulty: string | null;
  hours: string | null;
  summary: string;
  official_source_url: string | null;
  source_name: string | null;
  additional_sources: string[];
  checked_date: string | null;
  notes: string | null;
};

type RegionalTrailRaw = {
  id: string;
  slug: string;
  name: string;
  region: string;
  county: string;
  state: string;
  town?: string;
  address?: string;
  latitude?: number | null;
  longitude?: number | null;
  length?: string;
  surface?: string | null;
  leash_rule?: string;
  parking?: string | null;
  water?: string | null;
  shade?: string | null;
  difficulty?: string | null;
  hours?: string | null;
  summary?: string;
  official_source_url?: string;
  source_name?: string;
  additional_sources?: string[];
  checked_date?: string;
  notes?: string | null;
};

const file = regionalFile as {
  verified_date: string;
  methodology: string;
  county_policy_urls?: Record<string, string>;
  county_policy_notes?: Record<string, string>;
  trails: RegionalTrailRaw[];
};

export const trailsVerifiedDate = file.verified_date;
export const trailsMethodology = file.methodology;
export const trailCountyPolicyNotes = file.county_policy_notes ?? {};
export const trailCountyPolicyUrls = file.county_policy_urls ?? {};

export const TRAIL_HUB_SLUGS = new Set(['westchester', 'fairfield-county']);

function fromRegional(t: RegionalTrailRaw): TrailListing {
  const region: TrailRegion = t.region === 'fairfield' ? 'fairfield' : 'westchester';
  return {
    id: t.id,
    slug: t.slug,
    name: t.name,
    region,
    county: t.county,
    state: t.state,
    town: t.town ?? t.county,
    address: t.address ?? '',
    latitude: typeof t.latitude === 'number' ? t.latitude : null,
    longitude: typeof t.longitude === 'number' ? t.longitude : null,
    length: t.length ?? 'Not listed',
    surface: t.surface ?? null,
    leash_rule: t.leash_rule ?? 'Confirm leash rules on the official page before you go.',
    parking: t.parking ?? null,
    water: t.water ?? null,
    shade: t.shade ?? null,
    difficulty: t.difficulty ?? null,
    hours: t.hours ?? null,
    summary: t.summary ?? '',
    official_source_url: t.official_source_url ?? null,
    source_name: t.source_name ?? null,
    additional_sources: t.additional_sources ?? [],
    checked_date: t.checked_date ?? null,
    notes: t.notes ?? null,
  };
}

function fromNyc(): TrailListing[] {
  return dogFriendlyTrails.map((t) => ({
    id: t.id,
    slug: t.slug,
    name: t.name,
    region: 'nyc' as const,
    county: 'New York City',
    state: 'NY',
    town: t.location.area,
    address: t.location.address,
    latitude: t.location.coordinates.lat,
    longitude: t.location.coordinates.lng,
    length: t.length,
    surface: null,
    leash_rule: t.leash_rules,
    parking: null,
    water: null,
    shade: null,
    difficulty: t.difficulty,
    hours: null,
    summary: t.description,
    official_source_url: null,
    source_name: null,
    additional_sources: [],
    checked_date: null,
    notes: null,
  }));
}

const regional = file.trails.map(fromRegional);
const nyc = fromNyc();

export const allTrails: TrailListing[] = [...regional, ...nyc];

export function trailsByRegion(region: TrailRegion): TrailListing[] {
  return allTrails.filter((t) => t.region === region);
}

export function getTrail(slug: string): TrailListing | undefined {
  if (TRAIL_HUB_SLUGS.has(slug)) return undefined;
  return allTrails.find((t) => t.slug === slug);
}

export function trailPath(slug: string): string {
  return `/trails/${slug}`;
}

export function trailHubPath(region: 'westchester' | 'fairfield'): string {
  return region === 'westchester' ? '/trails/westchester' : '/trails/fairfield-county';
}

export function formatCheckedDate(iso: string | null): string | null {
  if (!iso) return null;
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}
