# Dog daycare, boarding, and training report

Branch: `cursor/dog-daycare-directory-383c`
Base: `cursor/dog-groomers-directory-4e7d` (PR #12). Latest fetched tip is still `f1d6ae2`. No newer PR #12 commits were available.
Verified date (America/New_York): 2026-12-22
PR: https://github.com/ronaldregan621/dogrunnearme-web/pull/13
This is the second pass before the owner review. Do not merge or deploy.

## Counts

| Scope | Count |
| --- | --- |
| Total listings | 84 |
| Westchester region | 44 |
| Fairfield region | 40 |
| Daycare type | 55 |
| Boarding type | 56 |
| Training type | 40 |
| Detail pages | 75 |
| Card only listings | 9 |
| Map pins | 60 |
| Left out | 43 |

Some businesses carry more than one type. Type counts overlap.

Card only listings: PetSmart Doggie Day Camp Greenburgh, PetSmart Doggie Day Camp Pelham, Petco Dog Training Mount Vernon, Ludworth Kennels, Dogtopia of Fairfield, Dogtopia of Shelton, Dogtopia of Port Chester, Dogtopia of Norwalk, Dogtopia of Mount Kisco.

## Second pass changes

1. Coverage. Named businesses were checked on their own sites and added when the site confirmed the service: Wag Central Stratford, TownHouse for Dogs and Cats Westport, Lone Pine Kennel, Canine College in Redding, Passage East Kennels, Cassio Pet Resort and Training Center, Pleasant Paws Pet Center, The Art of K9, Dog Training Elite Westchester, Hearts Always Wagging Dog School, and Westchester Wags. Dog Done Good stays out because its site says it no longer serves Westchester. Camp Seawatch stays out because the official site did not load.
2. Town searches. Each Fairfield County town was searched for daycare, boarding or kennel, and trainer or classes. Westchester cities, towns, and the named villages were searched the same way. A nearby facility or a service area mention does not count as an in town listing.
3. Later town checks added Empire State K9 Services in Newtown, 10 Minute Dog in Ridgefield, and Four Blondes Canine Concierge in Darien. Four Blondes is listed for boarding only, because the services page describes boarding and does not describe a daycare service.
4. Public copy. Research phrases were removed from listing fields. Hours, prices, and rules were rewritten as full sentences in one time format, such as Monday to Friday 7am to 7pm. Missing hours are omitted.
5. Fact rechecks. Dog Gone Smart daycare is Monday to Friday 7:30am to 11pm and weekends 8am to 11pm, with the published drop off windows and the 11pm pickup cutoff. Woofz N Wagz hours, prices, and rules are the Harrison pages only. Gracelane is boarding only. PetSmart vaccine rules come from the official day camp requirements page. Dogtopia Fairfield hours are published. Thumping Tails says call for the address and does not describe the stay as home based. Dawg House hours come from its own daycare page.
6. Titles use `Name: Service in Town, ST`, with the listing's main service and the listing town. Training centers say Dog Training. Mobile trainers say Dog Trainer. The site name is dropped when the branded title is longer than 60 characters.
7. Guidance text matches the live AVMA vaccination page and the live AVMA socialization page.
8. Dogtopia pages that only repeated chain text are card only. PetSmart stays card only. Boarding only kennels stay on the hub under the Boarding filter. Trainers with only social media pages were skipped.

## Additions since the first PR commit

Wag Central, TownHouse for Dogs and Cats, Lone Pine Kennel, Canine College, Passage East, Cassio Pet Resort and Training Center, Pleasant Paws Pet Center, The Art of K9, Dog Training Elite Westchester, Hearts Always Wagging Dog School, Westchester Wags, Your Pet's Paradise, Wipe Your Paws Yorktown, Pleasant Grooming of Armonk, Central Animal Hospital, All That Canine, Monroe Town and Country Veterinary Hospital, Marta's Vineyard Canine Resort, Memory Lane Farm, Wolfen1 Dog Training, Dog Haus Pet Care, Pup Paradise, Croton Pet Station, Larchmont Animal Hospital, County Animal Clinic, Bedford Greenwich Animal Hospital, Peace of Mind Pet Care, Dog Tails Canine Services, Dogs That Shine, Petco Dog Training Mount Vernon, Westchester Animal Behavior, South Salem Animal Hospital, Goldens Bridge Veterinary Care Center, Cross River Animal Hospital, Canine Training and Behavior Services, K9 Strategies, K-9 Excursions, TLC Dog Trainer, Empire State K9 Services, 10 Minute Dog, and Four Blondes Canine Concierge.

## Removals and reductions

No listing from the first set of 43 was deleted. These changes reduced what a page claims:

- Gracelane Kennels no longer carries the daycare type.
- Dogtopia of Fairfield, Norwalk, Shelton, Port Chester, and Mount Kisco no longer have detail pages.
- Dawg House weekly open hours were omitted because the official pages publish drop off, pickup, and closing times, not a full weekly clock.
- Your Pet's Paradise hours only state daycare start times, because official pages disagree on the close time.
- Goldens Bridge Veterinary Care Center hours were omitted because official pages disagree.

## Towns with no verified in town listing

A service area mention does not count as an in town listing.

Fairfield County: Easton, New Canaan, New Fairfield, and Weston.

Westchester: Ardsley, Bedford Hills, Briarcliff Manor, Bronxville, Dobbs Ferry, Eastchester, Irvington, Millwood, Rye, Sleepy Hollow, and Somers. Yorktown Heights and Cortlandt Manor are listed under those place names. Katonah, Hartsdale, Chappaqua, Pound Ridge, and North Salem also had no verified in town listing.

Nearby verified places still appear when someone searches those towns. Examples: Dogtopia of Mount Kisco is a nearby daycare for Katonah, and 10 Minute Dog serves Ridgefield and also names New Canaan, Weston, and Redding in its service area. Those nearby places are not listed as being in the empty town.

## Left out after a site check

The full left out table is in `data/dog-daycare/businesses.json`. Notable exclusions:

| Name | Reason |
| --- | --- |
| Dog Done Good | The business says it no longer serves Westchester. |
| Camp Seawatch Kennels | The official site did not load. |
| Pleasant Paws Inn | pleasantpawsinn.com did not load. The Newtown business is Pleasant Paws Pet Center and is listed. |
| Spring Hill Kennels | The official site says the kennel closed on January 11, 2025. |
| Logic Driven Canine Training | The Somers site did not load. |
| Fine Animal Hospital | The current homepage does not list boarding, and the boarding form URL returns a missing page. |
| Quarry Ridge Animal Hospital | Official pages do not state boarding or daycare. |
| VCA Darien Animal Hospital | Official pages do not state public pet boarding. |
| Active Dog | Board and train stays are at a farm in Bethlehem or Watertown, Connecticut, so this was not listed as a Weston kennel or training stay. |
| Turner and Pooch | Daycare and boarding are stated, but the town where dogs stay is not published. |
| Bark and Disco | The contact page says sessions resume in January 2027, and no phone was published. |
| The Woof of Westchester | Boarding is described, but no phone or street address is published. |
| Noah's Bark Wilderness Hikes | The official site did not load. |
| Mount Vernon Dog Training Club | The class page publishes email only, with no phone. |
| Canine Athletic Club | The site does not publish the town or street where camp is held. |
| Loving and Care Pet Grooming | lovingcarepet.com did not show the Mount Vernon business. |
| Rainy Day Pets | The homepage lists daycare and boarding, but the New Rochelle service page did not load. |
| Cee Cee's Pet Sitting and More | The official site did not load. |
| Pup Right Playtime | The official site did not load. |

## Tests

| Test | Result | Summary |
| --- | --- | --- |
| `npx tsc --noEmit` | Pass | No errors |
| `npm run lint` | Pass | No ESLint warnings. verify-local-content ok |
| `npm run build` | Pass | 382 static pages, including 75 daycare detail pages |
| Browser 1280 hub | Pass | 84 listings. Filters All 84, Daycare 55, Boarding 56, Training 40. Map 60 pins |
| Browser 390 hub | Pass | Filters, search, and cards usable. No horizontal overflow |
| County pages | Pass | Westchester 44 listings. Fairfield 40 listings |
| Boarding page | Pass | 56 boarding listings, including boarding only kennels |
| Training page | Pass | 40 training listings |
| Detail pages | Pass | Titles use Name: Service in Town, ST. Thumping Tails says call for the address. Gracelane is boarding only. Dog Gone Smart hours include 11pm. Woofz prices are Harrison prices |
| Card only URLs | Pass | Petco Mount Vernon, Dogtopia Fairfield, and PetSmart Greenburgh return 404 |
| Town and ZIP search | Pass | White Plains and 06830 resolve. A nonsense query shows the no match message and clears earlier results |
| Near me denied | Pass | Graceful message when location is blocked |
| Public copy scan | Pass | No em dashes, en dashes, or leftover research phrases on the checked daycare pages |

Browser screenshots are in `/opt/cursor/artifacts/r4/`, including hub shots at 1280 and 390, boarding and search shots, and detail page shots.

## Known gaps and unresolved items

1. Several official sites did not load, so those businesses stay out: Camp Seawatch, Logic Driven Canine Training, Noah's Bark, Pound Ridge Pet Care, Pup Right Playtime, White Plains School of Animal Training, and Cee Cee's Pet Sitting.
2. Cross River Animal Hospital publishes a street address, but OpenStreetMap did not return a pin for 810 Route 35. The detail page shows the address and says a map pin is not available.
3. Goldens Bridge Veterinary Care Center hours disagree across official pages, so the hours row is omitted.
4. Your Pet's Paradise official pages disagree on the daycare close time, so only the published start times are shown.
5. K-9 Excursions publishes phone 541-601-3431 on its own site. That number is printed as published.
6. Four Blondes Canine Concierge publishes phone 636-345-2737 on its own site. That number is printed as published.
7. TLC Dog Trainer says new clients are being booked for the week of February 1, 2027. The listing stays up because the business site is current.
8. Towns listed above still have no verified in town daycare, kennel, or trainer. Nearby listings are the honest result.
9. PR #12 is still open. This branch already includes its latest fetched tip, `f1d6ae2`.
10. Sponsor prices and Formspree were not changed.

## Answers used in this pass

1. PetSmart stays card only.
2. Trainers with only social media pages stay out.
3. Boarding only kennels stay on the hub under the Boarding filter.
