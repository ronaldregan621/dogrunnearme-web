// Server side loader for the search box props (towns.json and zips.json).

import zipsFile from '../../data/westchester/zips.json';
import { towns } from './westchester';
import { nearestPlaces, type NearestPlace, type PlaceAlias, type SearchTown, type ZipEntry } from './search';

const file = zipsFile as unknown as { zips: ZipEntry[]; aliases: PlaceAlias[] };

export const searchTowns: SearchTown[] = towns.map((t) => ({ name: t.name, slug: t.slug }));
export const searchZips: ZipEntry[] = file.zips.map((z) => ({
  zip: z.zip,
  place: z.place,
  towns: z.towns,
  ...(z.routing ? { routing: z.routing } : {}),
  ...(z.miles != null ? { miles: z.miles } : {}),
}));
export const searchAliases: PlaceAlias[] = file.aliases.map((a) => ({
  name: a.name,
  town: a.town,
  ...(a.routing ? { routing: a.routing } : {}),
  ...(a.miles != null ? { miles: a.miles } : {}),
}));

/** Places with no page of their own that route to this town page, for the "You searched for" notice. */
export function nearestPlacesFor(townSlug: string): NearestPlace[] {
  return nearestPlaces(searchZips, searchAliases).filter((n) => n.town === townSlug);
}
