# Milestone 2 report: Homepage, search, near me, map and filters

Branch: `westchester-build`. Not pushed, not deployed. Date: 2026-11-27.

## What was built

1. **ZIP data**: `data/westchester/zips.json`
   - 49 standard delivery ZIPs, each with its USPS city name (`place`) and the towns.json slugs it covers (`towns`).
   - Hamlet ZIPs point to the town that contains them: Hartsdale to Greenburgh, Purchase to Harrison, Mohegan Lake, Shrub Oak and Yorktown Heights to Yorktown, and Cortlandt Manor to Cortlandt.
   - Two ZIPs cover two towns: 10591 (Tarrytown and Sleepy Hollow) and 10607 (Greenburgh and White Plains).
   - 4 place aliases: North Castle to Armonk, New Castle to Millwood, Bedford to Bedford Hills, North Tarrytown to Sleepy Hollow. Each has a note saying why.
   - Has `source`, `mapping_note` and `verified_date` fields. See known gap 1 about the source.
2. **Pure helpers**. These have no data imports, so the test script can import them directly.
   - `src/lib/search.ts`:
     - It normalizes what the visitor types. Case, hyphens and punctuation are ignored, and trailing "NY" or "New York", "Village of" and "Mt" are handled.
     - A 5 digit ZIP or ZIP+4 resolves through zips.json.
     - A town's own name always wins. ZIP place names and aliases come next, then a short unambiguous prefix ("new roch").
     - It returns `match` (one or more towns), `unknown_zip`, `none` or `empty`.
   - `src/lib/filters.ts`:
     - `classifyAmenity` returns yes, no, reported or unknown. A blank value is unknown, never no. A value marked "(secondary)" is "reported", and it does not match a filter.
     - `classifyFree` returns yes when the data says Free or $0, or says the official pages state no fee or permit, and only if no fee above $0 and no nonresident fee appears.
     - `passesFilters` matches only confirmed yes values.
   - `src/lib/geo.ts`:
     - haversine, `formatMiles` and `rankByDistance`, moved out of westchester.ts. westchester.ts re-exports them, so nothing else changed.
     - `geoFailureFromCode` and `geoFailureMessage` turn each geolocation failure into a message.
   - `src/lib/searchData.ts`: the server side loader that feeds towns and zips to the search box.
   - `src/lib/westchester.ts`: adds `MapRun`, `toMapRun` and `nearMePoints()`. Near me only uses runs that can be recommended now, so it never includes closed or uncertain runs.
3. **Client components** in `src/components/westchester/`:
   - `TownSearch.tsx`: a labelled search form.
     - Suggestions come from a datalist of towns and places.
     - One match goes straight to `/westchester/<town>`. Several matches show links ("ZIP 10591 (Tarrytown) covers more than one town: Tarrytown, Sleepy Hollow").
     - A miss gets a friendly message that links the hub and NYC. The message area is an aria live region.
   - `NearMe.tsx`: a "Dog runs near me" button that uses browser geolocation.
     - It lists the 5 nearest open runs with "about X miles", and Playland shows its season.
     - If permission is denied, the request times out, location is unavailable or the browser has no geolocation, it shows a message pointing to the town or ZIP search and a link to every Westchester run. It never uses `alert()`.
     - If the nearest run is more than 15 miles away, it says the visitor seems to be outside Westchester and links NYC dog parks.
   - `RunMap.tsx`: a Leaflet map with OpenStreetMap tiles (no key, attribution shown).
     - Leaflet loads only on the client.
     - Pins are green for open runs and yellow for the seasonal one. Each popup shows the name, town, status, type and a link to the run page.
     - Scroll wheel zoom is off so the page scrolls normally.
   - `WestchesterExplorer.tsx`: 5 filter chips (Free (no permit fee), Small dog area, Water, Shade, Fenced). Each chip is a real checkbox with a focus ring and shows its confirmed count.
     - Filters combine with AND. The map and the card list update together.
     - It says how many runs are hidden and why, and gives a tally for each active filter (confirmed, listed as no, mentioned only by directory sites, not listed).
     - It explains that unknown is not no.
     - The cards are the same server rendered `RunCard`s used in M1, passed in as props.
4. **`/westchester` hub**: new "Find the dog run closest to you" box (search and Near me), and a "Dog park map: open dog runs in Westchester" section that replaces the old static grid.
   - The explorer holds the 25 open runs (24 open plus Playland). Bronxville stays in "Closed right now" below it and is not on the map or in the filter data. Larchmont is in neither.
   - All other M1 content is unchanged.
5. **Homepage `/`**: the old NYC hero is replaced. It had emoji, an em dash and claims such as "#1" and "safety ratings".
   - New hero: H1 "Find dog runs near me, with hours and permit rules", an intro whose counts come from the data, the search box, the Near me button and the run illustration.
   - "Popular dog runs in Westchester": the 6 open runs with the most Google reviews for the dog park itself, using only ratings that `showableRating` allows. These are Paws Place, Peekskill, Yorktown Paw Park, Bark Dog Park, Pleasantville and Ridge Hill. The method is stated in one sentence.
   - "Dog parks in New York City": links to `/parks` and all 5 `/nyc/[borough]` pages.
   - Below that, the existing NYC stats row, the ball game, the NYC directory grid, trails, swimming and About sections are kept as they were.
   - The homepage title and description were updated to cover both markets. M4 will tune their lengths.
6. **HeroGameSection**: changed the game's "NYC's Ultimate Dog Park Directory" heading from `<h1>` to `<h2>`, with the same class and style, so the homepage has one H1. No other change to the game.
7. **CSS**: `.wc-pin` map pin styles in globals.css.
8. **Dependency**: `leaflet` ^1.9.4 and `@types/leaflet` (dev). Both are free, with no key.
9. **Tests**:
   - `scripts/verify-m2.mjs` is new.
   - `scripts/verify-m1.mjs` had a path bug: a folder name with a space broke `new URL().pathname`. I fixed it with `fileURLToPath`, and the M1 checks run again.

## Files changed

New:
- `data/westchester/zips.json`
- `src/lib/geo.ts`, `src/lib/filters.ts`, `src/lib/search.ts`, `src/lib/searchData.ts`
- `src/components/westchester/{TownSearch,NearMe,RunMap,WestchesterExplorer}.tsx`
- `scripts/verify-m2.mjs`, `reports/milestone-2.md`

Modified:
- `src/app/page.tsx`, `src/app/westchester/page.tsx`
- `src/lib/westchester.ts`, `src/app/globals.css`
- `src/components/HeroGameSection.tsx` (h1 to h2 only)
- `package.json`, `package-lock.json` (leaflet)
- `scripts/verify-m1.mjs` (path fix)

Not committed: `src/data/park-photos.json`. The prebuild rewrites its whitespace, and restoring it with `git checkout` needed approval in this session. This is the same as in M1.

## Done tests

| Test | Result | Output summary |
| --- | --- | --- |
| `npm run build` | PASS | "Generating static pages (109/109)". `/` and `/westchester` are static. 27 run pages, 34 town pages and all NYC routes are listed as in M1. |
| `npx tsc --noEmit` | PASS | No output, exit 0. The whole project is clean. |
| Search resolves every town in towns.json to a page | PASS | 34 towns, each tested with 7 spellings (as written, lower, upper, "Name, NY", "Name new york", slug, slug with spaces), which is 238 queries. Each resolves to exactly its own town, and each target `.next/server/app/westchester/<slug>.html` exists. My first run caught "White Plains" and "Tarrytown" also matching a second town through ZIP place names. That is fixed: a town's own name now always wins. |
| Search resolves every ZIP in zips.json to a page | PASS | 49 ZIPs, each tested as typed, as ZIP+4 and with spaces. Each resolves to exactly its listed towns, and every target page is built. |
| ZIP coverage and cross checks | PASS | Every one of the 34 towns has at least one ZIP. All 27 run addresses have a ZIP that is in zips.json and maps to the run's own town. All 4 aliases resolve. |
| Misses fail gracefully | PASS | "10001" returns unknown_zip, "Boston" returns none, and a blank query returns empty. Each has a message with links. |
| Filters only use known values | PASS | For all 27 runs and 5 filters: every blank value is unknown, every yes comes from a value starting with "yes", and every no comes from "no". No free = yes has a fee above $0. A run never passes a filter unless its state is yes. Full table below. |
| Hub filter, map and data checks | PASS | All 5 filter inputs are present. The explorer starts at 25 of 25. The map region, search form and Near me button are present. All 25 open run ids are in the serialized map data. Larchmont and Bronxville ids are not. Bronxville is still listed under "Closed right now". |
| Homepage checks | PASS | Search, Near me, links to `/westchester`, `/parks` and `/nyc/brooklyn`, and the game canvas are present. There is exactly 1 H1. All 6 featured runs are present, and Bronxville and Larchmont are not featured. |
| Near me handles denied permission | PASS (unit level). See note. | Error code 1 maps to denied, 2 to unavailable and 3 to timeout. A browser with no geolocation maps to unsupported. All 4 messages point to the town or ZIP search, and the component adds a link to the hub. Ranking from Scarsdale returns 5 runs in distance order, and the points never include Bronxville or Larchmont. **Not done: a live browser click test.** I started `next start` on port 3100 to run one with Playwright (deny permission, click, read the message), but the Playwright tool needed approval in this non interactive session, so the click was never run in a browser. The denied path in `NearMe.tsx` is the error callback of `getCurrentPosition`, and it sets the state that renders the message. |
| No dashes or emoji | PASS for new and touched work | The spec grep (now also over zips.json) finds only pre existing NYC lines: `src/app/dog-rules/page.tsx:11,17,18,45`, `src/components/HeroGameSection.tsx:240,333` (the game title also has emoji), and `src/components/TopParksCarousel.tsx:14`. The homepage line 34 em dash from M1 is gone with the old hero. The HeroGameSection lines are left as they were for the M5 cleanup, as the architect directed. The script also scans every new or touched file, and the rendered text of `/westchester` and of the new homepage sections (hero, featured, NYC link): 0 dashes and 0 emoji. |
| M1 regression (`node scripts/verify-m1.mjs`) | PASS | "ALL CHECKS PASSED". |
| ESLint on new and touched files | PASS | `npx eslint` on the 11 files returns nothing. |

`node scripts/verify-m2.mjs` final output: **968 passed, 0 failed**.

### Filter classification (from the script)

| Run | Status | Free | Small | Water | Shade | Fenced |
| --- | --- | --- | --- | --- | --- | --- |
| Bark Dog Park | open | no | yes | yes | unknown | yes |
| Battle Hill Park Dog Park | open | no | unknown | unknown | unknown | unknown |
| East Rumbrook Dog Park | open | unknown | yes | yes | unknown | yes |
| Trevor Park Dog Park | open | unknown | yes | yes | unknown | yes |
| Ridge Hill Dog Park | open | yes | unknown | unknown | unknown | yes |
| Paws Place Dog Park at Ward Acres | open | no | yes | reported | yes | yes |
| Bark Park at Harbor Island Park | open | no | unknown | unknown | unknown | yes |
| Abendroth Dog Park | open | unknown | yes | reported | unknown | yes |
| Harrison Dog Park | open | unknown | yes | unknown | unknown | yes |
| Kingsland Point Park Dog Park | open | no | yes | reported | unknown | yes |
| Black Rock Park Dog Park | open | no | unknown | unknown | unknown | yes |
| Cedar Lane Dog Park | open | no | yes | unknown | reported | yes |
| Ryder Park Dog Run | open | no | unknown | unknown | unknown | unknown |
| Peekskill Dog Park | open | unknown | yes | reported | unknown | yes |
| Pleasantville Dog Park | open | unknown | unknown | unknown | unknown | yes |
| Elmsford Dog Park | open | unknown | yes | unknown | reported | yes |
| Canine Commons at Beaver Dam Park | open | no | yes | unknown | unknown | yes |
| Cortlandt Dog Park | open | unknown | yes | unknown | unknown | yes |
| Yorktown Paw Park | open | unknown | yes | unknown | unknown | yes |
| Somers Dog Park | open | unknown | unknown | unknown | unknown | yes |
| North Castle Community Park Dog Park | open | yes | yes | unknown | unknown | yes |
| Ardsley Dog Park | open | unknown | unknown | unknown | unknown | unknown |
| Bronxville Dog Park | closed | unknown | no | unknown | unknown | no |
| Playland Dog Beach | seasonal | yes | no | unknown | unknown | unknown |
| Rye Town Park Off-Leash Area (North End Hill) | open | no | no | unknown | unknown | no |
| Gedney Park (trail off-leash) | open | unknown | no | unknown | unknown | no |
| Larchmont Dog Beach (unverified) | uncertain | unknown | unknown | unknown | unknown | unknown |

Confirmed counts shown on the chips (25 open runs): Free 3, Small dog area 14, Water 3, Shade 1, Fenced 19. Bronxville and Larchmont are not in the explorer.

### Rendered text quotes (from `.next/server/app`)

**Homepage hero**
> "Westchester County and New York City. Find dog runs near me, with hours and permit rules. We list 26 dog runs and dog parks in 22 Westchester towns, plus our New York City favorites. Each listing shows the hours, permit cost and small dog area as the town or park publishes them. [Town or ZIP code] Find dog runs. Dog runs near me."
> "Popular dog runs in Westchester. The open Westchester runs with the most Google reviews for the dog park itself, as of November 27, 2026."

**Hub**
> "Show only runs that list: Free (no permit fee) (3), Small dog area (14), Water (3), Shade (1), Fenced (19). A filter only shows runs where our sources confirm that feature. When a feature is not listed, or only a directory site mentions it, we count it as unknown, not as a no, so a hidden run may still have it. Showing 25 of 25 open dog runs."

## Page counts

There are 109 static pages, unchanged from M1. No routes were added in M2.

## Known gaps

1. **The ZIP list was not fetched from a live source.** curl, WebFetch and the fetch agent were all denied in this non interactive session. The 49 ZIPs and USPS city names are from my reference knowledge. The `source` field says so and names USPS as the source to check. Every ZIP in the 27 run addresses matches, but the rest should be checked against USPS or the Census ZCTA files before launch, like the town coordinates were in M1. The list leaves out ZIPs for places with no towns.json entry, such as Chappaqua, Katonah, Valhalla, Thornwood, Hawthorne, Rye Brook and Bedford village. Those return "not one of the Westchester ZIP codes we cover yet" with links.
2. **No live browser test of Near me, the map or the filters.** Playwright needed approval. The checks are at the logic level and the built HTML level. Someone should click through once in a browser: deny location, allow location, toggle each filter, and confirm the map tiles load.
3. **"Free" is a judgment call on 4 runs. Please confirm.**
   - Black Rock Park (Croton): the permit is $0, but a Village Photo ID card that costs $9 or more is required, so I marked it not free.
   - Cedar Lane and Ryder Park (Ossining): free for residents, with a fee for nonresidents, so I marked them not free.
   - North Castle (Armonk) and Playland: the data says the official pages state no fee or permit, so I marked them free.
4. **Water and shade "reported" values do not count.** These are fountains or shade mentioned only by Live and Play in Westchester or Westchester Magazine (marked "(secondary)"). They do not match the filter, so Water shows 3 and Shade shows 1. Trevor Park's water yes comes from the Yonkers Times. The data marks it "yes", so it counts.
5. Near me covers Westchester only. The NYC park coordinates in `src/data/dogParks.ts` look approximate: Corlears Hook and Gantry Plaza plot in the wrong spots. So NYC parks are not ranked, and visitors far from Westchester get a link to NYC dog parks instead.
6. The map is not keyboard friendly for every pin. Markers are focusable, but the card list below it is the main accessible alternative. M5 covers accessibility.
7. Pre existing dashes and emoji in the NYC files and in the game title wait for M5, as directed. The homepage still has hyphenated NYC copy in the kept sections ("late-night", "dog-friendly").
8. The root layout still injects the NYC era `og:title` and keywords on every page (M4).

## Questions for the architect

1. Do you agree with the free filter calls in known gap 3, especially Croton (permit $0, but a paid ID card is required)?
2. Should "reported" features (from secondary sources) get their own opt in, such as "include features mentioned by other sites"? Or should the filter stay strict, as now?
3. Is "Popular dog runs in Westchester" (ranked by number of Google reviews) fine as the homepage feature? Or do you want a different rule, or to wait for the M4 best list?
4. Should ZIPs for places with no town page (Chappaqua, Katonah, Valhalla and others) go to the nearest town page, or get new town pages later?

## Architect decisions

1. Free calls stand as made: Croton and Ossining are not free, Armonk and Playland are free.
2. Filters stay strict to verified sources. No opt in for reported features for now.
3. Most Google reviews is fine for the homepage feature until the M4 best list replaces it.
4. ZIPs for places with no town page should route to the nearest town page. Implement at the start of M3.
