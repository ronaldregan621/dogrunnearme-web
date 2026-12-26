# Low cost vet care report

Branch: `cursor/low-cost-vets-eefe`
Base: `cursor/dog-friendly-restaurants-1e34`
Verified date: 2026-12-22
PR: https://github.com/ronaldregan621/dogrunnearme-web/pull/16
Preview: https://dogrunnearme-web-git-cursor-low-cost-v-d0724d-kamaal-s-projects.vercel.app
Deployment preview: https://dogrunnearme-la3ffur86-kamaal-s-projects.vercel.app
Head SHA: `6891cf0bdae7c81af4f7201a16bb7f592729b2d3`
Preview result: READY. Hub, Fairfield, CVMA, APCP, CVMF, POA Spay, and Putnam Animal Wellness pages loaded. Office listings have no pin, no directions link, and no clinic street address in structured data. Map pins: 28.
Do not merge or deploy without owner approval.

## Second pass

This pass answers the review of PR #16.

1. The 12 Petco Vetco listings are card only. Each card shows the town, appointment rule, and short prices. Detail URLs for those stores return 404. VIP Petcare and PetVet keep detail pages because each location page has its own address, prices, and schedule. ValuePetVet keeps detail pages because each location page has its own hours, phone, and address.
2. Public copy states facts plainly. Phones use one format, such as (203) 939-9590.
3. Cody's Clinic keeps regular clinic facts separate from Community Care prices. Community Care booking follows the program page: online, email, or in person Monday to Friday 9am to 4pm, not by phone. Deposits are $50 for surgery and $25 for wellness.
4. APCP voucher amounts stay $200 female dog, $180 male dog, $120 female cat, and $80 male cat. Those amounts are on the Department of Agriculture knowledge article dated July 30, 2026, and on the participating practices PDF. The program page says the low income window reopens in mid January 2027. The Fairfield page says that near the top.
5. The county rabies listing uses the Health Department Animal Vector number (914) 864-7359. The SPCA line is not shown as the county number. Past 2026 clinic dates are omitted.
6. Rabies clinic and vaccine clinic tags now mean a place or event where someone can get the shot. APCP, OPIN, STARelief, and CVMF are not tagged as clinics.
7. Added only listings an official page confirmed. Future clinic dates are not printed. Listings link to the schedule.

## Counts

| Scope | Count |
| --- | --- |
| Total listings | 37 |
| Westchester market | 12 |
| Fairfield market | 27 |
| Low cost spay and neuter | 11 |
| Vaccine clinics | 30 |
| Rabies clinics | 29 |
| Wellness care | 25 |
| Help paying vet bills | 6 |
| Detail pages | 24 |
| Card only | 13 |
| Map pins | 28 |
| Left out | 22 |

Service counts overlap. RedRover and The Pet Fund appear in both county markets. Putnam Animal Wellness is on the Westchester market only.

Card only: the 12 Petco Vetco stores, plus HELP for Pets in Danbury.

## Additions this pass

- VIP Petcare at Choice Pet Ridgefield, 125 Danbury Road.
- VIP Petcare at Choice Pet Trumbull, 37 Monroe Turnpike.
- VIP Petcare at H3 Pet Supply Stratford, 3540 Main Street.
- PetVet at Tractor Supply Newtown, 116 South Main Street.
- CVMA spring rabies clinics. Statewide spring clinics in Connecticut. Spring 2027 dates come out in early 2027. The Providence office is a mailing address only.
- Putnam Animal Wellness, 100-A Independent Way, Brewster, NY. Labeled just outside Westchester.

VIP Connecticut and New York location lists were checked. Fairfield County stores on the current Connecticut list are Fairfield, Ridgefield, Trumbull, Stratford, and Newtown. Yorktown Heights is the only Westchester town on the New York list.

## Removals this pass

- Detail pages for the 12 Petco Vetco stores. The cards remain.
- Vaccine clinic and rabies clinic tags on voucher and grant programs that are not shot clinics.
- The SPCA booking number from the county rabies listing.

No voucher amount was dropped. All four APCP amounts were reconfirmed.

## Left out

| Name | Reason |
| --- | --- |
| Friends of Animals certificates | Darien office, but no Fairfield or Westchester participating vets on the live directory. |
| TEAM mobile clinic | Cats only. |
| DAWS public spay and neuter | Clinic page says public low cost surgery is not currently offered. |
| PAWS CT public clinics | Does not spay, neuter, or vaccinate pets outside the shelter. |
| Pets Alive Westchester community clinic | Current site does not publish a public low cost vet clinic. |
| Humane Society of Westchester owned pet clinic | Does not treat privately owned pets. |
| Humane Society of Westchester spay and neuter certificates | Current services page does not describe a certificate program. The old certificate URL returned 404. |
| Animal Welfare League of Westchester | No current official program page with fees and eligibility. |
| ASPCA NYC mobile spay and neuter | Five boroughs only. |
| The Toby Project | Owned pet surgery requires New York City residency. |
| T.A.R.A. Middletown | Dog fee pages not confirmed. |
| Town of Fairfield rabies clinic | No recurring schedule on the town health page. |
| Bridgeport Animal Control free rabies clinic | A June 2026 clinic appeared on event listings. The city Animal Control page does not publish a yearly clinic. |
| Norwalk low cost rabies clinic | City page still marks the annual clinic cancelled. |
| Stamford, Danbury, Newtown, Trumbull, and Stratford town rabies clinics | Official town pages checked on December 22, 2026 did not publish a current clinic date. |
| Help A Pet | Applications not being accepted at check time. |
| Veterinary Care Everywhere | Schedule and dog service details not confirmed well enough. |
| ShotVet at other stores in the two counties | ShotVet confirmed PetSmart Yonkers. Other nearby ShotVet pages found were outside the two counties, or were not confirmed on a ShotVet page. |
| VIP Petcare Danbury | Older VIP URL no longer shows a clinic. Danbury is not on the current Connecticut list. |
| Progressive Animal Hospital Somers | Not confirmed as a low cost or nonprofit clinic from its own site. |
| CT Humane Fox Memorial new routine wellness | Newington clinic is not accepting new routine wellness patients. |

## Pin pass

Map pins now mark only places where someone can bring a pet.

Unpinned program offices:
- CVMA spring rabies clinics. Latitude and longitude are null. The area label is Statewide spring clinics in Connecticut. The summary no longer mentions the Providence office. The page labels 14 Imperial Place, Unit 202, Providence, RI 02903 as an office mailing address. There is no directions link, no map, and no street address in the structured data.
- Connecticut Animal Population Control Program, Hartford. Same treatment for 450 Columbus Blvd, Suite 702.
- CVMF Companions Assistance Program, Wethersfield. Same treatment for 434 Silas Deane Highway.

Still pinned: POA Spay in East Hartford and Putnam Animal Wellness in Brewster.

Pin counts after this pass: hub 28, Fairfield 19, Westchester 9. Listings without a pin still appear in By town and still match the service filters. Near me still uses pinned clinics only.

Map framing: the hub opens on the remaining clinic pins, from Mount Vernon to POA Spay in East Hartford and Putnam Animal Wellness in Brewster. The Fairfield map still reaches East Hartford because POA Spay is a real clinic. The Providence and Hartford office pins no longer pull either map farther out.

## Tests

| Test | Result | Summary |
| --- | --- | --- |
| `./node_modules/.bin/tsc --noEmit` | Pass | No errors |
| `npm run lint` | Pass | No ESLint warnings. verify-local-content ok, including low cost vet public fields |
| `npm run build` | Pass | Hub, 2 county pages, and 24 detail pages |
| HTTP checks | Pass | New detail pages return 200. Petco and HELP detail URLs return 404 |
| Dash scan | Pass | No em dashes or en dashes in low cost vet data or pages |
| Research wording scan | Pass | Public fields do not use the review phrases |
| Browser 1280 | Pass | Second pass pages, plus pin pass hub and Fairfield maps, office pages, and POA and Putnam clinic pages |
| Browser 390 | Pass | Hub and Fairfield maps and office cards usable, no horizontal overflow |

Pin pass checks: `./node_modules/.bin/tsc --noEmit` passed, `npm run lint` passed, and `npm run build` passed. Hub map has 28 pins. Fairfield map has 19 pins. Office pages show the mailing address label and no directions link. The Vercel preview for `6891cf0bdae7c81af4f7201a16bb7f592729b2d3` is READY at https://dogrunnearme-la3ffur86-kamaal-s-projects.vercel.app. The branch preview is https://dogrunnearme-web-git-cursor-low-cost-v-d0724d-kamaal-s-projects.vercel.app.

## Browser artifacts

Pin pass:
- `/opt/cursor/artifacts/p3/lcv3-hub-map-1280.png`
- `/opt/cursor/artifacts/p3/lcv3-fairfield-map-1280.png`
- `/opt/cursor/artifacts/p3/lcv3-detail-cvma-1280.png`
- `/opt/cursor/artifacts/p3/lcv3-detail-apcp-1280.png`
- `/opt/cursor/artifacts/p3/lcv3-hub-map-390.png`
- `/opt/cursor/artifacts/p3/lcv3-fairfield-map-390.png`
- `/opt/cursor/artifacts/p3/lcv3-hub-map-rabies-filter-cvma.webm`

Second pass:

- `/opt/cursor/artifacts/p2/lcv2-hub-1280.png`
- `/opt/cursor/artifacts/p2/lcv2-westchester-petco-1280.png`
- `/opt/cursor/artifacts/p2/lcv2-detail-cody-1280.png`
- `/opt/cursor/artifacts/p2/lcv2-fairfield-1280-top.png`
- `/opt/cursor/artifacts/p2/lcv2-county-rabies-detail-1280.png`
- `/opt/cursor/artifacts/p2/lcv2-hub-390-top.png`
- `/opt/cursor/artifacts/p2/lcv2-westchester-390-top.png`

## Unresolved

1. Westchester County and Greenwich clinic pages still show past 2026 dates. Public copy tells readers to check the official page for the next date.
2. VIP, PetVet, and ShotVet pages publish future dates. This static site links to the schedule and does not print those dates.
3. CVMA spring 2027 clinic dates are due in early 2027.
4. The Community Care price PDF still mentions phone booking. Public copy follows the program page and tells people to confirm.
5. Putnam Animal Wellness pages do not print a ZIP code. The listing uses the street address the clinic publishes.
6. VIP lists the Trumbull store ZIP as 06825. The listing uses the address on the VIP page.
7. CVMF participating hospital list checked on December 22, 2026 had no Fairfield County hospital.
8. RedRover applications reopen February 1, 2027.
9. Do not merge or deploy without owner approval.
