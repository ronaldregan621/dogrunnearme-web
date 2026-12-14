# SEO local pass report

Branch: `seo-local-pass` (from `main`). Do not merge or deploy from this agent.

## What was built

### Schema
- Sitewide `Organization` (with areaServed) and `WebSite` in root layout. No `SearchAction` (search is client side town/ZIP navigation, not a URL template).
- Run pages keep truthful `Park` / `Beach` / `Place` JSON-LD with geo and postal address.
- `FAQPage` JSON-LD only where a visible FAQ section exists (town pages, best guide, new guides, and each run page with `runFaqs`). Answers match visible FAQ text.
- BreadcrumbList comes from the shared `Breadcrumbs` component (one per page). New guides do not double emit it.
- Every page's JSON-LD is checked to parse in `scripts/verify-seo.mjs` and `verify-m4.mjs`.

### Uniqueness
- `scripts/audit-uniqueness.mjs` audits titles, descriptions, H1s, canonicals, thin pages (under about 250 unique body words), and greater than 70% body overlap.
- Report: `reports/uniqueness-audit.json` (0 issues on 114 pages).

### Copy
- Homepage hero and about copy name real Westchester places and source types.
- Town intros include street addresses and permit notes from data.
- Run cards show street address plus town.
- Guide pages use concrete access, cost, and season fields from verified data.
- NYC thin pages and question pages gained page specific Westchester context from verified runs (addresses run through `publicText` so source en dashes never reach the page).

### Cleanup
- One H1 and ordered headings checked in verify-seo.
- Local `img` / next/image public paths must resolve on disk.
- Meta title, description, OG, and canonical checked per page.
- `public/google1f03b0f9c415a4c7.html` kept. `src/data/park-photos.json` not touched. No Street View or maps.googleapis images added. Advertise prices left unchanged.

### Research
- `reports/reddit-research.md`: 12 recurring pain point themes from r/Westchester and Stamford/Fairfield threads (Reddit JSON blocked with 403; permalinks retained) plus official county and CT town fetches.
- Top themes: fenced runs near me, permits/resident only, crowding/noise, seasonal dog beach, towns without runs, mud/closures, Fairfield passes, water access, waste/leash rules, parking.

### New pages (3)
- `/westchester/dog-park-rules`
- `/westchester/seasonal-conditions`
- `/fairfield-county`

All three are in `sitemap.ts` / built sitemap.

### Nearby businesses
- `data/westchester/nearby-businesses.json` from OpenStreetMap Overpass (`shop=pet`, `amenity=veterinary`) within 8 straight line miles of each of 27 runs.
- Run page section "Nearby pet stores and vets" with OSM citation; omitted when empty.

### Images
- `reports/image-needs.md` lists slots, paths, aspect ratios, and scene rules.
- `src/lib/guideImages.ts` uses a dedicated guides path when the file exists, otherwise falls back to existing Westchester heroes.

## Done tests

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | PASS |
| `npm run lint` | PASS |
| `npm run build` | PASS (includes `/nyc` from M5 plus 3 SEO guides) |
| `node scripts/verify-m1.mjs` | PASS |
| `node scripts/verify-m2.mjs` | PASS (1103 checks) |
| `node scripts/verify-m3.mjs` | PASS (738 checks) |
| `node scripts/verify-m4.mjs` | PASS (6282 checks, 115 pages, 115 sitemap URLs) |
| `node scripts/verify-m5.mjs` | PASS (1300 checks) |
| `node scripts/verify-m25.mjs` | PASS (133 checks) |
| `node scripts/audit-uniqueness.mjs` | PASS (115 pages, 0 issues) |
| `node scripts/verify-seo.mjs` | PASS (3234 checks) |

## Page counts

- Before this SEO branch (main after M5 merge, HTML pages in sitemap): 112 (includes `/nyc`)
- After (this branch rebased onto M5 main): 115
- Delta: +3 guide pages (`/westchester/dog-park-rules`, `/westchester/seasonal-conditions`, `/fairfield-county`)

## Rebase note

Rebased onto `00a5132` (M5 polish). Kept SimplePlaceMap, HeroSearchIsland / HomeClientIslands, `/nyc` hub and sitemap entry, advertise tier prices in the form, and Street View / maps.googleapis removal. SEO nearby business names sanitize spaced hyphens from OSM.

## Known gaps / questions for architect

1. Reddit `.json` remained 403 from this environment; research used web search excerpts plus official page fetches.
2. Fairfield stays a guide page (cited parks from Stamford, Greenwich, Norwalk). Full run pages would need the same field set as Westchester.
3. Stamford Courtland open/closed status should be rechecked on the city page before treating it as open in any list.
4. Image files listed in `image-needs.md` are not generated here; drop-in paths are wired.
5. `verify-m1` `WESTCHESTER_STATIC` now excludes `dog-park-rules` and `seasonal-conditions` alongside `best-dog-runs`.
