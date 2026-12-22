import licensesFile from '../../data/dog-licenses/licenses.json';

export type LicenseTown = {
  slug: string;
  name: string;
  county: 'Westchester' | 'Fairfield';
  state: 'NY' | 'CT';
  fee_altered: string;
  fee_intact: string;
  renewal_timing: string;
  how_to_apply: string;
  rabies_required: boolean;
  clerk_url: string;
  source_name: string;
  additional_sources: string[];
  checked_date: string;
  notes: string | null;
};

export type StatewideSource = { label: string; url: string };

type LicensesFile = {
  verified_date: string;
  methodology: string;
  statewide_notes: { NY: string; CT: string };
  statewide_rules: { NY: string[]; CT: string[] };
  statewide_sources: { NY: StatewideSource[]; CT: StatewideSource[] };
  towns: Array<
    Omit<LicenseTown, 'county' | 'state' | 'notes' | 'additional_sources'> & {
      county: string;
      state: string;
      notes?: string | null;
      additional_sources?: string[];
    }
  >;
  left_out?: { name: string; reason: string }[];
};

const file = licensesFile as unknown as LicensesFile;

export const licensesVerifiedDate = file.verified_date;
export const licensesMethodology = file.methodology;
export const statewideLicenseNotes = file.statewide_notes;
export const statewideLicenseRules = file.statewide_rules;
export const statewideLicenseSources = file.statewide_sources;
export const licenseLeftOut = file.left_out ?? [];

export const LICENSE_HUB_SLUGS = new Set(['westchester', 'fairfield-county']);

export const allLicenseTowns: LicenseTown[] = file.towns.map((t) => ({
  ...t,
  county: t.county as LicenseTown['county'],
  state: t.state as LicenseTown['state'],
  additional_sources: t.additional_sources ?? [],
  notes: t.notes ?? null,
}));

export function licensesByCounty(county: 'Westchester' | 'Fairfield'): LicenseTown[] {
  return allLicenseTowns.filter((t) => t.county === county);
}

export function getLicenseTown(slug: string): LicenseTown | undefined {
  if (LICENSE_HUB_SLUGS.has(slug)) return undefined;
  return allLicenseTowns.find((t) => t.slug === slug);
}

export function licensePath(slug: string): string {
  return `/dog-licenses/${slug}`;
}

export function licenseHubPath(county: 'Westchester' | 'Fairfield'): string {
  return county === 'Westchester' ? '/dog-licenses/westchester' : '/dog-licenses/fairfield-county';
}

export function formatLicenseDate(iso: string): string {
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}
