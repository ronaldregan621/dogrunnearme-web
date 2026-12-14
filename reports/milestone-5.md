# Milestone 5: Polish, NYC index, sponsor page

Branch: `m5-polish` (from `main`). PR into `main`. Not merged.

Homepage first load JS: **191 kB before** → **142 kB after** (Next build "First Load JS" for `/`).

## What was built (a to j)

### a. Mobile layout at 390px
- Root cause of page-wide overflow on `/` and `/westchester`: filter chip `sr-only` labels were `position: absolute` outside `.chip-rail`, so they widened the document. Fixed with `position: relative` on `.chip-rail` and on each chip.
- Run page overflow: long `sourceLabel` paths expanded the grid. Fixed with `grid-cols-1` / `minmax(0,1fr)`, `min-w-0`, and host-only source links.
- Homepage ball game canvas had a fixed HTML width of 520px; constrained with `max-w-full` and `overflow-x-clip`.
- `/westchester/best-dog-runs` itself did not document-scroll at 390px (decorative blobs are clipped). Hardened ranked cards with `min-w-0` and wrapping amenity rows.
- Screenshots were taken for QA under `reports/m5-screens/` and not committed (large files).

### b. `/nyc` index
- New `src/app/nyc/page.tsx`: borough cards linking to `/nyc/[borough]`, list of all NYC parks, SEO title/description/canonical, one H1, breadcrumbs, ItemList JSON-LD.
- Added to `sitemap.ts`. Header NYC nav and footer Explore link now go to `/nyc`. Borough and park breadcrumbs point at `/nyc`. Old `/parks` and `/nyc/[borough]` URLs unchanged.

### c. Safety rating and placeholder reviews
- Removed Safety rating UI from park pages, borough cards, ParkCard, and `/parks` filters.
- Emptied invented `reviews` arrays and removed `crowdLevel` and `safety.rating` from `dogParks.ts` / types.
- Deleted unused `TopParksCarousel.tsx` (placeholder quotes and Street View).

### d. Maps without API keys
- Replaced Google Static Maps on trail, swimming, and Prospect Park dog beach pages with `SimplePlaceMap` (Leaflet + Esri tiles, same approach as Westchester `RunMap`).

### e. Guide hours copy
- Added `displayHours()` / `hoursSourceLabel()` in `westchester.ts`.
- Best guide, RunCard, and run pages show plain hours (for example `8:30 a.m. to 4:30 p.m. daily`) with a muted Source line. Guide HTML no longer contains `is listed as park hours by`.

### f. Homepage first load JS
- Before: **191 kB**. After: **142 kB**.
- Deferred map preview and ball game via `HomeClientIslands`, and TownSearch / Near me via `HeroSearchIsland` (`next/dynamic`, `ssr: false`), with SSR fallbacks so verify scripts still see a search form and Near me marker.

### g. Copy lint
- `cleanText` now turns spaced ASCII hyphens used as dashes into commas.
- Fixed NYC question prose (3 3 3 rule, hyphen compounds), trail name `Van Cortlandt Park, John Muir Trail`, swimming SEO copy.
- Illustrative captions now read `Illustrative photo, not this park` (verify-m1 accepts the longer form).

### h. Unused components
- Deleted `src/components/westchester/RunIllustration.tsx` and `src/components/NavBar.tsx` (nothing imported them). Also removed dead `TopParksCarousel.tsx` as part of (c).

### i. Sponsor page (`/advertise`)
- Reworked into "Sponsor a dog run page" with three tiers: Town Spotlight **$99/mo**, Featured Partner **$149/mo**, Exclusive Town Sponsor **$199/mo**.
- Form fields: business name, contact name, email, phone, town (from `towns.json`), tier. Submit uses mailto:`hello@dogrunnearme.com` when Formspree is the placeholder; POSTs when a real Formspree URL is set (`FORMSPREE_ENDPOINT` / `data/site.json`).
- Sponsor empty state callout: "Own a local pet business? Sponsor this page." on Westchester run and town sponsor blocks. Footer Advertise link kept.
- **Pricing override:** CLAUDE.md said no prices unless the architect adds them; this milestone adds them. `verify-m3` was updated to assert prices are present.

### j. `scripts/verify-m5.mjs`
- Asserts `/nyc` build + sitemap, advertise tiers/prices/mailto, sponsor callouts, no Safety rating / placeholder review text, no `maps.googleapis.com` staticmap URLs, no em/en dashes or emoji or hyphen-as-dash in rendered HTML, unused components gone, guide hours phrase gone.
- Older verify scripts updated minimally for intentional M5 changes (prices on advertise, deferred search markers, illustrative caption wording, `/nyc` in M4 hubs).

## Files changed
New: `src/app/nyc/page.tsx`, `src/components/HeroSearchIsland.tsx`, `src/components/HomeClientIslands.tsx`, `src/components/westchester/SimplePlaceMap.tsx`, `scripts/verify-m5.mjs`, `reports/milestone-5.md`

Modified: advertise page/form, homepage, layout, globals.css, sitemap, SiteHeader, Footer, SponsorBlock, FilterChips, RunCard, ParkCard, parks page, park/trail/swim/dog-beach pages, westchester run/town/best pages, westchester.ts, westchesterSeo.ts, NYC data files, types, verify-m1/m2/m25/m3/m4

Deleted: `NavBar.tsx`, `RunIllustration.tsx`, `TopParksCarousel.tsx`

Not committed: `src/data/park-photos.json` (prebuild ingest noise).

## Done tests
| Test | Result |
| --- | --- |
| Homepage First Load JS | Before 191 kB, after **142 kB** |
| `npx tsc --noEmit` | PASS |
| `npm run build` | PASS, 112 HTML pages (+ `/nyc`) |
| `node scripts/verify-m1.mjs` | PASS |
| `node scripts/verify-m2.mjs` | PASS, 1103 passed |
| `node scripts/verify-m25.mjs` | PASS, 130 passed |
| `node scripts/verify-m3.mjs` | PASS, 738 passed (price assertion updated for M5) |
| `node scripts/verify-m4.mjs` | PASS, 5972 passed, 112 pages = 112 sitemap URLs |
| `node scripts/verify-m5.mjs` | PASS, 1267 passed |
| `npm run lint` | No new errors (pre-existing unused eslint-disable warning in `faq/page.tsx`) |

## Known gaps
1. NYC park cards and Street View still use `maps.googleapis.com` Street View URLs (not staticmap). Without a key those images stay broken; out of scope for the staticmap replacement in (d).
2. NYC park / borough content depth is still thin (noted in M4).
3. Screenshots were used for overflow QA and not committed.

## Questions for the architect
1. Keep Street View on NYC park cards, replace with Leaflet pins, or drop images until real photos exist?
2. Confirm the three sponsor prices and tier names for launch copy.
3. Should the header "NYC" keep pointing at `/nyc`, with `/parks` as a secondary directory link only?
