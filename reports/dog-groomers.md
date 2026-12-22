# Dog groomers and self serve dog wash report

Branch: `cursor/dog-groomers-directory-4e7d`
Base: `main` at squash merge of PR #10 (`662552318ef8cb2e039b0d9c2f07fc582d009e69`)
Verified date (America/New_York): 2026-12-21
PR: https://github.com/ronaldregan621/dogrunnearme-web/pull/12
Preview: https://dogrunnearme-web-git-cursor-dog-groome-35a230-kamaal-s-projects.vercel.app/dog-groomers
Feature commit: `870b6d9cd6cc3840bcf4adc0ebdbf0360046babb`
Final commit SHA: see branch tip on `cursor/dog-groomers-directory-4e7d` (report docs commits follow the feature commit)

## Counts

| Scope | Count |
| --- | --- |
| Total listings | 20 |
| Westchester | 11 |
| Fairfield | 9 |
| Groomer (type) | 11 |
| Self serve wash (type) | 8 |
| Mobile groomer (type) | 3 |
| Detail pages | 20 |
| Left out | 6 |

Some shops carry more than one type (for example Wash The Dog and Strawberry Hill are both groomer and self serve wash).

## Listings included

### Westchester

| Name | Town | Types | Phone | Source |
| --- | --- | --- | --- | --- |
| Wipe Your Paws Mount Kisco | Mount Kisco | Groomer | (914) 242-7297 | https://www.wipeyourpawsny.com/grooming.html |
| Wipe Your Paws Yorktown | Yorktown Heights | Groomer | (914) 214-5022 | https://www.wipeyourpawsny.com/grooming.html |
| The Grooming Room | White Plains | Groomer | (347) 327-4308 | https://www.dog-groom.com/ |
| NY Breeder Pet Grooming | White Plains | Groomer | (914) 949-7877 | https://nybreeder.com/pet-grooming/ |
| For Pet's Sake Grooming | New Rochelle | Groomer | (914) 633-7387 | https://www.forpetssakegrooming.com/contact/3138808 |
| Dogtopia of New Rochelle Spa | New Rochelle | Groomer | (914) 908-4707 | https://www.dogtopia.com/new-rochelle/dog-spa/ |
| Pet Pantry Rye | Rye | Self serve wash | (914) 967-0444 | https://www.ppwpet.com/locations-hours |
| Pet Pantry Scarsdale | Scarsdale | Self serve wash | (914) 612-4355 | https://www.ppwpet.com/locations-hours |
| Sparky Suds Mobile Grooming | Westchester County | Mobile | (914) 222-3535 | https://sparkysuds.com/ |
| The Luxe Dog | Westchester County | Mobile | (914) 291-3075 | https://www.theluxedogmobile.com/ |
| Muddy Buddies Mobile Dog Grooming | Westchester County | Mobile | (914) 509-5459 | https://muddybuddies.com/ |

### Fairfield

| Name | Town | Types | Phone | Source |
| --- | --- | --- | --- | --- |
| Groom to Bloom Dog Grooming | Stamford | Groomer | (475) 619-9786 | https://www.groomtobloom.com/ |
| The Bark Club | Norwalk | Groomer | (203) 354-4491 | https://www.thebarkclubct.com/ |
| Neon Dog | Norwalk | Groomer | (203) 807-4303 | https://www.theneondog.com/ |
| Strawberry Hill Groom and Board | Norwalk | Groomer, self serve wash | (203) 846-8592 | https://groomandboard.com/ |
| Wash The Dog | Westport | Self serve wash, groomer | (203) 557-9444 | https://www.washthedogwestportct.com/ |
| Pet Pantry Riverside | Riverside | Self serve wash | (203) 344-9295 | https://www.ppwpet.com/locations-hours |
| Pet Pantry Wilton | Wilton | Self serve wash | (203) 761-0444 | https://www.ppwpet.com/locations-hours |
| Pet Pantry New Canaan | New Canaan | Self serve wash | (203) 801-0444 | https://www.ppwpet.com/locations-hours |
| Pet Pantry Fairfield | Fairfield | Self serve wash | (203) 900-1235 | https://www.ppwpet.com/locations-hours |

## Left out

| Name | Why |
| --- | --- |
| Chelita's Grooming | Official site lists White Plains 10603 and a phone, but no street address. |
| Latina Paws | Describes an in home Yonkers salon without a public street address. |
| 4 Paws Dog Grooming Yonkers | Official website SSL connection failed during this check. |
| Doggie Do Stamford | Official website returned empty replies during this check. |
| Choice Pet self serve wash locations | FAQ says some stores offer self service washing, but the official locations list does not mark which stores have a wash. |
| Pet Pantry Larchmont | Locations page does not mark pet wash as available. |

## Fields omitted on purpose

- Ratings, reviews, rankings, and "best" claims are never shown, even when a shop site mentions awards.
- Mobile shops have no map pin and no home address.
- Strawberry Hill hours were not confirmed on the homepage during this check, so hours are omitted on that listing.
- Choice Pet Hartsdale and Fairfield are not listed as washes without a per store official wash mark.
- No business photos or logos were used.

## Pages

- `/dog-groomers` hub with filters, near me, map, town sections, guidance, sponsor block
- `/dog-groomers/westchester`
- `/dog-groomers/fairfield-county`
- `/dog-groomers/[slug]` detail pages for all 20 verified listings
- `/self-serve-dog-wash` (8 verified washes)

## Health guidance

"What to ask before you book" cites the American Veterinary Medical Association vaccinations page: https://www.avma.org/resources-tools/pet-owners/petcare/vaccinations

## Tests

- `npx tsc --noEmit`: pass
- `npm run lint` (includes verify-local-content): pass
- `npm run build`: pass
- Browser 1280 and 390: hub, Westchester, Fairfield, Mount Kisco detail, self serve page
- Filters, map pins, White Plains and ZIP 10605 search, near me denied, tel links: pass

## Screenshots

- `/opt/cursor/artifacts/dog-groomers-hub-desktop.png`
- `/opt/cursor/artifacts/dog-groomers-hub-mobile.png`
- `/opt/cursor/artifacts/dog-groomers-westchester-mobile.png`
- Walkthrough video: `/opt/cursor/artifacts/dog-groomers-hub-filters-nearme-denied-detail-walkthrough.webm`

## Unresolved

- Groom to Bloom hours came from the live Wix homepage scrape in search results; the static HTML fetch alone did not expose hours cleanly.
- Muddy Buddies states Westchester service without a town by town list.
- Do not merge to production until the owner approves.
- PR #11 shared files were touched only with small link and sitemap additions.
