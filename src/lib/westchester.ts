// Typed loader and helpers for the Westchester dog run data.
// Source of truth: data/westchester/westchester_dog_runs.json and data/westchester/towns.json.
// Display text from the data goes through cleanText or cleanBody so no dash characters reach the page.

import runsFile from '../../data/westchester/westchester_dog_runs.json';
import townsFile from '../../data/westchester/towns.json';
import { formatMiles, haversineMiles } from './geo';
import { classifyAll, type FeatureState, type FilterKey } from './filters';
import { runPhoto } from './westchesterPhotos';

export type RunStatus = 'open' | 'closed' | 'seasonal_currently_open' | 'uncertain';
export type RunType =
  | 'fenced_dog_park'
  | 'unfenced_off_leash_area'
  | 'seasonal_dog_beach'
  | 'trail_off_leash'
  | 'uncertain';

export interface WestchesterRun {
  id: string;
  name: string;
  aka: string;
  town: string;
  operator: string;
  address: string;
  city_state_zip: string;
  address_notes: string;
  latitude: number;
  longitude: number;
  coordinate_source: string;
  type: RunType;
  status: RunStatus;
  hours: string;
  hours_source: string;
  access: string;
  permit_cost: string;
  permit_cost_source: string;
  size: string;
  small_dog_section: string;
  small_dog_section_notes: string;
  surface: string;
  surface_source: string;
  water: string;
  shade: string;
  parking: string;
  rules_summary: string;
  fenced: string;
  official_source_url: string;
  additional_sources: string;
  google_rating: number | null;
  google_review_count: number | null;
  rating_notes: string;
  notes: string;
  verified_date: string;
}

export interface Town {
  name: string;
  slug: string;
  has_runs: boolean;
  lat: number;
  lng: number;
  coord_source: string;
}

export interface RunWithSlugs extends WestchesterRun {
  slug: string;
  townSlug: string;
  path: string;
}

export const SITE_URL = 'https://www.dogrunnearme.com';

// ---------- Slugs ----------

export function slugify(input: string): string {
  return input
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function runPath(run: Pick<WestchesterRun, 'name' | 'town'>): string {
  return `/dog-runs/${slugify(run.town)}/${slugify(run.name)}`;
}

export function townPath(townSlug: string): string {
  return `/westchester/${townSlug}`;
}

// ---------- Data ----------

const rawRuns = (runsFile as unknown as { dog_runs: WestchesterRun[] }).dog_runs;

export const allRuns: RunWithSlugs[] = rawRuns.map((r) => ({
  ...r,
  slug: slugify(r.name),
  townSlug: slugify(r.town),
  path: runPath(r),
}));

export const towns: Town[] = (townsFile as unknown as { towns: Town[] }).towns
  .slice()
  .sort((a, b) => a.name.localeCompare(b.name));

export const marketVerifiedDate: string = (runsFile as unknown as { verified_date: string }).verified_date;

export function getTown(slug: string): Town | undefined {
  return towns.find((t) => t.slug === slug);
}

export function getRun(townSlug: string, slug: string): RunWithSlugs | undefined {
  return allRuns.find((r) => r.townSlug === townSlug && r.slug === slug);
}

// ---------- Status ----------

/** Larchmont (uncertain) is excluded from listings, map, counts, best lists and off leash filters. */
export function isListed(run: WestchesterRun): boolean {
  return run.status !== 'uncertain';
}

/** Runs that can be recommended right now: open, or seasonal and currently open. Never closed or uncertain. */
export function isRecommendable(run: WestchesterRun): boolean {
  return run.status === 'open' || run.status === 'seasonal_currently_open';
}

const STATUS_RANK: Record<RunStatus, number> = {
  open: 0,
  seasonal_currently_open: 1,
  uncertain: 2,
  closed: 3,
};

/** Sort: open first, then seasonal, then uncertain, closed last. Ties by name. */
export function compareRuns(a: WestchesterRun, b: WestchesterRun): number {
  const d = STATUS_RANK[a.status] - STATUS_RANK[b.status];
  return d !== 0 ? d : a.name.localeCompare(b.name);
}

export function statusLabel(status: RunStatus): string {
  switch (status) {
    case 'open':
      return 'Open';
    case 'closed':
      return 'Closed';
    case 'seasonal_currently_open':
      return 'Seasonal';
    case 'uncertain':
      return 'Not confirmed';
  }
}

export function typeLabel(type: RunType): string {
  switch (type) {
    case 'fenced_dog_park':
      return 'Fenced dog park';
    case 'unfenced_off_leash_area':
      return 'Unfenced off leash area';
    case 'seasonal_dog_beach':
      return 'Seasonal dog beach';
    case 'trail_off_leash':
      return 'Trail with off leash use';
    case 'uncertain':
      return 'Not a confirmed dog run';
  }
}

// Dash characters are built from char codes so this source file contains none.
const EN_DASH = String.fromCharCode(0x2013);
const EM_DASH = String.fromCharCode(0x2014);
const SEASON_RANGE = new RegExp(`([A-Z][a-z]+ \\d{1,2})\\s*[${EN_DASH}${EM_DASH}-]\\s*([A-Z][a-z]+ \\d{1,2})`);

/** The season as stated in the data, for example "October 5 to April 18". Empty when none is stated. */
export function seasonText(run: WestchesterRun): string {
  if (run.status !== 'seasonal_currently_open') return '';
  const m = run.hours.match(SEASON_RANGE);
  return m ? `${m[1]} to ${m[2]}` : '';
}

export const listedRuns: RunWithSlugs[] = allRuns.filter(isListed).sort(compareRuns);
export const recommendableRuns: RunWithSlugs[] = allRuns.filter(isRecommendable);

export function runsInTown(townName: string): RunWithSlugs[] {
  return allRuns.filter((r) => r.town === townName).sort(compareRuns);
}

export function countsByStatus(runs: WestchesterRun[]): Record<RunStatus, number> {
  const out: Record<RunStatus, number> = { open: 0, closed: 0, seasonal_currently_open: 0, uncertain: 0 };
  for (const r of runs) out[r.status] += 1;
  return out;
}

// ---------- Distance ----------

export { haversineMiles, formatMiles };

export interface RunWithDistance {
  run: RunWithSlugs;
  miles: number;
}

/** Recommendable runs (open or seasonal and open) nearest to a point. */
export function nearestRuns(
  lat: number,
  lng: number,
  opts: { limit?: number; excludeIds?: string[] } = {},
): RunWithDistance[] {
  const { limit = 5, excludeIds = [] } = opts;
  return recommendableRuns
    .filter((r) => !excludeIds.includes(r.id))
    .map((run) => ({ run, miles: haversineMiles(lat, lng, run.latitude, run.longitude) }))
    .sort((a, b) => a.miles - b.miles)
    .slice(0, limit);
}

// ---------- Text cleaning ----------

const MONTHS = 'January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec';
const DAYS = 'Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|Mon|Tue|Tues|Wed|Thu|Thurs|Fri|Sat|Sun';
const RANGE_NEXT = new RegExp(`\\s*${EN_DASH}\\s*(?=\\d|\\$|(?:${MONTHS}|${DAYS})\\b)`, 'g');
const OTHER_EN = new RegExp(`\\s*${EN_DASH}\\s*`, 'g');
const ANY_EM = new RegExp(`\\s*${EM_DASH}\\s*`, 'g');

/** Replace em and en dashes. Ranges become "to"; other dashes become a comma or a space. */
export function cleanText(input: string): string {
  if (!input) return '';
  return input
    .replace(RANGE_NEXT, ' to ')
    .replace(OTHER_EN, ' ')
    .replace(ANY_EM, ', ')
    // ASCII hyphen used as a dash (with spaces), for example "Park - North End".
    .replace(/\s+-\s+/g, ', ')
    .replace(/,\s*,/g, ',')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

// Proper place names keep their official hyphens.
const PROTECTED_HYPHENS = [
  'Croton-on-Hudson',
  'Hastings-on-Hudson',
];

/**
 * Body copy cleaner: dashes as in cleanText, and hyphenated word phrases become spaced words
 * ("dog-park" to "dog park"), except official place names. Numbers like phone numbers are untouched.
 */
export function cleanBody(input: string): string {
  // Researcher shorthand becomes plain visitor language. Wording only; no fact changes.
  let s = cleanText(input)
    .replace(/\b(?:as of|in|during) this (?:pass|verification)\b/gi, 'as of our last check')
    .replace(/\bthis (?:pass|verification)\b/gi, 'our last check');
  const keep: string[] = [];
  PROTECTED_HYPHENS.forEach((p, i) => {
    s = s.split(p).join(`\u0000${i}\u0000`);
    keep[i] = p;
  });
  s = s.replace(/([A-Za-z])-(?=[A-Za-z])/g, '$1 ');
  s = s.replace(/\u0000(\d+)\u0000/g, (_m, i: string) => keep[Number(i)]);
  return s;
}

/** Split a ;-separated rules list into readable items. */
export function splitList(input: string): string[] {
  return cleanBody(input)
    .split(/;\s+/)
    .map((x) => x.trim().replace(/\.$/, ''))
    .filter(Boolean)
    .map((x) => x.charAt(0).toUpperCase() + x.slice(1));
}

// ---------- Amenities ----------

export type AmenityState = 'yes' | 'no' | 'detail' | 'unknown';

export function amenityState(value: string): AmenityState {
  const v = (value || '').trim().toLowerCase();
  if (!v) return 'unknown';
  if (/^yes\b/.test(v)) return 'yes';
  if (/^no\b/.test(v)) return 'no';
  return 'detail';
}

/** Human text for an amenity value: "Yes", "No", the detail sentence, or "Not listed". */
export function amenityText(value: string): string {
  const v = (value || '').trim();
  if (!v) return 'Not listed';
  if (/^yes$/i.test(v)) return 'Yes';
  if (/^no$/i.test(v)) return 'No';
  const body = cleanBody(v);
  return body.charAt(0).toUpperCase() + body.slice(1);
}

// ---------- Sources and public notes ----------

export function isUrl(s: string): boolean {
  return /^https?:\/\//i.test(s.trim());
}

/** Pull URLs out of a free text source field. */
export function extractUrls(input: string): string[] {
  if (!input) return [];
  const found = input.match(/https?:\/\/[^\s;,]+/g) || [];
  return Array.from(new Set(found.map((u) => u.replace(/[).]+$/, ''))));
}

export function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

// Sentences in the notes field that are research instructions rather than visitor facts.
const INTERNAL_NOTE = /\b(do not|confirm|not treated as|not used as|should not|recheck|before publishing|this verification|this pass|included because)\b/i;
// Upper case status markers the researcher put at the start of a note, such as "CLOSED." or "NOT a fenced dog run."
const INTERNAL_MARKER = /^(CLOSED|SEASONAL|UNCERTAIN|NOT)\b/;

/** Visitor facing sentences from the notes field. Research instructions are dropped. */
export function publicNotes(run: WestchesterRun): string[] {
  if (!run.notes) return [];
  return run.notes
    .split(/(?<=[.])\s+(?=[A-Z])/)
    .map((s) => s.trim())
    .filter((s) => s && !INTERNAL_NOTE.test(s) && !INTERNAL_MARKER.test(s))
    .map(cleanBody);
}

/**
 * Visitor facing version of a long data field (hours, access, permit cost, address notes).
 * The first sentence is always kept, since it carries the fact. Later sentences that are
 * research instructions ("should not be used", "not treated as official") are dropped.
 */
export function publicText(input: string): string {
  if (!input) return '';
  const parts = input.split(/(?<=[.])\s+(?=[A-Z])/).map((s) => s.trim()).filter(Boolean);
  const kept = parts.filter((s, i) => i === 0 || (!INTERNAL_NOTE.test(s) && !INTERNAL_MARKER.test(s)));
  return cleanBody(kept.join(' '));
}

/** Short label for a source link: host plus path, so two links on one site stay distinct. */
export function sourceLabel(url: string): string {
  try {
    const u = new URL(url);
    // Not decoded on purpose: one source path holds an encoded en dash.
    const p = u.pathname.replace(/\/+$/, '');
    const label = `${u.hostname.replace(/^www\./, '')}${p}`;
    return label.length > 60 ? `${label.slice(0, 57)}...` : label;
  } catch {
    return url;
  }
}

/** A Google rating is shown only when both numbers exist and the research notes do not ask for a recheck first. */
export function showableRating(run: WestchesterRun): { rating: number; count: number } | null {
  if (run.google_rating == null || run.google_review_count == null) return null;
  if (/confirm/i.test(run.rating_notes)) return null;
  return { rating: run.google_rating, count: run.google_review_count };
}

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  return `${months[m - 1]} ${d}, ${y}`;
}

/** First sentence of a field, cleaned, for compact card text. */
export function firstSentence(input: string): string {
  const s = cleanBody(input);
  const m = s.match(/^(.+?[.])(\s+[A-Z(]|$)/);
  return (m ? m[1] : s).trim();
}

/**
 * Plain visitor hours: the clock or dawn to dusk line, without research attribution
 * such as "is listed as park hours by Westchester Magazine".
 */
export function displayHours(input: string): string {
  if (!input) return '';
  let s = firstSentence(input);
  s = s.replace(/\s+is listed as (?:park|dog park|operating) hours by\b[\s\S]*$/i, '');
  const listedAs = s.match(/^Listed as\s+(.+?)(?:\s+in secondary|\s*;|\.|$)/i);
  if (listedAs) s = listedAs[1].trim();
  s = s.replace(/\s*\(listed hours for [^)]+\)\s*/i, ' ');
  s = s.replace(/\s*;\s*not confirmed[\s\S]*$/i, '');
  return s.replace(/[.;,\s]+$/g, '').trim();
}

/** Short muted source label for hours_source (host or plain text). */
export function hoursSourceLabel(hoursSource: string): string | null {
  if (!hoursSource?.trim()) return null;
  const urls = extractUrls(hoursSource);
  if (urls.length > 0) {
    const host = hostOf(urls[0]);
    if (/westchestermagazine/i.test(host)) return 'Westchester Magazine';
    return host;
  }
  const cleaned = cleanBody(hoursSource);
  if (/secondary/i.test(cleaned)) return 'Secondary listings';
  return cleaned.length > 48 ? `${cleaned.slice(0, 45)}...` : cleaned;
}

export function directionsUrl(run: WestchesterRun): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${run.latitude},${run.longitude}`;
}

export function osmEmbedUrl(lat: number, lng: number): string {
  const dLat = 0.006;
  const dLng = 0.009;
  const bbox = [lng - dLng, lat - dLat, lng + dLng, lat + dLat].map((n) => n.toFixed(5)).join('%2C');
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`;
}

// ---------- Slim records for client components (map, filters, near me) ----------

export interface MapRun {
  id: string;
  name: string;
  town: string;
  path: string;
  lat: number;
  lng: number;
  status: RunStatus;
  statusText: string;
  typeText: string;
  features: Record<FilterKey, FeatureState>;
  /** Path of the run's illustrative photo (public/images/westchester), or null. */
  photo: string | null;
  /** State abbreviation for map popups. Defaults to NY. */
  state?: string;
}

export function toMapRun(run: RunWithSlugs): MapRun {
  const season = seasonText(run);
  return {
    id: run.id,
    name: run.name,
    town: run.town,
    path: run.path,
    lat: run.latitude,
    lng: run.longitude,
    status: run.status,
    statusText: season ? `${statusLabel(run.status)}: ${season}` : statusLabel(run.status),
    typeText: typeLabel(run.type),
    features: classifyAll(run),
    photo: runPhoto(run.id)?.src ?? null,
    state: 'NY',
  };
}

/** Points for "Near me": only runs that can be recommended now (never closed or uncertain). */
export function nearMePoints(): MapRun[] {
  return recommendableRuns.map(toMapRun);
}

export function osmLinkUrl(lat: number, lng: number): string {
  return `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=17/${lat}/${lng}`;
}
