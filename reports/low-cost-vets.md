# Low cost vet care report

Branch: `cursor/low-cost-vets-eefe`
Base: `cursor/dog-friendly-restaurants-1e34` (PR #14, head `ec522ba`)
Verified date (America/New_York): 2026-12-22
PR: https://github.com/ronaldregan621/dogrunnearme-web/pull/16
Preview: https://dogrunnearme-web-git-cursor-low-cost-v-d0724d-kamaal-s-projects.vercel.app/low-cost-vets
Head SHA: `a9276ad3a0e3559996db22483528abce908cc206`
Do not merge or deploy without owner approval.

## Counts

| Scope | Count |
| --- | --- |
| Total listings | 31 |
| Westchester market | 11 |
| Fairfield market | 22 |
| Low cost spay and neuter | 11 |
| Vaccine clinics | 27 |
| Rabies clinics | 20 |
| Wellness care | 21 |
| Help paying vet bills | 7 |
| Detail pages | 30 |
| Card only | 1 |
| Map pins | 25 |
| Left out | 16 |

Service counts overlap. RedRover and The Pet Fund appear in both county markets.

Card only: HELP for Pets (Danbury).

## What was built

1. Hub `/low-cost-vets`, county hubs `/low-cost-vets/westchester` and `/low-cost-vets/fairfield-county`, and detail pages for listings with enough confirmed facts.
2. Filters for low cost spay and neuter, vaccine clinics, rabies clinics, wellness care, and help paying vet bills.
3. Shared near me search, map, and by town cards, following the restaurant and daycare pattern.
4. Guidance block linking to `/emergency-vets` and `/dog-licenses`.
5. Sitemap, `llms.txt`, and footer entries. Internal links from `/emergency-vets` and `/dog-licenses`.

## Additions (confirmed from official sources)

Westchester:

- Cody's Clinic at SPCA Westchester (Briarcliff Manor), including Community Care prices from the 2026 PDF.
- Westchester County free rabies clinics (recurring; past 2026 dates omitted).
- ShotVet at PetSmart Yonkers.
- VIP Petcare at Pet Supplies Plus Yorktown Heights.
- Vetco clinics at Petco Yonkers, Mount Vernon, Hartsdale, Larchmont, and Mount Kisco.

Fairfield:

- Nutmeg Spay/Neuter Clinic (Stratford).
- Connecticut Animal Population Control Program (Hartford label; CT residents).
- OPIN SNIP for Greenwich, Stamford, Darien, New Canaan, and Norwalk.
- Connecticut Humane Society Veterinary Clinic Wilton.
- VIP Petcare at Choice Pet Fairfield (address 2248 Black Rock Turnpike on the live VIP page).
- Greenwich Animal Control rabies clinic (recurring; past date omitted).
- Vetco clinics at Petco Fairfield, Bridgeport, Brookfield, Danbury, Norwalk, Stratford, and Westport.
- ValuePetVet Norwalk, Monroe, and Danbury.
- HELP for Pets Danbury (card only).
- STARelief Home For Life Grant (Stamford).
- CVMF Companions Assistance Program (Wethersfield label).
- POA Spay East Hartford (CT residents).

Both markets:

- RedRover Relief Urgent Care grants (national; closed until February 1, 2027).
- The Pet Fund (national non urgent specialty help).

## Left out

| Name | Reason |
| --- | --- |
| Friends of Animals certificates | Darien HQ, but no Fairfield or Westchester participating vets on the live directory. |
| TEAM mobile clinic | Cats only. |
| DAWS public spay and neuter | Clinic page says public low cost surgery is not currently offered. |
| PAWS CT public clinics | Does not spay, neuter, or vaccinate pets outside the shelter. |
| Pets Alive Westchester community clinic | Current site does not publish a public low cost vet clinic. |
| Humane Society of Westchester owned pet clinic | Does not treat privately owned pets. |
| Animal Welfare League of Westchester | No current official program page with fees and eligibility. |
| ASPCA NYC mobile spay and neuter | Five boroughs only. |
| T.A.R.A. Middletown | Dog fee pages not confirmed in this pass. |
| Town of Fairfield rabies clinic | No recurring schedule on the town health page. |
| Help A Pet | Applications not being accepted at check time. |
| Veterinary Care Everywhere | Schedule and dog service details not confirmed well enough. |
| Luv-My-Pet via PAWS mention only | No official clinic schedule verified beyond Petco Vetco pages already listed. |
| Progressive Animal Hospital Somers | Not confirmed as a low cost or nonprofit clinic from its own site. |
| The Pet Fund (earlier timeout) | Later confirmed and added from thepetfund.com. |
| CT Humane Fox Memorial new routine wellness | Newington clinic is not accepting new routine wellness patients; Wilton listing covers CHS reduced fee care in Fairfield. |

## Tests

| Test | Result | Summary |
| --- | --- | --- |
| `./node_modules/.bin/tsc --noEmit` | Pass | No errors |
| `npm run lint` | Pass | No ESLint warnings. verify-local-content ok |
| `npm run build` | Pass | Static pages include hub, 2 county pages, and 30 detail pages |
| Every new page HTTP 200 | Pass | Card only HELP slug returns 404 as expected |
| Dash scan on public fields | Pass | No em dashes or en dashes |
| Repeated sentence scan | Pass | No consecutive repeated sentences |
| Browser 1280 hub | Pass | Filters, map, White Plains search, geolocation denied message |
| Browser 390 hub | Pass | Filters and cards usable, no horizontal overflow |
| County pages | Pass | Westchester 11 market listings. Fairfield 22 market listings |
| Cody detail | Pass | Address, phone ext. 110, prices as of December 22, 2026, source link, emergency link |
| VIP card then detail | Pass | VIP Fairfield has a detail page after address confirmation. HELP remains card only |
| Cross links | Pass | `/emergency-vets` and `/dog-licenses` link to `/low-cost-vets` |

## Browser artifacts

- `/opt/cursor/artifacts/lcv-hub-1280.png`
- `/opt/cursor/artifacts/lcv-hub-390.png`
- `/opt/cursor/artifacts/lcv-detail-cody.png`
- `/opt/cursor/artifacts/lcv-hub-filter-and-search.webm`
- Additional filter, search, county, and cross link shots under `/opt/cursor/artifacts/lcv-*`

## Unresolved

1. Westchester County and Greenwich rabies clinic pages still show past 2026 dates. Public copy tells readers to check the official page for the next date.
2. CT APCP low income vouchers reopen mid January 2027 per the department page.
3. RedRover applications reopen February 1, 2027.
4. CVMF participating hospital list published at check time had no Fairfield County hospital. Fairfield residents may need to travel.
5. Petco FAQ says appointment only while some welcome copy suggests walk in. Listings follow the FAQ.
6. ValuePetVet sample prices come from the brand site; confirm each location before booking.
7. Do not merge or deploy without owner approval.
