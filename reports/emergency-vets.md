# Emergency vets directory report

Branch: `cursor/emergency-vets-directory-5d2d`
Final commit: `71879e0` (copy polish in `a792238`)
PR: https://github.com/ronaldregan621/dogrunnearme-web/pull/10
Preview: https://dogrunnearme-web-git-cursor-emergency-e15716-kamaal-s-projects.vercel.app/emergency-vets
Verified date: 2026-12-21

## What changed in this polish pass

1. Titles and descriptions: natural hub and detail titles (no Westchester CT, no "Hours Phone" broken English, no VEG "Emergency Vet" doubling).
2. Process and search copy removed from visitor pages. Unknown call ahead and empty fields omitted or set to plain "Call ahead if you can."
3. Counts: 3 hospitals in Westchester County plus 1 just over the line in Brewster, on hub card, Westchester page, and metadata.
4. Banner: "Call ahead if you can. Hours and wait times can change." on all emergency pages.
5. Dates: December 21, 2026 in data, pages, and this report.
6. Sponsor block: `audience="local"` on emergency pages uses "local dog owners" without changing dog run pages.
7. Hours status sits under the town line on every card so it does not wrap beside long names.
8. Fairfield County ZIP search added from Census ZCTA to County (09001) plus 2024 Gazetteer ZCTA centroids (`data/emergency-vets/fairfield-zips.json`).
9. Em and en dash scan clean on new emergency files.

## Hospitals included

| Name | Address | Phone | Hours (from hospital site) | Open 24 hours | Source |
| --- | --- | --- | --- | --- | --- |
| VEG Emergency Vet White Plains | 201 Tarrytown Road, White Plains, NY 10607 | (914) 949-8779 | Open 24 hours a day, 7 days a week, including holidays | Yes | https://www.veg.com/locations/new-york/white-plains |
| Veterinary Specialty and Emergency Center (VSEC) | 566 East Boston Post Road, Mamaroneck, NY 10543 | (914) 315-4600 | Open 24 hours, 365 days per year | Yes | https://www.vsec.vet/ |
| Animal Specialty Center | 9 Odell Plaza, Yonkers, NY 10701 | (914) 457-4000 | 24 hour emergency and specialty veterinary hospital | Yes | https://www.animalspecialtycenter.com/ |
| Guardian Veterinary Specialists | 4 Hardscrabble Heights, Brewster, NY 10509 | (914) 704-3400 | Open 24 hours a day, 365 days a year | Yes (Putnam County, labeled) | https://guardianveterinaryspecialists.com/24-7-emergency-critical-care/ |
| MedVet Norwalk | 129 Glover Ave., Ste. 1A, Norwalk, CT 06850 | (203) 838-6626 | ER open 24/7, 365 days a year | Yes | https://www.medvet.com/location/norwalk/ |
| VCA Veterinary Referral and Emergency Center | 123 W. Cedar Street, Norwalk, CT 06854 | (203) 854-9960 | Monday to Sunday: open 24 hours | Yes | https://vcahospitals.com/veterinary-referral-and-emergency-center |
| Cornell University Veterinary Specialists | 880 Canal Street, Stamford, CT 06902 | (203) 595-2777 | Emergency 24/7/365 | Yes | https://www.cuvs.org/emergency-critical-care/ |
| VEG Emergency Vet Greenwich Cos Cob | 409 East Putnam Avenue, Greenwich, CT 06830 | (203) 909-6560 | Open 24 hours a day, 7 days a week, 365 days a year | Yes | https://www.veg.com/locations/connecticut/greenwich-cos-cob |
| Newtown Veterinary Specialists | 52 Church Hill Road, Newtown, CT 06470 | (203) 270-8387 | Open 24 hours, 7 days a week, 365 days a year | Yes | https://www.newtownvets.com/site/emergency-veterinary-care-fairfield-county |
| VCA Shoreline Veterinary Referral and Emergency Center | 895 Bridgeport Avenue, Shelton, CT 06484 | (203) 929-8600 | Monday to Sunday open 24 hours, 365 days a year | Yes | https://vcahospitals.com/shoreline/hospital |

## Left out

| Name | Why |
| --- | --- |
| VCA Katonah Bedford Veterinary Center | Official VCA pages disagree on emergency hours. |
| VEG Orange, CT | Listed as coming soon. |
| Central Hospital for Veterinary Medicine, North Haven | New Haven County, outside Fairfield for this pass. |
| Primary care open late clinics on third party lists | Not confirmed as 24 hour emergency hospitals. |

## Tests

- `./node_modules/.bin/tsc --noEmit`: pass
- `npm run lint` (verify-local-content): pass
- `npm run build`: pass
- Browser 1280 and 390: hub, both county pages, MedVet Norwalk, VEG White Plains (see screenshots)
- Map pins, town search, Fairfield ZIP 06854, near me denied fallback, tel links: checked in browser

## Screenshots

- `/opt/cursor/artifacts/emergency-vets-hub-desktop.png`
- `/opt/cursor/artifacts/emergency-vets-hub-mobile.png`
- `/opt/cursor/artifacts/emergency-vets-detail-mobile.png`

## Unresolved

- Fairfield ZIP "place" labels use the nearest town center already on this site, not USPS preferred city names. Ranking uses Census ZCTA centroids.
- Do not merge to production until the owner approves.
