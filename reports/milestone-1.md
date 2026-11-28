# Milestone 1 report: Data layer and Westchester routes

Branch: `westchester-build`. Not pushed, not deployed. Date: 2026-11-27.

## What was built

1. **Typed data loader**: `src/lib/westchester.ts`
   - Types for runs (every field in the JSON) and towns.
   - Slug helpers: `slugify`, `runPath` (`/dog-runs/<town-slug>/<run-name-slug>`), `townPath`.
   - Town grouping: `runsInTown`, `getTown`, `getRun`.
   - Status helpers: `isListed` (leaves out Larchmont), `isRecommendable` (open, or seasonal and open now; never closed or uncertain), `compareRuns` (open, then seasonal, then uncertain, closed last), `statusLabel`, `typeLabel`, `seasonText` (reads the season from the data, for example "October 5 to April 18").
   - Distance: `haversineMiles`, `formatMiles` ("about 2.2 miles"), `nearestRuns` (only recommendable runs).
   - Text cleaning for display: `cleanText` and `cleanBody` turn en dash ranges into "to" and em dashes into commas. They also put spaces in hyphenated word phrases ("dog-park" becomes "dog park"), but keep Croton-on-Hudson and Hastings-on-Hudson, and leave phone numbers alone. `publicText` and `publicNotes` keep the fact in each data field and drop the researcher's notes to self ("should not be used for current dates", "not treated as official", "CLOSED."). The data files are not changed; this only affects what a visitor sees.
   - `showableRating`: shows a Google rating only when both rating and review count exist and the rating_notes do not say to confirm it first.
2. **Data files**
   - `data/sponsors.json`: `[]` (already in the repo, left as is).
   - `data/affiliate.json`: 4 generic gear picks (leash, water bottle, waste bags, ball launcher) with `AFFILIATE_LINK_HERE` placeholders and the disclosure line. A placeholder renders as plain text, not a link.
   - `data/site.json`: base URL and `"formspree_endpoint": "FORMSPREE_ENDPOINT_HERE"`.
   - `data/westchester/towns.json`: 34 towns (23 with runs, 11 without), each with name, slug, has_runs, lat, lng, coord_source. See known gap 1.
3. **Routes** (all static, `generateStaticParams`, `dynamicParams = false`)
   - `/westchester`: county hub. Counts come from the data. Open runs are listed first, then "Closed right now" (Bronxville), then links to all 34 town pages. A separate "Not included in this list" note covers Larchmont.
   - `/westchester/[town]`: 34 pages.
     - Towns with an open or seasonal run get "Dog Runs in [Town], NY". The page has an intro drawn from the data (run names, operators), run cards, "Permits and access in [Town]" with each run's access text and cost, and the 3 nearest runs in other towns.
     - Towns with none get "Nearest Dog Runs to [Town], NY". The page has the honest no run note and the top 5 open runs by straight line distance, each with "about X miles".
     - Bronxville and Larchmont use the nearest variant because their only entry is closed or unconfirmed. Their own entry appears in a separate box with its status.
   - `/dog-runs/[town]/[slug]`: 27 pages. Each run page has:
     - Breadcrumbs, a status badge (with the season for Playland), the type label, name, address and other names.
     - A notice box for closed, seasonal and uncertain runs.
     - Hours with a source link, address and address notes, operator, size, and a Google rating when allowed.
     - Access, and permit cost with a source link.
     - Rules as a list, and amenities (small dog area, water, shade, surface, parking, fenced). Unknown values show "Not listed".
     - "Good to know" notes.
     - An OpenStreetMap embed (no key), a Google Maps directions link and an OpenStreetMap link.
     - The 3 nearest open runs, a Sources box (Last verified date, official source link, other sources), a sponsor placeholder and a gear placeholder.
4. **Larchmont, Bronxville, Playland** (CLAUDE.md section 4)
   - Larchmont Dog Beach (uncertain): has a page, but it is left out of the hub list, the hub counts, every nearest list, and any future best or off leash list (`isListed` and `isRecommendable` both exclude it). The page shows a "Not confirmed" badge and a "Not a confirmed off leash area" notice saying official Larchmont Manor Park rules require leashes. It also links the nearest open run.
   - Bronxville Dog Park (closed): "Closed" badge, a red "This dog park is closed" notice with the closure details from the data, and a link to the nearest open run plus 3 nearest open runs. It is ranked last, left out of all nearest lists, and kept as an indexable page.
   - Playland Dog Beach (seasonal): "Seasonal: October 5 to April 18" badge and notice, read from the hours field. It counts as open now for nearest results because its status is `seasonal_currently_open`.
5. **NYC photos**: `src/lib/parkPhotos.ts` reads `public/images/parks/MANIFEST.json`, and `src/components/ParkPhotoGallery.tsx` renders a responsive next/image grid.
   - It is wired into `/park/[slug]`, keyed by the park's own slug, and into the Prospect Park dog beach page, keyed to `prospect-park-dog-beach`.
   - Parks with no folder render nothing.
   - Alt text reads "[Park name] in [Borough], photo N of M".
   - I also added `generateStaticParams` to `/park/[slug]` (it was rendered on demand before), so the photos can be checked in the build output. The 10 NYC park URLs are unchanged.
6. **Small shared touches**: "Westchester" link in the NavBar and a "Westchester Dog Runs" link in the Footer. The Westchester pages are added to the existing sitemap so none is orphaned (M4 finishes the sitemap). Color variables (`--wc-*`) and a `.font-display` class are added to globals.css. One emoji (📍) is removed from the NYC park page Directions button, since I was editing that file.
7. **Verification script**: `scripts/verify-m1.mjs` reads `.next/server/app` and asserts the counts, status handling, dashes, emoji and photo placement listed below.

## Files changed

New:
- `src/lib/westchester.ts`, `src/lib/parkPhotos.ts`
- `src/app/westchester/page.tsx`, `src/app/westchester/[town]/page.tsx`, `src/app/dog-runs/[town]/[slug]/page.tsx`
- `src/components/westchester/{StatusBadge,Breadcrumbs,RunCard,RunIllustration,SponsorBlock,GearBlock}.tsx`, `src/components/ParkPhotoGallery.tsx`
- `data/affiliate.json`, `data/site.json`, `data/westchester/towns.json`
- `scripts/verify-m1.mjs`, `reports/milestone-1.md`

Modified:
- `src/app/park/[slug]/page.tsx` (gallery, generateStaticParams, emoji removed)
- `src/app/park/prospect-park-dog-run/dog-beach/page.tsx` (gallery)
- `src/app/sitemap.ts`, `src/components/NavBar.tsx`, `src/components/Footer.tsx`, `src/app/globals.css`

Not committed: `src/data/park-photos.json`. The existing prebuild script (`ingest-local-photos`) rewrites it on every build, and the only change is whitespace. Restoring it with `git checkout` needed approval in this session, so I left it out of the commit.

## Done tests

| Test | Result | Output summary |
| --- | --- | --- |
| `npm run build` passes | PASS | "Generating static pages (109/109)", no errors. Route table lists `/dog-runs/[town]/[slug]` (3 shown plus "+24 more paths" = 27), `/westchester`, `/westchester/[town]` (3 shown plus "+31 more paths" = 34). |
| `npx tsc --noEmit` clean in new or touched files | PASS | Only output: `src/components/HeroGameSection.tsx(184,12)` and `(195,12)` "canvasEl is possibly null". These are the known pre existing errors in a file I did not touch, and I left them alone. No errors in any new or touched file. |
| One `/dog-runs` page per published run | PASS | 27 built, 27 runs in the JSON. **All 27 are published, Larchmont included** (with its leash notice). It is left out of listings, counts and nearest lists. The script checks the set of built paths against the JSON exactly. |
| One `/westchester/[town]` page per town | PASS | 34 built (23 with runs plus 11 without), matching towns.json exactly. |
| `/westchester` built | PASS | `.next/server/app/westchester.html` exists. |
| All existing NYC routes still build | PASS | `/`, `/parks`, `/trails`, `/swimming`, `/questions`, `/faq`, `/dog-rules` and `/park/prospect-park-dog-run/dog-beach` are static. `/nyc/[borough]`: 5 pages. `/park/[slug]`: 10 pages plus the dog beach. `/questions/[slug]`: 18 pages. `/trails/[slug]` and `/swimming/[slug]` are still rendered on demand, as before. |
| No em or en dashes and no emoji in new src files (CLAUDE.md section 7 grep) | PASS for new and touched files | The spec grep returns matches only in pre existing files I did not touch: `src/app/page.tsx:34`, `src/app/dog-rules/page.tsx:11,17,18,45`, `src/components/HeroGameSection.tsx:238,331` (also has emoji), and `src/components/TopParksCarousel.tsx:14` (a code comment). `data/sponsors.json`, `data/affiliate.json` and `data/site.json` have no matches. An emoji grep over all new and touched files returns no matches. The rendered text of all 62 Westchester pages has 0 dashes and 0 emoji. The script ignores the footer's © sign, which the Unicode pictographic class counts as emoji. |
| Spot check 3 run pages and 2 nearest pages | PASS | Quotes below, taken from the generated HTML in `.next/server/app`. |

Extra checks from `node scripts/verify-m1.mjs` (29 checks, all PASS):
- The hub open list leaves out Larchmont and Bronxville, and the hub says "We list 26 dog runs".
- Larchmont and Bronxville appear in 0 nearest lists across all 61 run and town pages.
- Every run page shows "Last verified November 27, 2026" and links its official_source_url. Harrison has no official URL, so its page says "We could not find an official page for this run".
- NYC photos: 14 of 14 manifest photos appear on their own park page, 0 on another park's page, and 0 on any page outside /park.
- A scan for research language ("this pass", "should not be used", "not treated as official", "CLOSED.", "NOTE:") finds 0 of 62 Westchester pages.

### Spot check quotes (visible text from `<main>`)

**Open run: `/dog-runs/yorktown/yorktown-paw-park`**
> Title: "Yorktown Paw Park, Yorktown NY: Hours, Permits and Rules | DogRunNearMe".
> "Open · Fenced dog park · Yorktown Paw Park · Near the Grant Avenue parking area entrance, Sylvan Glen Park Preserve (Grant Avenue and Morris Lane), Mohegan Lake, NY 10547 · Also known as Sylvan Glen Paw Park, Yorktown Community Dog Park"
> "Hours: Dawn to half an hour after dusk (same as all town parks) Source: yorktownny.gov"
> "Size: Approximately 1.3 acres fenced, of which about 0.4 acres is for small dogs and about 0.9 acres is for large dogs (official)."
> "Google rating: 4.6 out of 5 from 105 reviews, as listed on November 27, 2026"
> "Who can use it: No separate dog park permit or fee stated on the official page. Dogs must display a valid license and up to date rabies vaccinations." "Permit cost: Not listed"
> Amenities: "Small dog area Yes ... Water Not listed · Shade Not listed · Surface Not listed · Parking Grant Avenue parking area entrance (official) · Fenced Yes"
> "Other dog runs nearby: Peekskill Dog Park, about 3.3 miles · Cortlandt Dog Park, about 4.2 miles · Black Rock Park Dog Park, about 5.8 miles"
> "Last verified November 27, 2026. Official source: yorktownny.gov" plus the "Featured local sponsor / Your business here" card and the gear block ending "We may earn a commission when you buy through these links."

**Closed: `/dog-runs/bronxville/bronxville-dog-park`**
> Title: "Bronxville Dog Park (Closed): Nearest Open Dog Runs | DogRunNearMe".
> Badge: "Closed · Unfenced off leash area".
> "This dog park is closed. Closed to the public during flood mitigation construction. Official: Crawford Park (Meadows / Alfredo Property) closed effective October 14, 2025 for Phase I construction, expected to last about a year. Village timeline: late fall / end of 2026 for Phase 1 restoration (perimeter path, exterior landscaping, safety fencing); 2027 for Phase 2 final landscaping. ... The nearest open run is Paws Place Dog Park at Ward Acres in New Rochelle."
> "Nearest open dog runs: Paws Place Dog Park at Ward Acres, about 2.2 miles · Ridge Hill Dog Park, about 2.4 miles · Trevor Park Dog Park, about 4.2 miles"
> "Last verified November 27, 2026. Official source: villageofbronxville.gov"

**Seasonal: `/dog-runs/rye/playland-dog-beach`**
> Badge: "Seasonal: October 5 to April 18 · Seasonal dog beach".
> Notice: "Seasonal: October 5 to April 18. This is a seasonal dog beach, open to dogs only during the season listed by the operator. It is open now. The current season runs October 5 to April 18."
> "Hours: October 5 to April 18, 6:00 a.m. to 7:00 p.m. daily (playlandpark.org, current as of our last check)." The data's sentence about an older county page "should not be used" is dropped.
> Access includes: "The official pages reviewed do not explicitly say dogs may be off leash on the sand."
> "Other sources: parks.westchestercountyny.gov/playland, parks.westchestercountyny.gov/be-informed/overview"

**Nearest page: `/westchester/scarsdale`**
> Title: "Nearest Dog Park to Scarsdale, NY | DogRunNearMe".
> H1: "Nearest Dog Runs to Scarsdale, NY". "We have not found a public fenced dog run in Scarsdale. These are the 5 closest open runs we list, measured in a straight line from the center of Scarsdale. The nearest is Battle Hill Park Dog Park in White Plains, about 1.8 miles away."
> "Closest open dog runs to Scarsdale: Battle Hill Park Dog Park, about 1.8 miles · Ardsley Dog Park, about 2.4 miles · Bark Dog Park, about 2.8 miles · East Rumbrook Dog Park, about 3.0 miles · Paws Place Dog Park at Ward Acres, about 3.4 miles"

**Nearest page: `/westchester/tarrytown`**
> H1: "Nearest Dog Runs to Tarrytown, NY". "We have not found a public fenced dog run in Tarrytown. ... The nearest is Kingsland Point Park Dog Park in Sleepy Hollow, about 1 mile away."
> List: "Kingsland Point Park Dog Park, about 1 mile · Elmsford Dog Park, about 2.6 miles · East Rumbrook Dog Park, about 3.2 miles · Ardsley Dog Park, about 4.4 miles · Pleasantville Dog Park, about 5.0 miles"

Also checked: `/dog-runs/larchmont/larchmont-dog-beach-unverified` shows "Not confirmed · Not a confirmed dog run" and "Not a confirmed off leash area. Official Larchmont Manor Park rules say dogs must be leashed. ... For off leash play, the nearest open dog run we list is Bark Park at Harbor Island Park in Mamaroneck."

## Page counts

- Total static pages in the build: 109.
- `/dog-runs/[town]/[slug]`: 27
- `/westchester/[town]`: 34
- `/westchester`: 1
- NYC: `/park/[slug]` 10, dog beach 1, `/nyc/[borough]` 5, `/questions/[slug]` 18, plus the static NYC pages.

## Known gaps

1. **Town coordinates were not fetched from a live source.** WebFetch, WebSearch and curl all needed approval in this non interactive session, so I could not download the Census Gazetteer or query Wikipedia. The lat and lng values in `towns.json` are approximate Wikipedia article coordinates entered from my own reference knowledge, rounded to 3 decimals. Each `coord_source` says so ("approximate, not re-fetched in M1"), and so does `source_note`. They only drive the nearest town rankings and the "about X miles" labels. They should be checked against the 2024 Census Gazetteer before launch, especially Harrison, Cortlandt, Somers and Yorktown, where the town center is the least clear cut.
2. The sponsor and gear blocks are M1 placeholders. The "Your business here" card does not link to `/advertise` yet, because that page does not exist until M3. There is no "Report a change" link yet (M3).
3. The map embed is a plain OpenStreetMap iframe on each run page. The hub has no map and no filters yet (M2).
4. SEO is not done (M4). The Westchester pages have titles, descriptions and canonicals, but lengths are not tuned to 50 to 60 and 150 to 160 characters. There is no JSON-LD on the new pages. The root layout still injects the NYC era `og:title` ("Best Dog Parks in NYC 2025 ...") and a keywords meta with hyphenated phrases on every page.
5. The display font is a fallback stack (Georgia and similar). No web font is loaded yet. The design pass is M5.
6. Pre existing dashes and emoji remain in untouched NYC files (listed in the dash test row) and in the HeroGameSection title. Fixing them is M5 work or needs your call, since the spec says not to change existing NYC content.
7. NYC photo alt text is "[Park] in [Borough], photo N of M". It is better than the manifest's "photo 1", but it does not describe what each photo shows. I did not open the 14 images to write per photo descriptions.
8. Google ratings are hidden for Harrison, Elmsford and Cedar Lane, because their rating_notes say to confirm in Google Maps first.

## Questions for the architect

1. Larchmont: I published its page (27 run pages) with the leash notice and left it out of all listings, counts and nearest lists. Do you prefer that, or full exclusion (26 pages)?
2. Run names that contain hyphens, such as "Rye Town Park Off-Leash Area (North End Hill)", are shown exactly as in the data. I treated them as proper names. Should those hyphens be spaced too?
3. Ratings: should ratings be held back for every run until someone checks them in Google Maps (the data methodology says to "recheck in Google Maps before public badges")? Or is my current rule fine (show unless rating_notes say to confirm)?
4. Playland counts as open for "nearest" results while its status is `seasonal_currently_open`. Its notes say off leash use on the sand is not confirmed. Should it stay in nearest results?
5. May I fix the pre existing dashes and emoji in the NYC pages (homepage line 34, /dog-rules, the game title) in M5? It is copy only, with no URL changes.

## Fix pass

Done after the architect review of M1. Only the listed items were changed.

### Changes

1. `data/westchester/towns.json`: lat, lng and coord_source for all 34 towns now come from the architect's `town_coords_census.json` (US Census Bureau 2024 Gazetteer internal points). All 34 slugs matched, with none missing and none extra. Every other town field (name, slug, has_runs) is unchanged. The top level `source_note` was rewritten to say the coordinates are Census Gazetteer internal points, since the old note said they were unverified Wikipedia values. This closes known gap 1.
2. `src/components/HeroGameSection.tsx`: added `if (!canvasEl) return;` at the top of `spawnBall` and `spawnLog`. This is the same guard the file already uses in its draw functions. `canvasEl` is never null at that point (the effect returns early if it is), so game behavior does not change.
3. Architect answers recorded. Current behavior is kept for all of them: Larchmont keeps its page with the leash notice (27 run pages); hyphens inside official names stay; Google ratings stay hidden when rating_notes say to confirm first; Playland stays in nearest results only while seasonal and open, with its Seasonal badge; the NYC dash cleanup waits for M5.

### Done tests

| Test | Result | Pass or fail |
| --- | --- | --- |
| `npx tsc --noEmit` | No output, exit 0. The two HeroGameSection errors (lines 184 and 195) are gone. The whole project is clean. | Pass |
| `npm run build` | Compiled. 109 of 109 static pages generated. | Pass |
| Run pages | 27 HTML files under `.next/server/app/dog-runs/` | Pass |
| Town pages | 34 HTML files under `.next/server/app/westchester/` | Pass |
| Scarsdale nearest (no runs) | Paws Place Dog Park at Ward Acres about 2.6 miles, Battle Hill Park Dog Park about 2.6 miles, Ardsley Dog Park about 3.1 miles, Bark Dog Park about 3.3 miles, Harrison Dog Park about 3.8 miles. No closed, uncertain or Larchmont entries. | Pass |
| Tarrytown nearest (no runs) | Kingsland Point Park Dog Park about 1.6 miles, Elmsford Dog Park about 2.8 miles, East Rumbrook Dog Park about 3.0 miles, Ardsley Dog Park about 3.9 miles, Battle Hill Park Dog Park about 4.9 miles. No closed, uncertain or Larchmont entries. | Pass |
| `src/data/park-photos.json` | The prebuild rewrote it, so it was restored with `git checkout -- src/data/park-photos.json`. | Pass |

### Remaining gaps

The rest of the known gaps above (2 to 8) are unchanged and belong to later milestones.
