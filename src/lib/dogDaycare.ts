import businessesFile from '../../data/dog-daycare/businesses.json';
import guidanceFile from '../../data/dog-daycare/guidance.json';
import fairfieldZipsFile from '../../data/emergency-vets/fairfield-zips.json';
import townsFile from '../../data/westchester/towns.json';
import zipsFile from '../../data/westchester/zips.json';
import type { DirectoryMapPlace, DirectoryPlace, SearchCenter } from '@/lib/directoryTypes';
import { pickFit } from '@/lib/seo';
import { allDogGroomers, dogGroomerPath } from '@/lib/dogGroomers';

export type DaycareType = 'daycare' | 'boarding' | 'training';

export type DogDaycareBusiness = {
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
  types: DaycareType[];
  is_mobile: boolean;
  service_area: string[] | null;
  hours_text: string | null;
  services_stated: string[];
  booking_url: string | null;
  price_notes: string | null;
  requirements_stated: string | null;
  temperament_test_stated: string | null;
  summary: string;
  official_source_url: string;
  source_name: string;
  additional_sources: string[];
  checked_date: string;
  has_detail_page: boolean;
  related_groomer_slug: string | null;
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
    is_mobile?: boolean;
    service_area?: string[] | null;
    hours_text?: string | null;
    services_stated?: string[];
    booking_url?: string | null;
    price_notes?: string | null;
    requirements_stated?: string | null;
    temperament_test_stated?: string | null;
    summary: string;
    official_source_url: string;
    source_name: string;
    additional_sources?: string[];
    checked_date: string;
    has_detail_page?: boolean;
    related_groomer_slug?: string | null;
    notes?: string | null;
  }>;
  left_out?: { name: string; address: string | null; phone: string | null; reason: string; source_urls: string[] }[];
  search_centers?: {
    fairfield?: Array<{ name: string; slug: string; lat: number; lng: number; coord_source: string }>;
  };
};

type GuidanceSection = {
  title: string;
  intro: string;
  source_name: string;
  source_url: string;
  checked_date: string;
  ask_about: string[];
};

type GuidanceFile = {
  verified_date: string;
  daycare: GuidanceSection;
  boarding: GuidanceSection;
  training: GuidanceSection;
};

const file = businessesFile as unknown as BusinessesFile;
const guidance = guidanceFile as unknown as GuidanceFile;

export const dogDaycareVerifiedDate = file.verified_date;
export const dogDaycareMethodology = file.methodology;
export const dogDaycareCoordSource = file.coord_source;
export const dogDaycareNotice = file.notice;
export const dogDaycareLeftOut = file.left_out ?? [];
export const dogDaycareGuidance = guidance;
export const dogDaycareGuidanceVerifiedDate = guidance.verified_date;

export const DOG_DAYCARE_HUB_SLUGS = new Set(['westchester', 'fairfield-county']);

function normalizeType(raw: string): DaycareType | null {
  if (raw === 'daycare' || raw === 'boarding' || raw === 'training') return raw;
  return null;
}

export const allDogDaycare: DogDaycareBusiness[] = file.businesses.map((b) => ({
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
  types: (b.types ?? []).map(normalizeType).filter((t): t is DaycareType => Boolean(t)),
  is_mobile: Boolean(b.is_mobile),
  service_area: b.service_area ?? null,
  hours_text: b.hours_text ?? null,
  services_stated: b.services_stated ?? [],
  booking_url: b.booking_url ?? null,
  price_notes: b.price_notes ?? null,
  requirements_stated: b.requirements_stated ?? null,
  temperament_test_stated: b.temperament_test_stated ?? null,
  summary: b.summary,
  official_source_url: b.official_source_url,
  source_name: b.source_name,
  additional_sources: b.additional_sources ?? [],
  checked_date: b.checked_date,
  has_detail_page: Boolean(b.has_detail_page),
  related_groomer_slug: b.related_groomer_slug ?? null,
  notes: b.notes ?? null,
}));

/** Town name first, then name. Mobile or traveling listings sort after fixed shops in the same town label. */
export function sortDogDaycare(list: DogDaycareBusiness[]): DogDaycareBusiness[] {
  return [...list].sort((a, b) => {
    const townCmp = a.town.localeCompare(b.town);
    if (townCmp !== 0) return townCmp;
    if (a.is_mobile !== b.is_mobile) return a.is_mobile ? 1 : -1;
    return a.name.localeCompare(b.name);
  });
}

export function dogDaycareByRegion(region: 'westchester' | 'fairfield'): DogDaycareBusiness[] {
  return sortDogDaycare(allDogDaycare.filter((b) => b.region === region));
}

export function dogDaycareByType(type: DaycareType, list: DogDaycareBusiness[] = allDogDaycare): DogDaycareBusiness[] {
  return sortDogDaycare(list.filter((b) => b.types.includes(type)));
}

export function boardingBusinesses(list: DogDaycareBusiness[] = allDogDaycare): DogDaycareBusiness[] {
  return dogDaycareByType('boarding', list);
}

export function trainingBusinesses(list: DogDaycareBusiness[] = allDogDaycare): DogDaycareBusiness[] {
  return dogDaycareByType('training', list);
}

export function daycareBusinesses(list: DogDaycareBusiness[] = allDogDaycare): DogDaycareBusiness[] {
  return dogDaycareByType('daycare', list);
}

export function detailDogDaycare(): DogDaycareBusiness[] {
  return sortDogDaycare(allDogDaycare.filter((b) => b.has_detail_page));
}

export function getDogDaycare(slug: string): DogDaycareBusiness | undefined {
  if (DOG_DAYCARE_HUB_SLUGS.has(slug)) return undefined;
  return allDogDaycare.find((b) => b.slug === slug && b.has_detail_page);
}

export function dogDaycarePath(b: DogDaycareBusiness): string {
  if (b.has_detail_page) return `/dog-daycare/${b.slug}`;
  return b.region === 'westchester' ? '/dog-daycare/westchester' : '/dog-daycare/fairfield-county';
}

/** Unique URL for ItemList schema. Thin listings point at their card on the county page. */
export function dogDaycareItemPath(b: DogDaycareBusiness): string {
  if (b.has_detail_page) return dogDaycarePath(b);
  return `${dogDaycarePath(b)}#${b.slug}`;
}

export function dogDaycareHubPath(region: 'westchester' | 'fairfield'): string {
  return region === 'westchester' ? '/dog-daycare/westchester' : '/dog-daycare/fairfield-county';
}

export function formatDaycareDate(iso: string | null | undefined): string | null {
  if (!iso) return null;
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

export function typeStatusLabel(b: DogDaycareBusiness): string {
  const labels: string[] = [];
  if (b.types.includes('daycare')) labels.push('Daycare');
  if (b.types.includes('boarding')) labels.push('Boarding');
  if (b.types.includes('training')) labels.push('Training');
  if (labels.length === 0) return b.is_mobile ? 'Mobile trainer' : 'Dog care';
  if (b.is_mobile && b.types.includes('training') && labels.length === 1) return 'Mobile trainer';
  if (labels.length === 1) return labels[0];
  if (labels.length === 2) return `${labels[0]} and ${labels[1].toLowerCase()}`;
  return `${labels[0]}, ${labels[1].toLowerCase()}, and ${labels[2].toLowerCase()}`;
}

export function hasMapPin(b: DogDaycareBusiness): boolean {
  return typeof b.latitude === 'number' && typeof b.longitude === 'number' && !b.is_mobile && Boolean(b.address);
}

export function needsAddressByPhone(b: DogDaycareBusiness): boolean {
  return !b.is_mobile && !b.address;
}

export function relatedGroomerPath(b: DogDaycareBusiness): string | null {
  if (!b.related_groomer_slug) return null;
  const groomer = allDogGroomers.find((g) => g.slug === b.related_groomer_slug);
  if (!groomer) return null;
  return dogGroomerPath(groomer);
}

/** Daycare detail page that cross links to a groomer listing by related_groomer_slug. */
export function daycareForGroomerSlug(groomerSlug: string): DogDaycareBusiness | undefined {
  return allDogDaycare.find((b) => b.related_groomer_slug === groomerSlug && b.has_detail_page);
}

export function toDirectoryPlace(b: DogDaycareBusiness): DirectoryPlace {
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
    path: dogDaycarePath(b),
    summary: b.summary,
    outsideMarketLabel: null,
  };
}

export function toMapPlace(b: DogDaycareBusiness): DirectoryMapPlace {
  return {
    ...toDirectoryPlace(b),
    statusText: typeStatusLabel(b),
  };
}

export type DaycareExplorerPlace = DirectoryMapPlace & {
  types: DaycareType[];
  hasDetailPage: boolean;
  officialUrl: string;
};

export function toExplorerPlace(b: DogDaycareBusiness): DaycareExplorerPlace {
  return {
    ...toMapPlace(b),
    types: b.types,
    hasDetailPage: b.has_detail_page,
    officialUrl: b.official_source_url,
  };
}

export const daycareExplorerPlaces: DaycareExplorerPlace[] = sortDogDaycare(allDogDaycare).map(toExplorerPlace);

export const daycareMapPlaces: DirectoryMapPlace[] = daycareExplorerPlaces.filter(
  (p) => typeof p.lat === 'number' && typeof p.lng === 'number',
);

const westchesterTowns = (townsFile as { towns: Array<{ name: string; slug: string; lat: number; lng: number }> }).towns;

const extraWestchesterCenters: SearchCenter[] = [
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
    name: 'Cortlandt Manor',
    slug: 'cortlandt-manor',
    lat: 41.3094,
    lng: -73.8993,
    county: 'Westchester',
    state: 'NY',
  },
  {
    name: 'Rye Brook',
    slug: 'rye-brook',
    lat: 41.019,
    lng: -73.6868,
    county: 'Westchester',
    state: 'NY',
  },
  {
    name: 'Elmsford',
    slug: 'elmsford',
    lat: 41.0551,
    lng: -73.8201,
    county: 'Westchester',
    state: 'NY',
  },
  {
    name: 'Valhalla',
    slug: 'valhalla',
    lat: 41.0876,
    lng: -73.7751,
    county: 'Westchester',
    state: 'NY',
  },
  {
    name: 'Hawthorne',
    slug: 'hawthorne',
    lat: 41.1065,
    lng: -73.7957,
    county: 'Westchester',
    state: 'NY',
  },
  {
    name: 'Bedford',
    slug: 'bedford',
    lat: 41.2042,
    lng: -73.6437,
    county: 'Westchester',
    state: 'NY',
  },
  {
    name: 'Chappaqua',
    slug: 'chappaqua',
    lat: 41.1595,
    lng: -73.7649,
    county: 'Westchester',
    state: 'NY',
  },
  {
    name: 'Katonah',
    slug: 'katonah',
    lat: 41.259,
    lng: -73.6854,
    county: 'Westchester',
    state: 'NY',
  },
  {
    name: 'South Salem',
    slug: 'south-salem',
    lat: 41.2526,
    lng: -73.5537,
    county: 'Westchester',
    state: 'NY',
  },
  {
    name: 'Goldens Bridge',
    slug: 'goldens-bridge',
    lat: 41.2937,
    lng: -73.6774,
    county: 'Westchester',
    state: 'NY',
  },
  {
    name: 'Cross River',
    slug: 'cross-river',
    lat: 41.2626,
    lng: -73.6018,
    county: 'Westchester',
    state: 'NY',
  },
  {
    name: 'Lewisboro',
    slug: 'lewisboro',
    lat: 41.2381511,
    lng: -73.5226245,
    county: 'Westchester',
    state: 'NY',
  },
  {
    name: 'Verplanck',
    slug: 'verplanck',
    lat: 41.2561895,
    lng: -73.9611121,
    county: 'Westchester',
    state: 'NY',
  },
  {
    name: 'Thornwood',
    slug: 'thornwood',
    lat: 41.1187775,
    lng: -73.7770788,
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

export const daycareSearchCenters: SearchCenter[] = [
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

/** Resolve a town name or ZIP (Westchester or Fairfield County) to a search center. */
export function resolveDaycareSearchQuery(query: string): SearchCenter | null {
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
    const center = daycareSearchCenters.find((c) => c.slug === townSlug);
    if (!center) return null;
    return {
      ...center,
      name: row.place ? `${row.place} (${row.zip})` : center.name,
      slug: `zip-${row.zip}`,
    };
  }

  const q = raw.toLowerCase();
  const exact = daycareSearchCenters.find(
    (c) => c.name.toLowerCase() === q || c.slug === q || c.slug === q.replace(/\s+/g, '-'),
  );
  if (exact) return exact;

  const partial = daycareSearchCenters.find(
    (c) => c.name.toLowerCase().startsWith(q) || c.slug.startsWith(q.replace(/\s+/g, '-')),
  );
  return partial ?? null;
}

export function dogDaycareDetailTitle(b: DogDaycareBusiness): string {
  const main = b.types[0];
  const primary =
    main === 'training'
      ? b.is_mobile
        ? 'Dog Trainer'
        : 'Dog Training'
      : main === 'boarding'
        ? 'Dog Boarding'
        : main === 'daycare'
          ? 'Dog Daycare'
          : b.is_mobile
            ? 'Dog Trainer'
            : 'Dog Training';

  const core = `${b.name}: ${primary} in ${b.town}, ${b.state}`;
  const branded = `${core} | DogRunNearMe`;
  return branded.length <= 60 ? branded : core;
}

/** Meta description for a daycare detail page, kept between 150 and 160 characters. */
export function dogDaycareDetailDescription(b: DogDaycareBusiness): string {
  const phone = b.phone ? ` Phone ${b.phone}.` : '';
  const lead = `${b.name} in ${b.town}, ${b.state}.${phone}`;
  const actions = b.is_mobile
    ? [
        'Call to book training and confirm your town is served.',
        'Call to book a training visit and confirm the service area.',
        'Call to book dog training.',
      ]
    : !b.address
      ? [
          'Call for the address and to ask about daycare, boarding, or training.',
          'Call for the address before you visit.',
          'Call to ask about services and booking.',
        ]
      : b.types.includes('training') && !b.types.includes('daycare') && !b.types.includes('boarding')
        ? [
            'Call ahead to book training and confirm hours.',
            'Call ahead to book a training session.',
            'Call ahead to confirm training details.',
          ]
        : [
            'Call ahead to book and confirm hours before you visit.',
            'Call ahead to ask about daycare, boarding, or training.',
            'Call ahead to confirm hours and booking.',
          ];
  const tails = [
    '',
    ' Hours are listed on this page.',
    ' Services and hours are listed here.',
    ' Confirm hours with the business before you go.',
    ' Check vaccine and evaluation rules before you call.',
    ' Booking details are listed for local dog owners.',
    ' Use the phone number on this page to book.',
    ' See the listed details before you visit.',
  ];
  const candidates: string[] = [];
  for (const action of actions) {
    for (const first of tails) {
      for (const second of tails) {
        if (second && second === first) continue;
        candidates.push(`${lead} ${action}${first}${second}`.replace(/\s+/g, ' ').trim());
      }
    }
  }
  return pickFit(candidates, 150, 160);
}

export function googleMapsDirectionsUrl(b: DogDaycareBusiness): string | null {
  if (!b.address) return null;
  const q = encodeURIComponent(b.address);
  return `https://www.google.com/maps/dir/?api=1&destination=${q}`;
}

export function telHref(digits: string): string {
  return `tel:+1${digits.replace(/\D/g, '')}`;
}

export function groupDaycareByTown(list: DogDaycareBusiness[]): Array<{ town: string; businesses: DogDaycareBusiness[] }> {
  const map = new Map<string, DogDaycareBusiness[]>();
  for (const b of sortDogDaycare(list)) {
    const key = b.is_mobile ? 'Mobile and traveling trainers' : b.town;
    const arr = map.get(key) ?? [];
    arr.push(b);
    map.set(key, arr);
  }
  return [...map.entries()].map(([town, businesses]) => ({ town, businesses }));
}
