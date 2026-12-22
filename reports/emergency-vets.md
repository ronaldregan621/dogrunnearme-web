# Emergency vets directory report

Branch: `cursor/emergency-vets-directory-5d2d`
Final commit: `cdc57e5`
PR: https://github.com/ronaldregan621/dogrunnearme-web/pull/10
Preview: https://dogrunnearme-web-git-cursor-emergency-e15716-kamaal-s-projects.vercel.app/emergency-vets
Verified date: 2026-12-22

## What shipped

- Hub: `/emergency-vets`
- County hubs: `/emergency-vets/westchester`, `/emergency-vets/fairfield-county`
- Detail pages for 10 hospitals with verified phone, address, hours, call-ahead notes, and stated services
- Phone-first call and directions actions, Leaflet map, near-me with geolocation and town or Westchester ZIP fallback
- When to go / what to bring from AVMA materials, plus ASPCA and Pet Poison Helpline numbers and fee text from their official pages
- Reusable `src/components/directory/*` and `src/lib/directoryTypes.ts` for later groomer, daycare, restaurant, and low cost vet sections
- Sitemap, footer, homepage, parks related links, town page, trails, Fairfield guide, and llms.txt links
- Sponsors use the existing labeled SponsorBlock and never affect hospital order

## Hospitals included

| Name | Address | Phone | Hours (from hospital site) | Open 24 hours label | Source |
| --- | --- | --- | --- | --- | --- |
| VEG Emergency Vet White Plains | 201 Tarrytown Road, White Plains, NY 10607 | (914) 949-8779 | Open 24 hours a day, 7 days a week, including holidays | Yes | https://www.veg.com/locations/new-york/white-plains |
| Veterinary Specialty and Emergency Center (VSEC) | 566 East Boston Post Road, Mamaroneck, NY 10543 | (914) 315-4600 | Open 24 hours, 365 days per year | Yes | https://www.vsec.vet/ |
| Animal Specialty Center | 9 Odell Plaza, Yonkers, NY 10701 | (914) 457-4000 | 24 hour emergency and specialty veterinary hospital | Yes | https://www.animalspecialtycenter.com/ |
| Guardian Veterinary Specialists | 4 Hardscrabble Heights, Brewster, NY 10509 | (914) 704-3400 | Open 24 hours a day, 365 days a year | Yes (labeled Putnam County) | https://guardianveterinaryspecialists.com/24-7-emergency-critical-care/ |
| MedVet Norwalk | 129 Glover Ave., Ste. 1A, Norwalk, CT 06850 | (203) 838-6626 | ER open 24/7, 365 days a year | Yes | https://www.medvet.com/location/norwalk/ |
| VCA Veterinary Referral and Emergency Center | 123 W. Cedar Street, Norwalk, CT 06854 | (203) 854-9960 | Monday to Sunday: open 24 hours | Yes | https://vcahospitals.com/veterinary-referral-and-emergency-center |
| Cornell University Veterinary Specialists | 880 Canal Street, Stamford, CT 06902 | (203) 595-2777 | Emergency 24/7/365 | Yes | https://www.cuvs.org/emergency-critical-care/ |
| VEG Emergency Vet Greenwich Cos Cob | 409 East Putnam Avenue, Greenwich, CT 06830 | (203) 909-6560 | Open 24 hours a day, 7 days a week, 365 days a year | Yes | https://www.veg.com/locations/connecticut/greenwich-cos-cob |
| Newtown Veterinary Specialists | 52 Church Hill Road, Newtown, CT 06470 | (203) 270-8387 | Open 24 hours, 7 days a week, 365 days a year | Yes | https://www.newtownvets.com/site/emergency-veterinary-care-fairfield-county |
| VCA Shoreline Veterinary Referral and Emergency Center | 895 Bridgeport Avenue, Shelton, CT 06484 | (203) 929-8600 | Monday to Sunday open 24 hours, 365 days a year | Yes | https://vcahospitals.com/shoreline/hospital |

## Left out

| Name | Why |
| --- | --- |
| VCA Katonah Bedford Veterinary Center, Bedford Hills, NY | Official VCA pages disagree on emergency hours (one page lists 7:00 am to 10:00 pm daily; other pages have listed overnight hours on some weekdays). Not published as open 24 hours and not given a single verified hour schedule. Phone on hospital site: (914) 241-7700. |
| VEG Orange, CT | Listed as coming soon on the VEG site. |
| Central Hospital for Veterinary Medicine, North Haven, CT | New Haven County, outside Fairfield County for this pass. |
| Primary care clinics on third party open-late lists | Not confirmed as 24 hour emergency hospitals from their own sites. |

## Poison hotlines (checked 2026-12-22)

| Hotline | Phone | Fee text from official page |
| --- | --- | --- |
| ASPCA Animal Poison Control | (888) 426-4435 | A consultation fee may apply. Fixed dollar amount not listed on the ASPCA page checked. |
| Pet Poison Helpline | (855) 764-7661 | $99 USD per incident. Follow ups for that incident included. |

## Unconfirmed or deferred

- Fairfield County ZIP to town mapping is not in the repo yet. Town name search works for Fairfield; ZIP search currently covers Westchester ZIPs only.
- Animal Specialty Center does not state call-ahead guidance clearly on the page checked.
- Exact parking details are omitted when the hospital site did not state them.
- ASPCA fee dollar amount is not printed because the ASPCA site does not list a fixed amount on the page checked (third party pages stating $75 were ignored).

## Done checks

- `./node_modules/.bin/tsc --noEmit`: pass for touched files
- `npm run lint` (includes verify-local-content): pass
- `npm run build`: pass, emergency-vet routes prerendered
- No em dash or en dash characters in emergency-vet data or pages
- `src/data/park-photos.json` left untouched
