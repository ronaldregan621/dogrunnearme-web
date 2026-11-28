// Server side loader for the search box props (towns.json and zips.json).

import zipsFile from '../../data/westchester/zips.json';
import { towns } from './westchester';
import type { PlaceAlias, SearchTown, ZipEntry } from './search';

const file = zipsFile as unknown as { zips: ZipEntry[]; aliases: PlaceAlias[] };

export const searchTowns: SearchTown[] = towns.map((t) => ({ name: t.name, slug: t.slug }));
export const searchZips: ZipEntry[] = file.zips.map((z) => ({ zip: z.zip, place: z.place, towns: z.towns }));
export const searchAliases: PlaceAlias[] = file.aliases.map((a) => ({ name: a.name, town: a.town }));
