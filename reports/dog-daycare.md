# Dog daycare, boarding, and training report

Branch: `cursor/dog-daycare-directory-383c`
Base: `cursor/dog-groomers-directory-4e7d` (PR #12). Latest fetched tip is still `f1d6ae2`. No newer PR #12 commits were available.
Verified date (America/New_York): 2026-12-22
PR: https://github.com/ronaldregan621/dogrunnearme-web/pull/13
This is the second pass cleanup before the owner review. Do not merge or deploy.

## Counts

| Scope | Count |
| --- | --- |
| Total listings | 151 |
| Westchester region | 69 |
| Fairfield region | 82 |
| Daycare type | 74 |
| Boarding type | 93 |
| Training type | 79 |
| Detail pages | 116 |
| Card only listings | 35 |
| Map pins | 108 |
| Left out | 44 |

Some businesses carry more than one type. Type counts overlap.

Card only listings: Dogtopia of Fairfield, Dogtopia of Norwalk, Dogtopia of Shelton, PetSmart Doggie Day Camp Greenburgh, Ludworth Kennels, Dogtopia of Mount Kisco, PetSmart Doggie Day Camp Pelham, Dogtopia of Port Chester, Bark Busters Westchester, Dog Training Elite Westchester, Dogs That Shine, Petco Dog Training Mount Vernon, Empire State K9 Services, Port Chester Obedience Training Club, Canine Dimensions Westchester, The Polite Pooch, Canine Kindergarten, Petco Dog Training Yonkers, Petco Dog Training Larchmont, Petco Dog Training Mount Kisco, Petco Dog Training Hartsdale, PetSmart Dog Training Yonkers, PetSmart Stamford, PetSmart Dog Training Norwalk, Canine Diplomat, Michele Wan Dog Training, Spodnick's K-9, Vincent DeMaio Dog Training, Petco Dog Training Norwalk, Petco Dog Training Brookfield, Petco Dog Training Fairfield, Petco Dog Training Danbury, Petco Dog Training Westport, Petco Dog Training Bridgeport, Petco Dog Training Stratford.

## Second pass changes

1. Coverage. Named businesses were checked on their own sites and added when the site confirmed the service: Wag Central Stratford, TownHouse for Dogs and Cats Westport, Lone Pine Kennel, Canine College in Redding, Passage East Kennels, Cassio Pet Resort and Training Center, Pleasant Paws Pet Center, The Art of K9, Dog Training Elite Westchester, Hearts Always Wagging Dog School, and Westchester Wags. Dog Done Good stays out because its site says it no longer serves Westchester. Camp Seawatch stays out because the official site returned an error again.
2. Town searches. Each Fairfield County town was searched for daycare, boarding or kennel, and trainer or classes. Westchester cities, towns, and the named villages were searched the same way. A nearby facility or a service area mention does not count as an in town listing.
3. Later town checks added Empire State K9 Services in Newtown, 10 Minute Dog in Ridgefield, and Four Blondes Canine Concierge in Darien. Four Blondes is listed for boarding only, because the services page describes boarding and does not describe a daycare service.
4. A further coverage pass opened official pages for businesses found in those town searches and added only the ones those pages confirmed. That pass added daycare, kennel, veterinary boarding, and trainer listings, including Pets a Go Go in Briarcliff Manor and Stamford, Harbor Pets in Stamford, and veterinary hospitals that publicly offer boarding. Patient only or client only boarding is stated on those listings.
5. Public copy. Research phrases were removed from listing fields. Hours, prices, and rules were rewritten as full sentences in one time format, such as Monday to Friday 7am to 7pm. Missing hours are omitted.
6. Fact rechecks. Dog Gone Smart daycare is Monday to Friday 7:30am to 11pm and weekends 8am to 11pm, with the published drop off windows and the 11pm pickup cutoff. Woofz N Wagz hours, prices, and rules are the Harrison pages only. Gracelane is boarding only. PetSmart vaccine rules come from the official day camp requirements page. Dogtopia Fairfield hours are published. Thumping Tails says call for the address and does not describe the stay as home based. Dawg House hours come from its own daycare page.
7. Titles use `Name: Service in Town, ST`, with the listing's main service and the listing town. Training centers say Dog Training. Mobile trainers say Dog Trainer. The site name is dropped when the branded title is longer than 60 characters.
8. Guidance text matches the live AVMA vaccination page and the live AVMA socialization page.
9. Dogtopia pages that only repeated chain text are card only. PetSmart and Petco training pages that repeat chain text are card only. Boarding only kennels stay on the hub under the Boarding filter. Trainers with only social media pages were skipped.

## Additions since the first PR commit

Earlier second pass additions: Wag Central, TownHouse for Dogs and Cats, Lone Pine Kennel, Canine College, Passage East, Cassio Pet Resort and Training Center, Pleasant Paws Pet Center, The Art of K9, Dog Training Elite Westchester, Hearts Always Wagging Dog School, Westchester Wags, Your Pet's Paradise, Wipe Your Paws Yorktown, Pleasant Grooming of Armonk, Central Animal Hospital, All That Canine, Monroe Town and Country Veterinary Hospital, Marta's Vineyard Canine Resort, Memory Lane Farm, Wolfen1 Dog Training, Dog Haus Pet Care, Pup Paradise, Croton Pet Station, Larchmont Animal Hospital, County Animal Clinic, Bedford Greenwich Animal Hospital, Peace of Mind Pet Care, Dog Tails Canine Services, Dogs That Shine, Petco Dog Training Mount Vernon, Westchester Animal Behavior, South Salem Animal Hospital, Goldens Bridge Veterinary Care Center, Cross River Animal Hospital, Canine Training and Behavior Services, K9 Strategies, K-9 Excursions, TLC Dog Trainer, Empire State K9 Services, 10 Minute Dog, and Four Blondes Canine Concierge.

Coverage additions after those town searches: Playdates for Pets, Pets a Go Go Briarcliff Manor, Reining Cats and Dogs, Caleb's Canine Care, Port Chester Obedience Training Club, Rye Harrison Veterinary Hospital, Yorktown Animal Hospital, Family Dog Care, Pelham Animal Hospital, Canine Dimensions Westchester, The Polite Pooch, Casey's Canine Adventures, K9 Training, Pleasantville Animal Hospital, Mamaroneck Veterinary Hospital, Pets Alive Westchester, Canine Kindergarten, Roxia's Dog Training, Petchester Veterinary, The Family Dog, Petco Dog Training Yonkers, Petco Dog Training Larchmont, Petco Dog Training Mount Kisco, Petco Dog Training Hartsdale, PetSmart Dog Training Yonkers, Harbor Pets, Pets a Go Go Stamford, PetSmart Stamford, Bull's Head Pet Hospital, Hope Veterinary Group, Kindred Canine Co, The Boarding House, Norwalk Animal Hospital, PetSmart Dog Training Norwalk, Bethel Veterinary Hospital, Brookfield Animal Hospital, Roxy's Retreat, The Exceptional Pet, Canine Diplomat, All 4 PAWSitive, Mt. Pleasant Hospital for Animals, Engelberg Kristy Animal Hospital, Highway Animal Hospital, The Balanced K-9, Hat City Vets, Reid Veterinary Center, Trumbull Animal Hospital, Creature Comfort, Schulhof Animal Hospital, Michele Wan Dog Training, Instinct Canine, Spodnick's K-9, Ridgefield Veterinary Center, Positive Vibes Dogs, One Smart Dog, Greenwich Animal Hospital, Vincent DeMaio Dog Training, Ash Creek Animal Hospital, Blue Cross Animal Hospital, 203 Pet Service, Petco Dog Training Norwalk, Petco Dog Training Brookfield, Petco Dog Training Fairfield, Petco Dog Training Danbury, Petco Dog Training Westport, Petco Dog Training Bridgeport, and Petco Dog Training Stratford.

PetSmart Greenburgh and PetSmart Pelham now also carry the training type, because each store publishes a dog training page. Both stay card only.

## Thin page cleanup

Twenty seven detail pages had no hours, prices, rules, or evaluation facts. Each official site was opened once.

Fifteen kept a detail page after published facts were added: Croton Pet Station, Westchester Animal Behavior, K9 Strategies, Pelham Animal Hospital, K9 Training, Pleasantville Animal Hospital, Brookfield Animal Hospital, All 4 PAWSitive, Mt. Pleasant Hospital for Animals, Highway Animal Hospital, Hat City Vets, One Smart Dog, Ash Creek Animal Hospital, Blue Cross Animal Hospital, and 203 Pet Service.

Twelve are now card only, with no detail URL in the sitemap: Bark Busters Westchester, Dog Training Elite Westchester, Dogs That Shine, Empire State K9 Services, Port Chester Obedience Training Club, Canine Dimensions Westchester, The Polite Pooch, Canine Kindergarten, Canine Diplomat, Michele Wan Dog Training, Spodnick's K-9, and Vincent DeMaio Dog Training.

Other copy fixes in this cleanup:

- Marta's Vineyard no longer says summer 2026. Summary and rules say call to ask whether new clients are being accepted.
- Central Animal Hospital says it offers pet boarding.
- Public "The site says" phrases were rewritten as direct statements or "According to the business."
- Dog Tails Canine Services moved the full schedule note out of price text. The summary now says call to ask about openings.

## Removals and reductions

No listing from the first set of 43 was deleted. These changes reduced what a page claims:

- Gracelane Kennels no longer carries the daycare type.
- Dogtopia of Fairfield, Norwalk, Shelton, Port Chester, and Mount Kisco no longer have detail pages.
- Dawg House weekly open hours were omitted because the official pages publish drop off, pickup, and closing times, not a full weekly clock.
- Your Pet's Paradise hours only state daycare start times, because official pages disagree on the close time.
- Goldens Bridge Veterinary Care Center hours were omitted because official pages disagree.
- Reining Cats and Dogs hours were omitted because the daycare page and the homepage disagree.
- Bull's Head Pet Hospital hours were omitted because the same page prints two different schedules.
- Norwalk Animal Hospital hours were omitted because the boarding page and the footer disagree on Monday hours.

## Towns with no verified in town listing

A service area mention does not count as an in town listing.

Fairfield County: Easton, New Canaan, New Fairfield, and Weston.

Westchester: Bedford Hills, Bronxville, Buchanan, Chappaqua, Dobbs Ferry, Irvington, Katonah, Millwood, North Salem, Pound Ridge, Sleepy Hollow, and Somers.

These towns now have at least one verified in town listing: Ardsley, Briarcliff Manor, Eastchester, Hartsdale, Rye, and Yorktown Heights. Mount Vernon still has only the Petco training card. Scarsdale still has only Central Animal Hospital boarding.

Nearby verified places still appear when someone searches an empty town. Examples: Dogtopia of Mount Kisco is a nearby daycare for Katonah, and 10 Minute Dog serves Ridgefield and also names New Canaan, Weston, and Redding in its service area. Those nearby places are not listed as being in the empty town.

## Left out after a site check

The full left out table is in `data/dog-daycare/businesses.json`. Notable exclusions:

| Name | Reason |
| --- | --- |
| Dog Done Good | The business says it no longer serves Westchester. |
| Camp Seawatch Kennels | The official site returned an error again. |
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
| TheK9Workshop | Training and a phone are published, but the site does not name the town or street where training takes place. |
| RF Dogs | Training, boarding, and daycare are described for Northeast Westchester, but no town or street is published. |
| The Behavior Clinic for Cats and Dogs | The site offers veterinary behavioral consultations, not daycare, kennel boarding, or public training classes. |
| Noah's Bark Wilderness Hikes | The official site did not load. |
| Mount Vernon Dog Training Club | The class page publishes email only, with no phone. |
| Canine Athletic Club | The site does not publish the town or street where camp is held. |
| Loving and Care Pet Grooming | lovingcarepet.com did not show the Mount Vernon business. |
| Rainy Day Pets | The homepage lists daycare and boarding, but the New Rochelle service page did not load. |
| Cee Cee's Pet Sitting and More | The official site did not load. |
| Pup Right Playtime | The official site did not load. |
| Jauja Pet | The site lists boarding and play day, but it does not say whether Greenwich, Rye, or both offer those services. |

## Tests

| Test | Result | Summary |
| --- | --- | --- |
| `npx tsc --noEmit` | Pass | No errors |
| `npm run lint` | Pass | No ESLint warnings. verify-local-content ok |
| `npm run build` | Pass | 423 static pages, including 116 daycare detail pages |
| Browser 1280 hub | Pass | 151 listings. Filters All 151, Daycare 74, Boarding 93, Training 79. Map 108 pins |
| Browser 390 hub | Pass | Filters, search, and cards usable. No horizontal overflow |
| County pages | Pass | Westchester 69 listings. Fairfield 82 listings |
| Boarding page | Pass | 93 boarding listings, including boarding only kennels |
| Training page | Pass | 79 training listings |
| Detail pages | Pass | 116 detail pages. Thin pages without published facts are card only |
| Card only URLs | Pass | Card only slugs are not generated. Cards link to county hubs |
| Town and ZIP search | Pass | White Plains and 06830 resolve. A nonsense query shows the no match message and clears earlier results |
| Near me denied | Pass | Graceful message when location is blocked |
| Public copy scan | Pass | No em dashes, en dashes, or leftover research phrases in the daycare data and pages |

Browser screenshots are in `/opt/cursor/artifacts/r5/`, including hub shots at 1280 and 390, boarding and search shots, and detail page shots.

## Known gaps and unresolved items

1. Several official sites did not load, so those businesses stay out: Camp Seawatch, Logic Driven Canine Training, Noah's Bark, Pound Ridge Pet Care, Pup Right Playtime, White Plains School of Animal Training, and Cee Cee's Pet Sitting.
2. Cross River Animal Hospital publishes a street address, but OpenStreetMap did not return a pin for 810 Route 35. The detail page shows the address and says a map pin is not available.
3. Pets Alive Westchester publishes 100 Warehouse Lane South in Elmsford. OpenStreetMap resolved 100 Warehouse Lane, not the South address, so the listing has no map pin.
4. Goldens Bridge Veterinary Care Center hours disagree across official pages, so the hours row is omitted.
5. Your Pet's Paradise official pages disagree on the daycare close time, so only the published start times are shown.
6. Reining Cats and Dogs, Bull's Head Pet Hospital, and Norwalk Animal Hospital hours disagree on the official pages, so those hours rows are omitted.
7. K-9 Excursions publishes phone 541-601-3431 on its own site. That number is printed as published.
8. Four Blondes Canine Concierge publishes phone 636-345-2737 on its own site. That number is printed as published.
9. TLC Dog Trainer says new clients are being booked for the week of February 1, 2027. Michele Wan Dog Training says new training clients start in May 2027. Both listings stay up because the business sites are current.
10. Towns listed above still have no verified in town daycare, kennel, or trainer. Nearby listings are the honest result.
11. PR #12 is still open. This branch already includes its latest fetched tip, `f1d6ae2`.
12. Sponsor prices and Formspree were not changed.

## Answers used in this pass

1. PetSmart stays card only.
2. Trainers with only social media pages stay out.
3. Boarding only kennels stay on the hub under the Boarding filter.
