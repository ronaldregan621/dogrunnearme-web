import businessesFile from '../../data/dog-groomers/businesses.json';
import guidanceFile from '../../data/dog-groomers/guidance.json';
import fairfieldZipsFile from '../../data/emergency-vets/fairfield-zips.json';
import townsFile from '../../data/westchester/towns.json';
import zipsFile from '../../data/westchester/zips.json';
import type { DirectoryMapPlace, DirectoryPlace, SearchCenter } from '@/lib/directoryTypes';
import { fitTitle, pickFit } from '@/lib/seo';

export type GroomerType = 'groomer' | 'self_serve_wash' | 'mobile_groomer';

export type DogGroomer = {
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
  types: GroomerType[];
  is_mobile: boolean;
  service_area: string[] | null;
  hours_text: string | null;
  services_stated: string[];
  booking_url: string | null;
  price_notes: string | null;
  requirements_stated: string | null;
  summary: string;
  official_source_url: string;
  source_name: string;
  additional_sources: string[];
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
    is_mobile?: boolean;
    service_area?: string[] | null;
    hours_text?: string | null;
    services_stated?: string[];
    booking_url?: string | null;
    price_notes?: string | null;
    requirements_stated?: string | null;
    summary: string;
    official_source_url: string;
    source_name: string;
    additional_sources?: string[];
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
  before_you_book: {
    title: string;
    intro: string;
    source_name: string;
    source_url: string;
    checked_date: string;
    ask_about: string[];
  };
};

const file = businessesFile as unknown as BusinessesFile;
const guidance = guidanceFile as unknown as GuidanceFile;

export const dogGroomersVerifiedDate = file.verified_date;
export const dogGroomersMethodology = file.methodology;
export const dogGroomersCoordSource = file.coord_source;
export const dogGroomersNotice = file.notice;
export const dogGroomersLeftOut = file.left_out ?? [];
export const groomingGuidance = guidance;
export const groomingGuidanceVerifiedDate = guidance.verified_date;

export const DOG_GROOMER_HUB_SLUGS = new Set(['westchester', 'fairfield-county']);

function normalizeType(raw: string): GroomerType | null {
  if (raw === 'groomer' || raw === 'self_serve_wash' || raw === 'mobile_groomer') return raw;
  return null;
}

export const allDogGroomers: DogGroomer[] = file.businesses.map((b) => ({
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
  types: (b.types ?? []).map(normalizeType).filter((t): t is GroomerType => Boolean(t)),
  is_mobile: Boolean(b.is_mobile),
  service_area: b.service_area ?? null,
  hours_text: b.hours_text ?? null,
  services_stated: b.services_stated ?? [],
  booking_url: b.booking_url ?? null,
  price_notes: b.price_notes ?? null,
  requirements_stated: b.requirements_stated ?? null,
  summary: b.summary,
  official_source_url: b.official_source_url,
  source_name: b.source_name,
  additional_sources: b.additional_sources ?? [],
  checked_date: b.checked_date,
  has_detail_page: Boolean(b.has_detail_page),
  notes: b.notes ?? null,
}));

/** Town name first, then name. Mobile listings without a town street address sort after fixed shops in the same town label. */
export function sortDogGroomers(list: DogGroomer[]): DogGroomer[] {
  return [...list].sort((a, b) => {
    const townCmp = a.town.localeCompare(b.town);
    if (townCmp !== 0) return townCmp;
    if (a.is_mobile !== b.is_mobile) return a.is_mobile ? 1 : -1;
    return a.name.localeCompare(b.name);
  });
}

function servesGreenwich(b: DogGroomer): boolean {
  return Boolean(b.service_area?.some((area) => area.toLowerCase() === 'greenwich'));
}

export function dogGroomersByRegion(region: 'westchester' | 'fairfield'): DogGroomer[] {
  return sortDogGroomers(
    allDogGroomers.filter((b) => {
      if (b.region === region) return true;
      return region === 'fairfield' && b.is_mobile && servesGreenwich(b);
    }),
  );
}

export function dogGroomersByType(type: GroomerType, list: DogGroomer[] = allDogGroomers): DogGroomer[] {
  return sortDogGroomers(list.filter((b) => b.types.includes(type)));
}

export function selfServeWashes(list: DogGroomer[] = allDogGroomers): DogGroomer[] {
  return dogGroomersByType('self_serve_wash', list);
}

export function detailDogGroomers(): DogGroomer[] {
  return sortDogGroomers(allDogGroomers.filter((b) => b.has_detail_page));
}

export function getDogGroomer(slug: string): DogGroomer | undefined {
  if (DOG_GROOMER_HUB_SLUGS.has(slug)) return undefined;
  return allDogGroomers.find((b) => b.slug === slug && b.has_detail_page);
}

export function dogGroomerPath(b: DogGroomer): string {
  if (b.has_detail_page) return `/dog-groomers/${b.slug}`;
  return b.region === 'westchester' ? '/dog-groomers/westchester' : '/dog-groomers/fairfield-county';
}

/** Unique URL for ItemList schema. Thin listings point at their card on the county page. */
export function dogGroomerItemPath(b: DogGroomer): string {
  if (b.has_detail_page) return dogGroomerPath(b);
  return `${dogGroomerPath(b)}#${b.slug}`;
}

export function dogGroomerHubPath(region: 'westchester' | 'fairfield'): string {
  return region === 'westchester' ? '/dog-groomers/westchester' : '/dog-groomers/fairfield-county';
}

export function formatGroomerDate(iso: string | null | undefined): string | null {
  if (!iso) return null;
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

export function typeStatusLabel(b: DogGroomer): string {
  if (b.is_mobile || (b.types.includes('mobile_groomer') && !b.types.includes('groomer'))) return 'Mobile groomer';
  if (b.types.includes('mobile_groomer') && b.types.includes('groomer')) return 'Groomer and mobile';
  if (b.types.includes('self_serve_wash') && b.types.includes('groomer')) return 'Groomer and self serve wash';
  if (b.types.includes('self_serve_wash')) return 'Self serve wash';
  return 'Groomer';
}

export function hasMapPin(b: DogGroomer): boolean {
  return typeof b.latitude === 'number' && typeof b.longitude === 'number' && !b.is_mobile && Boolean(b.address);
}

export function needsAddressByPhone(b: DogGroomer): boolean {
  return !b.is_mobile && !b.address;
}

export function toDirectoryPlace(b: DogGroomer): DirectoryPlace {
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
    path: dogGroomerPath(b),
    summary: b.summary,
    outsideMarketLabel: null,
  };
}

export function toMapPlace(b: DogGroomer): DirectoryMapPlace {
  return {
    ...toDirectoryPlace(b),
    statusText: typeStatusLabel(b),
  };
}

export type GroomerExplorerPlace = DirectoryMapPlace & {
  types: GroomerType[];
  hasDetailPage: boolean;
  officialUrl: string;
};

export function toExplorerPlace(b: DogGroomer): GroomerExplorerPlace {
  return {
    ...toMapPlace(b),
    types: b.types,
    hasDetailPage: b.has_detail_page,
    officialUrl: b.official_source_url,
  };
}

/** All listings for explorers, including mobile shops without map pins. */
export const groomerExplorerPlaces: GroomerExplorerPlace[] = sortDogGroomers(allDogGroomers).map(toExplorerPlace);

export const groomerMapPlaces: DirectoryMapPlace[] = groomerExplorerPlaces.filter(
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
    name: 'Mohegan Lake',
    slug: 'mohegan-lake',
    lat: 41.314821,
    lng: -73.8461971,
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

export const groomerSearchCenters: SearchCenter[] = [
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
export function resolveGroomerSearchQuery(query: string): SearchCenter | null {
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
    const center = groomerSearchCenters.find((c) => c.slug === townSlug);
    if (!center) return null;
    return {
      ...center,
      name: row.place ? `${row.place} (${row.zip})` : center.name,
      slug: `zip-${row.zip}`,
    };
  }

  const q = raw.toLowerCase();
  const exact = groomerSearchCenters.find(
    (c) => c.name.toLowerCase() === q || c.slug === q || c.slug === q.replace(/\s+/g, '-'),
  );
  if (exact) return exact;

  const partial = groomerSearchCenters.find(
    (c) => c.name.toLowerCase().startsWith(q) || c.slug.startsWith(q.replace(/\s+/g, '-')),
  );
  return partial ?? null;
}

export function mobileServesTown(b: DogGroomer, townName: string): boolean {
  if (!b.is_mobile || !b.service_area?.length) return false;
  const t = townName.toLowerCase();
  return b.service_area.some((area) => {
    const a = area.toLowerCase();
    return a === t || a.includes(t) || t.includes(a) || a === 'westchester county';
  });
}

export function dogGroomerDetailTitle(b: DogGroomer): string {
  const cores: string[] = [];
  if (b.types.includes('self_serve_wash') && !b.types.includes('groomer')) {
    cores.push(
      `${b.name}: Self Serve Dog Wash in ${b.town}, ${b.state}`,
      `${b.name}: Self Serve Dog Wash in ${b.town} ${b.state}`,
      `${b.name}: Dog Wash in ${b.town}, ${b.state}`,
      `${b.name}: Dog Wash in ${b.town} ${b.state}`,
      `${b.name} Dog Wash ${b.town}`,
    );
  } else if (b.is_mobile) {
    cores.push(
      `${b.name}: Mobile Dog Groomer in ${b.state === 'CT' ? 'Fairfield County' : 'Westchester'}`,
      `${b.name}: Mobile Dog Groomer, ${b.state === 'CT' ? 'Fairfield County' : 'Westchester'}`,
      `${b.name}: Mobile Dog Groomer ${b.state}`,
      `${b.name} Mobile Groomer`,
    );
  } else if (b.types.includes('self_serve_wash') && b.types.includes('groomer')) {
    cores.push(
      `${b.name}: Dog Groomer and Wash in ${b.town}, ${b.state}`,
      `${b.name}: Dog Groomer and Wash in ${b.town} ${b.state}`,
      `${b.name}: Dog Groomer in ${b.town}, ${b.state}`,
      `${b.name}: Dog Groomer in ${b.town} ${b.state}`,
      `${b.name} Groomer ${b.town}`,
    );
  } else {
    cores.push(
      `${b.name}: Dog Groomer in ${b.town}, ${b.state}`,
      `${b.name}: Dog Groomer in ${b.town} ${b.state}`,
      `${b.name} Dog Groomer in ${b.town}`,
      `${b.name} Groomer ${b.town}`,
    );
  }
  return fitTitle(cores);
}

/** Meta description for a groomer detail page, kept between 150 and 160 characters. */
export function dogGroomerDetailDescription(b: DogGroomer): string {
  const phone = b.phone ? ` Phone ${b.phone}.` : '';
  const lead = `${b.name} in ${b.town}, ${b.state}.${phone}`;
  const actions = b.is_mobile
    ? [
        'Call to book mobile grooming and confirm your town is served.',
        'Call to book a mobile groom and confirm the service area.',
        'Call to book mobile grooming.',
      ]
    : b.types.includes('self_serve_wash') && b.types.includes('groomer')
      ? [
          'Call ahead to book a groom or a self serve wash.',
          'Call ahead to book grooming or a self serve wash and confirm hours.',
          'Call ahead to book a groom or wash.',
        ]
      : b.types.includes('self_serve_wash')
        ? [
            'Call ahead to check self serve wash hours before you visit.',
            'Call ahead to check wash hours before you visit.',
            'Call ahead to check wash hours.',
          ]
        : !b.address
          ? [
              'Call for the address and to book an appointment.',
              'Call for the address before you visit.',
              'Call to book an appointment.',
            ]
          : [
              'Call ahead to book a groom and confirm hours.',
              'Call ahead to book a groom and confirm hours before you visit.',
              'Call ahead to book a groom.',
            ];
  const tails = [
    '',
    ' Hours are listed on this page.',
    ' Services and hours are listed here.',
    ' Confirm hours with the shop before you go.',
    ' Check the listed services before you call.',
    ' Booking details are listed for local dog owners.',
    ' Use the phone number on this page to book.',
    ' See the shop details before you visit.',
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

export function googleMapsDirectionsUrl(b: DogGroomer): string | null {
  if (!b.address) return null;
  const q = encodeURIComponent(b.address);
  return `https://www.google.com/maps/dir/?api=1&destination=${q}`;
}

export function telHref(digits: string): string {
  return `tel:+1${digits.replace(/\D/g, '')}`;
}

export function groupGroomersByTown(list: DogGroomer[]): Array<{ town: string; businesses: DogGroomer[] }> {
  const map = new Map<string, DogGroomer[]>();
  for (const b of sortDogGroomers(list)) {
    const key = b.is_mobile ? 'Mobile groomers' : b.town;
    const arr = map.get(key) ?? [];
    arr.push(b);
    map.set(key, arr);
  }
  return [...map.entries()].map(([town, businesses]) => ({ town, businesses }));
}
