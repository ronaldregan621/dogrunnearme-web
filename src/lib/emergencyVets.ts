import hospitalsFile from '../../data/emergency-vets/hospitals.json';
import guidanceFile from '../../data/emergency-vets/guidance.json';
import fairfieldZipsFile from '../../data/emergency-vets/fairfield-zips.json';
import townsFile from '../../data/westchester/towns.json';
import zipsFile from '../../data/westchester/zips.json';
import type { DirectoryHoursType, DirectoryMapPlace, DirectoryPlace } from '@/lib/directoryTypes';
import { fitTitle } from '@/lib/seo';

export type EmergencyVet = {
  id: string;
  slug: string;
  name: string;
  aka: string[];
  region: 'westchester' | 'fairfield';
  county: string;
  state: 'NY' | 'CT';
  town: string;
  address: string;
  latitude: number;
  longitude: number;
  phone: string;
  phone_digits: string;
  hours_type: DirectoryHoursType;
  hours_text: string;
  open_24_hours: boolean;
  call_ahead: string;
  services_stated: string[];
  accepts: string | null;
  parking_notes: string | null;
  summary: string;
  official_source_url: string;
  source_name: string;
  additional_sources: string[];
  checked_date: string;
  notes: string | null;
  outside_market_label: string | null;
};

export type SearchCenter = {
  name: string;
  slug: string;
  lat: number;
  lng: number;
  county: 'Westchester' | 'Fairfield' | 'Putnam';
  state: 'NY' | 'CT';
};

type HospitalsFile = {
  verified_date: string;
  methodology: string;
  coord_source: string;
  call_before_driving_notice: string;
  hospitals: Array<{
    id: string;
    slug: string;
    name: string;
    aka?: string[];
    region: string;
    county: string;
    state: string;
    town: string;
    address: string;
    latitude: number;
    longitude: number;
    phone: string;
    phone_digits: string;
    hours_type: string;
    hours_text: string;
    open_24_hours: boolean;
    call_ahead: string;
    services_stated?: string[];
    accepts?: string | null;
    parking_notes?: string | null;
    summary: string;
    official_source_url: string;
    source_name: string;
    additional_sources?: string[];
    checked_date: string;
    notes?: string | null;
    outside_market_label?: string | null;
  }>;
  left_out?: { name: string; address: string | null; phone: string | null; reason: string; source_urls: string[] }[];
  search_centers?: {
    fairfield?: Array<{ name: string; slug: string; lat: number; lng: number; coord_source: string }>;
  };
};

type GuidanceFile = {
  verified_date: string;
  when_to_go: {
    title: string;
    intro: string;
    source_name: string;
    source_urls: string[];
    checked_date: string;
    go_now_signs: string[];
    what_to_bring: string[];
    what_not_to_do: string[];
  };
  poison_hotlines: Array<{
    name: string;
    phone: string;
    phone_digits: string;
    hours: string;
    fee_text: string;
    notes: string | null;
    official_source_url: string;
    source_name: string;
    checked_date: string;
  }>;
};

const file = hospitalsFile as unknown as HospitalsFile;
const guidance = guidanceFile as unknown as GuidanceFile;

export const emergencyVetsVerifiedDate = file.verified_date;
export const emergencyVetsMethodology = file.methodology;
export const emergencyVetsCoordSource = file.coord_source;
export const callBeforeDrivingNotice = file.call_before_driving_notice;
export const emergencyVetsLeftOut = file.left_out ?? [];
export const emergencyGuidance = guidance;
export const emergencyGuidanceVerifiedDate = guidance.verified_date;

export const EMERGENCY_VET_HUB_SLUGS = new Set(['westchester', 'fairfield-county']);

function normalizeHoursType(raw: string): DirectoryHoursType {
  if (raw === 'open_24' || raw === 'limited' || raw === 'urgent_care' || raw === 'unknown') return raw;
  return 'unknown';
}

export const allEmergencyVets: EmergencyVet[] = file.hospitals.map((h) => ({
  id: h.id,
  slug: h.slug,
  name: h.name,
  aka: h.aka ?? [],
  region: h.region === 'fairfield' ? 'fairfield' : 'westchester',
  county: h.county,
  state: h.state === 'CT' ? 'CT' : 'NY',
  town: h.town,
  address: h.address,
  latitude: h.latitude,
  longitude: h.longitude,
  phone: h.phone,
  phone_digits: h.phone_digits,
  hours_type: normalizeHoursType(h.hours_type),
  hours_text: h.hours_text,
  open_24_hours: Boolean(h.open_24_hours),
  call_ahead: h.call_ahead,
  services_stated: h.services_stated ?? [],
  accepts: h.accepts ?? null,
  parking_notes: h.parking_notes ?? null,
  summary: h.summary,
  official_source_url: h.official_source_url,
  source_name: h.source_name,
  additional_sources: h.additional_sources ?? [],
  checked_date: h.checked_date,
  notes: h.notes ?? null,
  outside_market_label: h.outside_market_label ?? null,
}));

/** Open 24 first, then name. Outside-market hospitals stay in the list but sort after in-county when tied. */
export function sortEmergencyVets(list: EmergencyVet[]): EmergencyVet[] {
  return [...list].sort((a, b) => {
    if (a.open_24_hours !== b.open_24_hours) return a.open_24_hours ? -1 : 1;
    if (Boolean(a.outside_market_label) !== Boolean(b.outside_market_label)) {
      return a.outside_market_label ? 1 : -1;
    }
    return a.name.localeCompare(b.name);
  });
}

export function emergencyVetsByRegion(region: 'westchester' | 'fairfield'): EmergencyVet[] {
  return sortEmergencyVets(allEmergencyVets.filter((h) => h.region === region));
}

/** Hospitals physically in Westchester County (excludes Putnam and other nearby labels). */
export function emergencyVetsInWestchesterCounty(): EmergencyVet[] {
  return emergencyVetsByRegion('westchester').filter((h) => !h.outside_market_label);
}

/** Nearby hospitals listed on the Westchester hub but outside the county. */
export function emergencyVetsNearWestchester(): EmergencyVet[] {
  return emergencyVetsByRegion('westchester').filter((h) => Boolean(h.outside_market_label));
}

export function getEmergencyVet(slug: string): EmergencyVet | undefined {
  if (EMERGENCY_VET_HUB_SLUGS.has(slug)) return undefined;
  return allEmergencyVets.find((h) => h.slug === slug);
}

export function emergencyVetPath(slug: string): string {
  return `/emergency-vets/${slug}`;
}

export function emergencyVetHubPath(region: 'westchester' | 'fairfield'): string {
  return region === 'westchester' ? '/emergency-vets/westchester' : '/emergency-vets/fairfield-county';
}

export function formatEmergencyDate(iso: string | null | undefined): string | null {
  if (!iso) return null;
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

export function hoursStatusLabel(h: EmergencyVet): string {
  if (h.open_24_hours) return 'Open 24 hours';
  if (h.hours_type === 'urgent_care') return 'Urgent care';
  if (h.hours_type === 'limited') return 'Limited emergency hours';
  return 'Confirm hours';
}

export function toDirectoryPlace(h: EmergencyVet): DirectoryPlace {
  return {
    id: h.id,
    slug: h.slug,
    name: h.name,
    region: h.region,
    county: h.county,
    state: h.state,
    town: h.town,
    address: h.address,
    lat: h.latitude,
    lng: h.longitude,
    phone: h.phone,
    phoneDigits: h.phone_digits,
    hoursType: h.hours_type,
    hoursText: h.hours_text,
    open24Hours: h.open_24_hours,
    path: emergencyVetPath(h.slug),
    summary: h.summary,
    outsideMarketLabel: h.outside_market_label,
  };
}

export function toMapPlace(h: EmergencyVet): DirectoryMapPlace {
  return {
    ...toDirectoryPlace(h),
    statusText: hoursStatusLabel(h),
  };
}

export const emergencyMapPlaces: DirectoryMapPlace[] = sortEmergencyVets(allEmergencyVets).map(toMapPlace);

const westchesterTowns = (townsFile as { towns: Array<{ name: string; slug: string; lat: number; lng: number }> }).towns;

const fairfieldCenters = (file.search_centers?.fairfield ?? []).map((c) => ({
  name: c.name,
  slug: c.slug,
  lat: c.lat,
  lng: c.lng,
  county: 'Fairfield' as const,
  state: 'CT' as const,
}));

export const emergencySearchCenters: SearchCenter[] = [
  ...westchesterTowns.map((t) => ({
    name: t.name,
    slug: t.slug,
    lat: t.lat,
    lng: t.lng,
    county: 'Westchester' as const,
    state: 'NY' as const,
  })),
  ...fairfieldCenters,
  {
    name: 'Brewster',
    slug: 'brewster',
    lat: 41.3943918,
    lng: -73.6170896,
    county: 'Putnam',
    state: 'NY',
  },
];

type WestchesterZipRow = {
  zip: string;
  place?: string;
  towns: string[];
  place_lat?: number;
  place_lng?: number;
};

type FairfieldZipRow = {
  zip: string;
  place: string;
  town_slug: string;
  lat: number;
  lng: number;
};

const westchesterZipRows = ((zipsFile as { zips: WestchesterZipRow[] }).zips ?? []) as WestchesterZipRow[];
const fairfieldZipRows = ((fairfieldZipsFile as { zips: FairfieldZipRow[] }).zips ?? []) as FairfieldZipRow[];

/** Resolve a town name or ZIP (Westchester or Fairfield County) to a search center. */
export function resolveEmergencySearchQuery(query: string): SearchCenter | null {
  const raw = query.trim();
  if (!raw) return null;

  if (/^\d{5}(-\d{4})?$/.test(raw)) {
    const zip = raw.slice(0, 5);

    const fairfield = fairfieldZipRows.find((z) => z.zip === zip);
    if (fairfield) {
      return {
        name: `${fairfield.place} (${fairfield.zip})`,
        slug: `zip-${fairfield.zip}`,
        lat: fairfield.lat,
        lng: fairfield.lng,
        county: 'Fairfield',
        state: 'CT',
      };
    }

    const row = westchesterZipRows.find((z) => z.zip === zip);
    if (!row) return null;
    if (typeof row.place_lat === 'number' && typeof row.place_lng === 'number') {
      return {
        name: row.place ? `${row.place} (${row.zip})` : `ZIP ${row.zip}`,
        slug: `zip-${row.zip}`,
        lat: row.place_lat,
        lng: row.place_lng,
        county: 'Westchester',
        state: 'NY',
      };
    }
    const townSlug = row.towns?.[0];
    if (!townSlug) return null;
    const center = emergencySearchCenters.find((c) => c.slug === townSlug);
    if (!center) return null;
    return {
      ...center,
      name: row.place ? `${row.place} (${row.zip})` : center.name,
      slug: `zip-${row.zip}`,
    };
  }

  const q = raw.toLowerCase();
  const exact = emergencySearchCenters.find(
    (c) => c.name.toLowerCase() === q || c.slug === q || c.slug === q.replace(/\s+/g, '-'),
  );
  if (exact) return exact;

  const partial = emergencySearchCenters.find(
    (c) => c.name.toLowerCase().startsWith(q) || c.slug.startsWith(q.replace(/\s+/g, '-')),
  );
  return partial ?? null;
}

/** Natural detail page titles. Avoids town doubling and "Emergency Vet" doubling for VEG. */
export function emergencyVetDetailTitle(h: EmergencyVet): string {
  const open = h.open_24_hours;
  const cores: string[] = [];

  switch (h.slug) {
    case 'veg-white-plains':
      cores.push('VEG White Plains: Open 24 Hours Daily', 'VEG White Plains 24 Hour Hospital');
      break;
    case 'veg-greenwich':
      cores.push('VEG Greenwich: 24 Hour Animal Hospital', 'VEG Greenwich Cos Cob: Open 24 Hours');
      break;
    case 'vsec-mamaroneck':
      cores.push('VSEC Mamaroneck: 24 Hour Emergency Vet', 'VSEC Mamaroneck 24 Hour Vet');
      break;
    case 'animal-specialty-center-yonkers':
      cores.push('Animal Specialty Center: 24 Hour Vet', 'ASC Yonkers: 24 Hour Emergency Vet');
      break;
    case 'guardian-veterinary-specialists-brewster':
      cores.push('Guardian Brewster: 24 Hour Emergency Vet', 'Guardian Brewster 24 Hour Vet');
      break;
    case 'medvet-norwalk':
      cores.push('MedVet Norwalk: 24 Hour Emergency Vet', 'MedVet Norwalk 24 Hour Vet');
      break;
    case 'vca-veterinary-referral-and-emergency-center-norwalk':
      cores.push('VCA Norwalk: 24 Hour Emergency Care', 'VCA Norwalk: 24 Hour Emergency Vet CT');
      break;
    case 'cornell-university-veterinary-specialists-stamford':
      cores.push('CUVS Stamford: 24 Hour Emergency Vet', 'CUVS Stamford 24 Hour Vet');
      break;
    case 'newtown-veterinary-specialists':
      cores.push('Newtown Vet Specialists: 24 Hour ER', 'Newtown Veterinary Specialists 24 Hour');
      break;
    case 'vca-shoreline-shelton':
      cores.push('VCA Shoreline: 24 Hour Emergency Vet', 'VCA Shoreline Shelton 24 Hour Vet');
      break;
    default: {
      const short = h.name.length > 28 ? h.name.slice(0, 28).trim() : h.name;
      cores.push(
        open ? `${short}: 24 Hour Emergency Vet` : `${short}: Emergency Vet ${h.state}`,
        `Emergency Vet ${h.town} ${h.state}`,
      );
    }
  }

  return fitTitle(cores);
}

export function googleMapsDirectionsUrl(h: EmergencyVet): string {
  const q = encodeURIComponent(h.address);
  return `https://www.google.com/maps/dir/?api=1&destination=${q}`;
}

export function telHref(digits: string): string {
  return `tel:+1${digits.replace(/\D/g, '')}`;
}
