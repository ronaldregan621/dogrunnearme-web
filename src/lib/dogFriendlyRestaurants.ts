import businessesFile from '../../data/dog-friendly-restaurants/businesses.json';
import guidanceFile from '../../data/dog-friendly-restaurants/guidance.json';
import fairfieldZipsFile from '../../data/emergency-vets/fairfield-zips.json';
import townsFile from '../../data/westchester/towns.json';
import zipsFile from '../../data/westchester/zips.json';
import type { DirectoryMapPlace, DirectoryPlace, SearchCenter } from '@/lib/directoryTypes';
import { pickFit } from '@/lib/seo';

export type RestaurantType = 'restaurant' | 'cafe' | 'brewery_bar' | 'brunch';
export type RestaurantProofLevel = 'strong' | 'reported';

export type DogFriendlyRestaurant = {
  id: string;
  slug: string;
  name: string;
  aka: string[];
  region: 'westchester' | 'fairfield';
  county: string;
  state: 'NY' | 'CT';
  town: string;
  address: string | null;
  latitude: number | null;
  longitude: number | null;
  phone: string;
  phone_digits: string;
  types: RestaurantType[];
  proof_level: RestaurantProofLevel;
  where_dogs: string | null;
  seasonal_patio_note: string | null;
  hours_text: string | null;
  services_stated: string[];
  booking_url: string | null;
  price_notes: string | null;
  requirements_stated: string | null;
  summary: string;
  official_source_url: string;
  source_name: string;
  additional_sources: string[];
  website_url: string | null;
  checked_date: string;
  has_detail_page: boolean;
  notes: string | null;
};

type BusinessesFile = {
  verified_date: string;
  methodology: string;
  coord_source: string;
  notice: string;
  businesses: Array<{
    id: string;
    slug: string;
    name: string;
    aka?: string[];
    region: string;
    county: string;
    state: string;
    town: string;
    address?: string | null;
    latitude?: number | null;
    longitude?: number | null;
    phone: string;
    phone_digits: string;
    types: string[];
    proof_level?: string;
    where_dogs?: string | null;
    seasonal_patio_note?: string | null;
    hours_text?: string | null;
    services_stated?: string[];
    booking_url?: string | null;
    price_notes?: string | null;
    requirements_stated?: string | null;
    summary: string;
    official_source_url: string;
    source_name: string;
    additional_sources?: string[];
    website_url?: string | null;
    checked_date: string;
    has_detail_page?: boolean;
    notes?: string | null;
  }>;
  left_out?: { name: string; address: string | null; phone: string | null; reason: string; source_urls: string[] }[];
  search_centers?: {
    fairfield?: Array<{ name: string; slug: string; lat: number; lng: number; coord_source: string }>;
  };
};

type GuidanceFile = {
  verified_date: string;
  patio_rules: {
    title: string;
    intro: string;
    new_york: {
      title: string;
      body: string;
      source_name: string;
      source_url: string;
      law_source_name: string;
      law_source_url: string;
    };
    connecticut: {
      title: string;
      body: string;
      source_name: string;
      source_url: string;
      regs_source_name: string;
      regs_source_url: string;
    };
    checked_date: string;
    ask_about: string[];
  };
};

const file = businessesFile as unknown as BusinessesFile;
const guidance = guidanceFile as unknown as GuidanceFile;

export const dogFriendlyRestaurantsVerifiedDate = file.verified_date;
export const dogFriendlyRestaurantsMethodology = file.methodology;
export const dogFriendlyRestaurantsCoordSource = file.coord_source;
export const dogFriendlyRestaurantsNotice = file.notice;
export const dogFriendlyRestaurantsLeftOut = file.left_out ?? [];
export const restaurantPatioGuidance = guidance;
export const restaurantPatioGuidanceVerifiedDate = guidance.verified_date;

export const DOG_FRIENDLY_RESTAURANT_HUB_SLUGS = new Set(['westchester', 'fairfield-county']);

function normalizeType(raw: string): RestaurantType | null {
  if (raw === 'restaurant' || raw === 'cafe' || raw === 'brewery_bar' || raw === 'brunch') return raw;
  return null;
}

function normalizeProof(raw: string | undefined): RestaurantProofLevel {
  return raw === 'reported' ? 'reported' : 'strong';
}

export const allDogFriendlyRestaurants: DogFriendlyRestaurant[] = file.businesses.map((b) => ({
  id: b.id,
  slug: b.slug,
  name: b.name,
  aka: b.aka ?? [],
  region: b.region === 'fairfield' ? 'fairfield' : 'westchester',
  county: b.county,
  state: b.state === 'CT' ? 'CT' : 'NY',
  town: b.town,
  address: b.address ?? null,
  latitude: typeof b.latitude === 'number' ? b.latitude : null,
  longitude: typeof b.longitude === 'number' ? b.longitude : null,
  phone: b.phone,
  phone_digits: b.phone_digits,
  types: (b.types ?? []).map(normalizeType).filter((t): t is RestaurantType => Boolean(t)),
  proof_level: normalizeProof(b.proof_level),
  where_dogs: b.where_dogs ?? null,
  seasonal_patio_note: b.seasonal_patio_note ?? null,
  hours_text: b.hours_text ?? null,
  services_stated: b.services_stated ?? [],
  booking_url: b.booking_url ?? null,
  price_notes: b.price_notes ?? null,
  requirements_stated: b.requirements_stated ?? null,
  summary: b.summary,
  official_source_url: b.official_source_url,
  source_name: b.source_name,
  additional_sources: b.additional_sources ?? [],
  website_url: b.website_url ?? null,
  checked_date: b.checked_date,
  has_detail_page: Boolean(b.has_detail_page),
  notes: b.notes ?? null,
}));

export function sortDogFriendlyRestaurants(list: DogFriendlyRestaurant[]): DogFriendlyRestaurant[] {
  return [...list].sort((a, b) => {
    // Confirmed (strong) listings first; reported listings below by default.
    if (a.proof_level !== b.proof_level) {
      return a.proof_level === 'strong' ? -1 : 1;
    }
    const townCmp = a.town.localeCompare(b.town);
    if (townCmp !== 0) return townCmp;
    return a.name.localeCompare(b.name);
  });
}

export function dogFriendlyRestaurantsByRegion(region: 'westchester' | 'fairfield'): DogFriendlyRestaurant[] {
  return sortDogFriendlyRestaurants(allDogFriendlyRestaurants.filter((b) => b.region === region));
}

export function dogFriendlyRestaurantsByType(
  type: RestaurantType,
  list: DogFriendlyRestaurant[] = allDogFriendlyRestaurants,
): DogFriendlyRestaurant[] {
  return sortDogFriendlyRestaurants(list.filter((b) => b.types.includes(type)));
}

export function detailDogFriendlyRestaurants(): DogFriendlyRestaurant[] {
  return sortDogFriendlyRestaurants(allDogFriendlyRestaurants.filter((b) => b.has_detail_page));
}

export function getDogFriendlyRestaurant(slug: string): DogFriendlyRestaurant | undefined {
  if (DOG_FRIENDLY_RESTAURANT_HUB_SLUGS.has(slug)) return undefined;
  return allDogFriendlyRestaurants.find((b) => b.slug === slug && b.has_detail_page);
}

export function dogFriendlyRestaurantPath(b: DogFriendlyRestaurant): string {
  if (b.has_detail_page) return `/dog-friendly-restaurants/${b.slug}`;
  return b.region === 'westchester'
    ? '/dog-friendly-restaurants/westchester'
    : '/dog-friendly-restaurants/fairfield-county';
}

export function dogFriendlyRestaurantItemPath(b: DogFriendlyRestaurant): string {
  if (b.has_detail_page) return dogFriendlyRestaurantPath(b);
  return `${dogFriendlyRestaurantPath(b)}#${b.slug}`;
}

export function dogFriendlyRestaurantHubPath(region: 'westchester' | 'fairfield'): string {
  return region === 'westchester'
    ? '/dog-friendly-restaurants/westchester'
    : '/dog-friendly-restaurants/fairfield-county';
}

export function formatRestaurantDate(iso: string | null | undefined): string | null {
  if (!iso) return null;
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

export function typeKindLabel(b: DogFriendlyRestaurant): string {
  if (b.types.includes('brewery_bar') && !b.types.includes('restaurant') && !b.types.includes('cafe')) {
    return 'Brewery';
  }
  if (b.types.includes('cafe') && !b.types.includes('restaurant')) return 'Cafe';
  if (b.types.includes('brewery_bar')) return 'Brewery and restaurant';
  if (b.types.includes('brunch') && b.types.includes('restaurant')) return 'Restaurant';
  if (b.types.includes('restaurant')) return 'Restaurant';
  return 'Restaurant';
}

/** Card and detail badge. Reported listings use the call to confirm label once here. */
export function typeStatusLabel(b: DogFriendlyRestaurant): string {
  if (b.proof_level === 'reported') return 'Reported dog friendly. Call to confirm.';
  return typeKindLabel(b);
}

export function hasMapPin(b: DogFriendlyRestaurant): boolean {
  return typeof b.latitude === 'number' && typeof b.longitude === 'number' && Boolean(b.address);
}

export function needsAddressByPhone(b: DogFriendlyRestaurant): boolean {
  return !b.address;
}

export function toDirectoryPlace(b: DogFriendlyRestaurant): DirectoryPlace {
  return {
    id: b.id,
    slug: b.slug,
    name: b.name,
    region: b.region,
    county: b.county,
    state: b.state,
    town: b.town,
    address: b.address,
    lat: hasMapPin(b) ? b.latitude : null,
    lng: hasMapPin(b) ? b.longitude : null,
    phone: b.phone,
    phoneDigits: b.phone_digits,
    hoursType: 'unknown',
    hoursText: b.hours_text ?? '',
    open24Hours: false,
    path: dogFriendlyRestaurantPath(b),
    summary: b.summary,
    outsideMarketLabel: null,
  };
}

export function toMapPlace(b: DogFriendlyRestaurant): DirectoryMapPlace {
  return {
    ...toDirectoryPlace(b),
    statusText: typeStatusLabel(b),
  };
}

export type RestaurantExplorerPlace = DirectoryMapPlace & {
  types: RestaurantType[];
  hasDetailPage: boolean;
  officialUrl: string;
  proofLevel: RestaurantProofLevel;
};

export function toExplorerPlace(b: DogFriendlyRestaurant): RestaurantExplorerPlace {
  return {
    ...toMapPlace(b),
    types: b.types,
    hasDetailPage: b.has_detail_page,
    officialUrl: b.website_url || b.official_source_url,
    proofLevel: b.proof_level,
  };
}

export const restaurantExplorerPlaces: RestaurantExplorerPlace[] = sortDogFriendlyRestaurants(
  allDogFriendlyRestaurants,
).map(toExplorerPlace);

export const restaurantMapPlaces: DirectoryMapPlace[] = restaurantExplorerPlaces.filter(
  (p) => typeof p.lat === 'number' && typeof p.lng === 'number',
);

const westchesterTowns = (townsFile as { towns: Array<{ name: string; slug: string; lat: number; lng: number }> })
  .towns;

const extraWestchesterCenters: SearchCenter[] = [
  {
    name: 'Chappaqua',
    slug: 'chappaqua',
    lat: 41.1595,
    lng: -73.7749,
    county: 'Westchester',
    state: 'NY',
  },
  {
    name: 'Hartsdale',
    slug: 'hartsdale',
    lat: 41.0130865,
    lng: -73.8089743,
    county: 'Westchester',
    state: 'NY',
  },
  {
    name: 'Yorktown Heights',
    slug: 'yorktown-heights',
    lat: 41.26986,
    lng: -73.81787,
    county: 'Westchester',
    state: 'NY',
  },
  {
    name: 'Baldwin Place',
    slug: 'baldwin-place',
    lat: 41.3426,
    lng: -73.7493,
    county: 'Westchester',
    state: 'NY',
  },
];

const fairfieldCenters = (file.search_centers?.fairfield ?? []).map((c) => ({
  name: c.name,
  slug: c.slug,
  lat: c.lat,
  lng: c.lng,
  county: 'Fairfield' as const,
  state: 'CT' as const,
}));

export const restaurantSearchCenters: SearchCenter[] = [
  ...westchesterTowns.map((t) => ({
    name: t.name,
    slug: t.slug,
    lat: t.lat,
    lng: t.lng,
    county: 'Westchester' as const,
    state: 'NY' as const,
  })),
  ...extraWestchesterCenters,
  ...fairfieldCenters,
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

export function resolveRestaurantSearchQuery(query: string): SearchCenter | null {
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
    const center = restaurantSearchCenters.find((c) => c.slug === townSlug);
    if (!center) return null;
    return {
      ...center,
      name: row.place ? `${row.place} (${row.zip})` : center.name,
      slug: `zip-${row.zip}`,
    };
  }

  const q = raw.toLowerCase();
  const exact = restaurantSearchCenters.find(
    (c) => c.name.toLowerCase() === q || c.slug === q || c.slug === q.replace(/\s+/g, '-'),
  );
  if (exact) return exact;

  const partial = restaurantSearchCenters.find(
    (c) => c.name.toLowerCase().startsWith(q) || c.slug.startsWith(q.replace(/\s+/g, '-')),
  );
  return partial ?? null;
}

export function dogFriendlyRestaurantDetailTitle(b: DogFriendlyRestaurant): string {
  let service = 'Dog Friendly Restaurant';
  if (b.types.includes('cafe') && !b.types.includes('restaurant')) {
    service = 'Dog Friendly Cafe';
  } else if (b.types.includes('brewery_bar') && !b.types.includes('restaurant')) {
    service = 'Dog Friendly Brewery';
  } else if (b.types.includes('brewery_bar')) {
    service = 'Dog Friendly Brewery';
  }
  const core = `${b.name}: ${service} in ${b.town}, ${b.state}`;
  const branded = `${core} | DogRunNearMe`;
  return branded.length <= 60 ? branded : core;
}

export function dogFriendlyRestaurantDetailDescription(b: DogFriendlyRestaurant): string {
  const phone = b.phone ? ` Phone ${b.phone}.` : '';
  const lead = `${b.name} in ${b.town}, ${b.state}.${phone}`;
  const where = b.where_dogs ? ` Dogs welcome ${b.where_dogs[0].toLowerCase()}${b.where_dogs.slice(1)}.` : '';
  const actions = [
    'Call ahead to confirm patio rules before you visit.',
    'Call ahead to confirm outdoor seating before you go.',
    'Call ahead to confirm dog seating before you visit.',
  ];
  const tails = [
    '',
    ' Hours are listed on this page.',
    ' Address and hours are listed here.',
    ' Confirm hours with the restaurant before you go.',
    ' See the patio notes before you visit.',
    ' Use the phone number on this page to call ahead.',
  ];
  const candidates: string[] = [];
  for (const action of actions) {
    for (const first of tails) {
      candidates.push(`${lead}${where} ${action}${first}`.replace(/\s+/g, ' ').trim());
      candidates.push(`${lead} ${action}${first}`.replace(/\s+/g, ' ').trim());
    }
  }
  return pickFit(candidates, 150, 160);
}

export function googleMapsDirectionsUrl(b: DogFriendlyRestaurant): string | null {
  if (!b.address) return null;
  const q = encodeURIComponent(b.address);
  return `https://www.google.com/maps/dir/?api=1&destination=${q}`;
}

export function telHref(digits: string): string {
  return `tel:+1${digits.replace(/\D/g, '')}`;
}

export function groupRestaurantsByTown(
  list: DogFriendlyRestaurant[],
): Array<{ town: string; businesses: DogFriendlyRestaurant[] }> {
  const map = new Map<string, DogFriendlyRestaurant[]>();
  for (const b of sortDogFriendlyRestaurants(list)) {
    const arr = map.get(b.town) ?? [];
    arr.push(b);
    map.set(b.town, arr);
  }
  return [...map.entries()].map(([town, businesses]) => ({ town, businesses }));
}
