// Town name and ZIP search. Pure functions, no data imports: the caller passes towns.json and zips.json.

export interface SearchTown {
  name: string;
  slug: string;
}

export interface ZipEntry {
  zip: string;
  place: string;
  towns: string[];
  /** nearest_town: the place has no page, so it goes to the closest town page. in_town: a hamlet inside a town with a page. */
  routing?: 'nearest_town' | 'in_town';
  /** Straight line miles from the place center to the town page center, for nearest_town. */
  miles?: number;
}

export interface PlaceAlias {
  name: string;
  town: string;
  routing?: 'nearest_town';
  miles?: number;
}

/** A searched place with no page of its own, sent to the closest town page. */
export interface NearestPlace {
  /** Value for the ?from= parameter on the town page: the ZIP, or the slug of the place name. */
  key: string;
  place: string;
  zip?: string;
  town: string;
  miles: number;
}

export interface SearchIndex {
  towns: SearchTown[];
  bySlug: Map<string, SearchTown>;
  byName: Map<string, SearchTown[]>;
  byZip: Map<string, ZipEntry>;
  nearestByName: Map<string, NearestPlace>;
}

export type SearchResult =
  | { kind: 'empty' }
  | { kind: 'match'; via: 'town' | 'place' | 'zip'; label: string; towns: SearchTown[]; nearest?: NearestPlace }
  | { kind: 'unknown_zip'; zip: string }
  | { kind: 'none'; query: string };

export function townHref(slug: string): string {
  return `/westchester/${slug}`;
}

/** Lower case, hyphens and punctuation to spaces, and drop a trailing "NY" or "New York". */
export function normalizeQuery(input: string): string {
  return input
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\b(ny|new york|westchester|county|usa)\b/g, ' ')
    .replace(/\b(village|town|city|hamlet) of\b/g, ' ')
    .replace(/\bmt\b/g, 'mount')
    .replace(/\s+/g, ' ')
    .trim();
}

export function buildSearchIndex(towns: SearchTown[], zips: ZipEntry[], aliases: PlaceAlias[] = []): SearchIndex {
  const bySlug = new Map(towns.map((t) => [t.slug, t]));
  const byName = new Map<string, SearchTown[]>();
  const add = (name: string, town: SearchTown | undefined) => {
    if (!town) return;
    const key = normalizeQuery(name);
    const list = byName.get(key) || [];
    if (!list.some((t) => t.slug === town.slug)) list.push(town);
    byName.set(key, list);
  };
  for (const t of towns) add(t.name, t);
  for (const a of aliases) add(a.name, bySlug.get(a.town));
  for (const z of zips) for (const s of z.towns) add(z.place, bySlug.get(s));
  const byZip = new Map(zips.map((z) => [z.zip, z]));
  const nearestByName = new Map<string, NearestPlace>();
  for (const n of nearestPlaces(zips, aliases)) {
    const key = normalizeQuery(n.place);
    // A place whose name is also a town name is never a nearest place.
    if (towns.some((t) => normalizeQuery(t.name) === key)) continue;
    if (!nearestByName.has(key)) nearestByName.set(key, n);
  }
  return { towns, bySlug, byName, byZip, nearestByName };
}

export function placeKey(name: string): string {
  return normalizeQuery(name).replace(/ /g, '-');
}

/** Every place that routes to its closest town page, from ZIPs and aliases. */
export function nearestPlaces(zips: ZipEntry[], aliases: PlaceAlias[] = []): NearestPlace[] {
  const out: NearestPlace[] = [];
  for (const z of zips) {
    if (z.routing !== 'nearest_town' || z.miles == null || !z.towns[0]) continue;
    out.push({ key: z.zip, place: z.place, zip: z.zip, town: z.towns[0], miles: z.miles });
  }
  for (const a of aliases) {
    if (a.routing !== 'nearest_town' || a.miles == null) continue;
    out.push({ key: placeKey(a.name), place: a.name, town: a.town, miles: a.miles });
  }
  return out;
}

/** Link to a town page, with ?from= when the visitor searched for a place that has no page. */
export function resultHref(slug: string, nearest?: NearestPlace): string {
  return nearest && nearest.town === slug ? `${townHref(slug)}?from=${encodeURIComponent(nearest.key)}` : townHref(slug);
}

export function resolveSearch(input: string, index: SearchIndex): SearchResult {
  const raw = input.trim();
  if (!raw) return { kind: 'empty' };

  const zipMatch = raw.match(/^(\d{5})(?:-\d{4})?$/);
  if (zipMatch) {
    const entry = index.byZip.get(zipMatch[1]);
    if (!entry) return { kind: 'unknown_zip', zip: zipMatch[1] };
    const towns = entry.towns.map((s) => index.bySlug.get(s)).filter((t): t is SearchTown => Boolean(t));
    if (!towns.length) return { kind: 'unknown_zip', zip: entry.zip };
    const nearest =
      entry.routing === 'nearest_town' && entry.miles != null
        ? { key: entry.zip, place: entry.place, zip: entry.zip, town: towns[0].slug, miles: entry.miles }
        : undefined;
    return { kind: 'match', via: 'zip', label: `${entry.zip} (${entry.place})`, towns, nearest };
  }

  const q = normalizeQuery(raw);
  if (!q) return { kind: 'none', query: raw };

  // A town's own name always wins over a ZIP place name that covers several towns.
  const town = index.towns.find((t) => normalizeQuery(t.name) === q || t.slug === raw.toLowerCase());
  if (town) return { kind: 'match', via: 'town', label: raw, towns: [town] };

  const exact = index.byName.get(q);
  if (exact && exact.length) {
    const near = exact.length === 1 ? index.nearestByName.get(q) : undefined;
    return { kind: 'match', via: 'place', label: raw, towns: exact, nearest: near && near.town === exact[0].slug ? near : undefined };
  }

  // One unambiguous prefix, for example "hastings" or "new roch".
  const prefix = Array.from(index.byName.entries()).filter(([k]) => k.startsWith(q));
  const unique = new Map<string, SearchTown>();
  for (const [, list] of prefix) for (const t of list) unique.set(t.slug, t);
  if (q.length >= 3 && unique.size >= 1 && unique.size <= 3) {
    const list = Array.from(unique.values());
    const near = prefix.length === 1 && list.length === 1 ? index.nearestByName.get(prefix[0][0]) : undefined;
    return { kind: 'match', via: 'place', label: raw, towns: list, nearest: near && near.town === list[0].slug ? near : undefined };
  }
  return { kind: 'none', query: raw };
}

/** Names to offer as the visitor types: towns first, then other place names. */
export function searchSuggestions(index: SearchIndex, zips: ZipEntry[], aliases: PlaceAlias[] = []): string[] {
  const names = new Set<string>(index.towns.map((t) => t.name));
  for (const a of aliases) names.add(a.name);
  for (const z of zips) names.add(z.place);
  return Array.from(names).sort((a, b) => a.localeCompare(b));
}
