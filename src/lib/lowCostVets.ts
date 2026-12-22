import providersFile from '../../data/low-cost-vets/providers.json';
import guidanceFile from '../../data/low-cost-vets/guidance.json';
import fairfieldZipsFile from '../../data/emergency-vets/fairfield-zips.json';
import townsFile from '../../data/westchester/towns.json';
import zipsFile from '../../data/westchester/zips.json';
import type { DirectoryMapPlace, DirectoryPlace, SearchCenter } from '@/lib/directoryTypes';
import { pickFit } from '@/lib/seo';

export type LowCostVetService =
  | 'low_cost_spay_neuter'
  | 'vaccine_clinic'
  | 'rabies_clinic'
  | 'wellness_care'
  | 'help_paying_vet_bills';

export type LowCostVetProvider = {
  id: string;
  slug: string;
  name: string;
  aka: string[];
  region: 'westchester' | 'fairfield' | 'nearby';
  markets: Array<'westchester' | 'fairfield'>;
  county: string;
  state: string;
  town: string;
  address: string | null;
  latitude: number | null;
  longitude: number | null;
  phone: string | null;
  phone_digits: string | null;
  phone_ext: string | null;
  services: LowCostVetService[];
  eligibility_stated: string | null;
  price_notes: string | null;
  hours_text: string | null;
  services_stated: string[];
  summary: string;
  official_source_url: string;
  source_name: string;
  additional_sources: string[];
  website_url: string | null;
  checked_date: string;
  has_detail_page: boolean;
  outside_market_label: string | null;
  office_mailing_only: boolean;
  notes: string | null;
};

type ProvidersFile = {
  verified_date: string;
  methodology: string;
  coord_source: string;
  notice: string;
  providers: Array<{
    id: string;
    slug: string;
    name: string;
    aka?: string[];
    region: string;
    markets?: string[];
    county: string;
    state: string;
    town: string;
    address?: string | null;
    latitude?: number | null;
    longitude?: number | null;
    phone?: string | null;
    phone_digits?: string | null;
    phone_ext?: string | null;
    services: string[];
    eligibility_stated?: string | null;
    price_notes?: string | null;
    hours_text?: string | null;
    services_stated?: string[];
    summary: string;
    official_source_url: string;
    source_name: string;
    additional_sources?: string[];
    website_url?: string | null;
    checked_date: string;
    has_detail_page?: boolean;
    outside_market_label?: string | null;
    office_mailing_only?: boolean;
    notes?: string | null;
  }>;
  left_out?: { name: string; address: string | null; phone: string | null; reason: string; source_urls: string[] }[];
  search_centers?: {
    fairfield?: Array<{ name: string; slug: string; lat: number; lng: number; coord_source: string }>;
  };
};

type GuidanceFile = {
  verified_date: string;
  how_to_use: {
    title: string;
    intro: string;
    points: string[];
  };
  emergency: {
    title: string;
    body: string;
    link_label: string;
    link_path: string;
  };
  license_note: {
    title: string;
    body: string;
    link_label: string;
    link_path: string;
  };
};

const file = providersFile as unknown as ProvidersFile;
const guidance = guidanceFile as unknown as GuidanceFile;

export const lowCostVetsVerifiedDate = file.verified_date;
export const lowCostVetsMethodology = file.methodology;
export const lowCostVetsCoordSource = file.coord_source;
export const lowCostVetsNotice = file.notice;
export const lowCostVetsLeftOut = file.left_out ?? [];
export const lowCostVetGuidance = guidance;
export const lowCostVetGuidanceVerifiedDate = guidance.verified_date;

export const LOW_COST_VET_HUB_SLUGS = new Set(['westchester', 'fairfield-county']);

const SERVICE_SET = new Set<LowCostVetService>([
  'low_cost_spay_neuter',
  'vaccine_clinic',
  'rabies_clinic',
  'wellness_care',
  'help_paying_vet_bills',
]);

function normalizeService(raw: string): LowCostVetService | null {
  return SERVICE_SET.has(raw as LowCostVetService) ? (raw as LowCostVetService) : null;
}

function normalizeRegion(raw: string): 'westchester' | 'fairfield' | 'nearby' {
  if (raw === 'fairfield') return 'fairfield';
  if (raw === 'nearby') return 'nearby';
  return 'westchester';
}

export const allLowCostVets: LowCostVetProvider[] = file.providers.map((p) => {
  const region = normalizeRegion(p.region);
  const markets = (p.markets ?? [])
    .map((m) => (m === 'fairfield' ? 'fairfield' : m === 'westchester' ? 'westchester' : null))
    .filter((m): m is 'westchester' | 'fairfield' => Boolean(m));
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    aka: p.aka ?? [],
    region,
    markets: markets.length ? markets : region === 'nearby' ? ['westchester', 'fairfield'] : [region],
    county: p.county,
    state: p.state,
    town: p.town,
    address: p.address ?? null,
    latitude: typeof p.latitude === 'number' ? p.latitude : null,
    longitude: typeof p.longitude === 'number' ? p.longitude : null,
    phone: p.phone ?? null,
    phone_digits: p.phone_digits ?? null,
    phone_ext: p.phone_ext ?? null,
    services: (p.services ?? []).map(normalizeService).filter((s): s is LowCostVetService => Boolean(s)),
    eligibility_stated: p.eligibility_stated ?? null,
    price_notes: p.price_notes ?? null,
    hours_text: p.hours_text ?? null,
    services_stated: p.services_stated ?? [],
    summary: p.summary,
    official_source_url: p.official_source_url,
    source_name: p.source_name,
    additional_sources: p.additional_sources ?? [],
    website_url: p.website_url ?? null,
    checked_date: p.checked_date,
    has_detail_page: Boolean(p.has_detail_page),
    outside_market_label: p.outside_market_label ?? null,
    office_mailing_only: Boolean(p.office_mailing_only),
    notes: p.notes ?? null,
  };
});

export function sortLowCostVets(list: LowCostVetProvider[]): LowCostVetProvider[] {
  return [...list].sort((a, b) => {
    if (Boolean(a.outside_market_label) !== Boolean(b.outside_market_label)) {
      return a.outside_market_label ? 1 : -1;
    }
    const townCmp = a.town.localeCompare(b.town);
    if (townCmp !== 0) return townCmp;
    return a.name.localeCompare(b.name);
  });
}

export function lowCostVetsByRegion(region: 'westchester' | 'fairfield'): LowCostVetProvider[] {
  return sortLowCostVets(allLowCostVets.filter((p) => p.markets.includes(region)));
}

export function lowCostVetsByService(
  service: LowCostVetService,
  list: LowCostVetProvider[] = allLowCostVets,
): LowCostVetProvider[] {
  return sortLowCostVets(list.filter((p) => p.services.includes(service)));
}

export function detailLowCostVets(): LowCostVetProvider[] {
  return sortLowCostVets(allLowCostVets.filter((p) => p.has_detail_page));
}

export function getLowCostVet(slug: string): LowCostVetProvider | undefined {
  if (LOW_COST_VET_HUB_SLUGS.has(slug)) return undefined;
  return allLowCostVets.find((p) => p.slug === slug && p.has_detail_page);
}

export function lowCostVetPath(p: LowCostVetProvider): string {
  if (p.has_detail_page) return `/low-cost-vets/${p.slug}`;
  if (p.markets.includes('westchester') && !p.markets.includes('fairfield')) {
    return '/low-cost-vets/westchester';
  }
  if (p.markets.includes('fairfield') && !p.markets.includes('westchester')) {
    return '/low-cost-vets/fairfield-county';
  }
  return '/low-cost-vets';
}

export function lowCostVetItemPath(p: LowCostVetProvider): string {
  if (p.has_detail_page) return lowCostVetPath(p);
  return `${lowCostVetPath(p)}#${p.slug}`;
}

export function lowCostVetHubPath(region: 'westchester' | 'fairfield'): string {
  return region === 'westchester' ? '/low-cost-vets/westchester' : '/low-cost-vets/fairfield-county';
}

export function formatLowCostVetDate(iso: string | null | undefined): string | null {
  if (!iso) return null;
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

export function serviceKindLabel(p: LowCostVetProvider): string {
  if (p.services.includes('low_cost_spay_neuter')) return 'Low cost spay and neuter';
  if (p.services.includes('rabies_clinic')) return 'Rabies clinic';
  if (p.services.includes('vaccine_clinic')) return 'Vaccine clinic';
  if (p.services.includes('wellness_care')) return 'Wellness care';
  if (p.services.includes('help_paying_vet_bills')) return 'Help paying vet bills';
  return 'Low cost vet care';
}

export function serviceStatusLabel(p: LowCostVetProvider): string {
  if (p.outside_market_label) return p.outside_market_label;
  return serviceKindLabel(p);
}

export function hasMapPin(p: LowCostVetProvider): boolean {
  return typeof p.latitude === 'number' && typeof p.longitude === 'number' && Boolean(p.address);
}

export function needsAddressByPhone(p: LowCostVetProvider): boolean {
  return !p.address;
}

export function toDirectoryPlace(p: LowCostVetProvider): DirectoryPlace {
  const region: DirectoryPlace['region'] =
    p.region === 'fairfield' ? 'fairfield' : p.region === 'nearby' ? 'nearby' : 'westchester';
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    region,
    county: p.county,
    state: p.state,
    town: p.town,
    address: p.office_mailing_only ? null : p.address,
    lat: hasMapPin(p) ? p.latitude : null,
    lng: hasMapPin(p) ? p.longitude : null,
    phone: p.phone,
    phoneDigits: p.phone_digits,
    hoursType: 'unknown',
    hoursText: p.hours_text ?? '',
    open24Hours: false,
    path: lowCostVetPath(p),
    summary: p.summary,
    outsideMarketLabel: p.outside_market_label,
  };
}

export function toMapPlace(p: LowCostVetProvider): DirectoryMapPlace {
  return {
    ...toDirectoryPlace(p),
    statusText: serviceStatusLabel(p),
  };
}

export type LowCostVetExplorerPlace = DirectoryMapPlace & {
  services: LowCostVetService[];
  hasDetailPage: boolean;
  officialUrl: string;
  officeMailingOnly: boolean;
};

export function toExplorerPlace(p: LowCostVetProvider): LowCostVetExplorerPlace {
  return {
    ...toMapPlace(p),
    services: p.services,
    hasDetailPage: p.has_detail_page,
    officialUrl: p.website_url || p.official_source_url,
    officeMailingOnly: p.office_mailing_only,
  };
}

export const lowCostVetExplorerPlaces: LowCostVetExplorerPlace[] = sortLowCostVets(allLowCostVets).map(
  toExplorerPlace,
);

export const lowCostVetMapPlaces: DirectoryMapPlace[] = lowCostVetExplorerPlaces.filter(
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
    name: 'Briarcliff Manor',
    slug: 'briarcliff-manor',
    lat: 41.1465,
    lng: -73.8237,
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

export const lowCostVetSearchCenters: SearchCenter[] = [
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

export function resolveLowCostVetSearchQuery(query: string): SearchCenter | null {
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
    const center = lowCostVetSearchCenters.find((c) => c.slug === townSlug);
    if (!center) return null;
    return {
      ...center,
      name: row.place ? `${row.place} (${row.zip})` : center.name,
      slug: `zip-${row.zip}`,
    };
  }

  const q = raw.toLowerCase();
  const exact = lowCostVetSearchCenters.find(
    (c) => c.name.toLowerCase() === q || c.slug === q || c.slug === q.replace(/\s+/g, '-'),
  );
  if (exact) return exact;

  const partial = lowCostVetSearchCenters.find(
    (c) => c.name.toLowerCase().startsWith(q) || c.slug.startsWith(q.replace(/\s+/g, '-')),
  );
  return partial ?? null;
}

export function lowCostVetDetailTitle(p: LowCostVetProvider): string {
  if (p.office_mailing_only) {
    return pickFit(
      [
        `${p.name} | DogRunNearMe`,
        `${p.name}: Connecticut program`,
        `${p.name}: statewide Connecticut program`,
        p.name,
      ],
      50,
      60,
    );
  }
  const service = serviceKindLabel(p);
  const core = `${p.name}: ${service} in ${p.town}, ${p.state}`;
  const branded = `${core} | DogRunNearMe`;
  return branded.length <= 60 ? branded : pickFit([core, `${p.name} in ${p.town}, ${p.state}`], 50, 60);
}

export function lowCostVetDetailDescription(p: LowCostVetProvider): string {
  const phone = p.phone ? ` Phone ${p.phone}.` : '';
  const officeLabel = (p.outside_market_label || serviceKindLabel(p)).replace(/\.$/, '');
  const leads = p.office_mailing_only
    ? [
        `${p.name}. ${officeLabel}.${phone}`,
        `${p.name}. Statewide Connecticut program.${phone}`,
        `${p.name}.${phone}`,
      ]
    : [`${p.name} in ${p.town}, ${p.state}.${phone}`];
  const actions = [
    'Confirm fees and eligibility on the official page before you book.',
    'Check the official page for the next date and current fees.',
    'Call or visit the official page before you go.',
  ];
  const tails = [
    '',
    ' Prices shown are as of the date checked.',
    ' This is not emergency care.',
    ' See eligibility notes on this page.',
  ];
  const candidates: string[] = [];
  for (const lead of leads) {
    for (const action of actions) {
      for (const first of tails) {
        candidates.push(`${lead} ${action}${first}`.replace(/\s+/g, ' ').trim());
      }
    }
  }
  return pickFit(candidates, 150, 160);
}

export function googleMapsDirectionsUrl(p: LowCostVetProvider): string | null {
  if (!p.address || p.office_mailing_only) return null;
  const q = encodeURIComponent(p.address);
  return `https://www.google.com/maps/dir/?api=1&destination=${q}`;
}

export function telHref(digits: string, ext?: string | null): string {
  const base = `tel:+1${digits.replace(/\D/g, '')}`;
  if (ext) return `${base};ext=${ext.replace(/\D/g, '')}`;
  return base;
}

export const SERVICE_FILTER_LABELS: Record<LowCostVetService, string> = {
  low_cost_spay_neuter: 'Low cost spay and neuter',
  vaccine_clinic: 'Vaccine clinics',
  rabies_clinic: 'Rabies clinics',
  wellness_care: 'Wellness care',
  help_paying_vet_bills: 'Help paying vet bills',
};
