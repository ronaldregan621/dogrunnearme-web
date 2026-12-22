# Dog daycare, boarding, and training report

Branch: `cursor/dog-daycare-directory-383c`
Base: `cursor/dog-groomers-directory-4e7d` (PR #12), including its latest commits through `f1d6ae2`
Verified date (America/New_York): 2026-12-22
PR: https://github.com/ronaldregan621/dogrunnearme-web/pull/13
Preview: https://dogrunnearme-web-git-cursor-dog-daycar-7dee36-kamaal-s-projects.vercel.app/dog-daycare
Feature commit: `74ce04c7c92d5209b3fccac2c42870dbdbdcf399`
Head SHA: `0522addeab5a96860abd551e1320f7b334c424f0` 

## Counts

| Scope | Count |
| --- | --- |
| Total listings | 43 |
| Westchester region | 23 |
| Fairfield region | 20 |
| Daycare type | 35 |
| Boarding type | 32 |
| Training type | 15 |
| Detail pages | 40 |
| Card only listings | 3 |
| Left out | 13 |

Some businesses carry more than one type. Type counts can overlap.

Card only listings, kept as full cards on the hub and county pages: PetSmart Doggie Day Camp Greenburgh, PetSmart Doggie Day Camp Pelham, Ludworth Kennels.

## What was built

1. `/dog-daycare` hub with county cards, daycare/boarding/training filters, near me (town and ZIP), map, town listings, What to ask guidance, and sponsor block.
2. `/dog-daycare/westchester` and `/dog-daycare/fairfield-county` county pages.
3. `/dog-boarding` and `/dog-training` as their own pages with unique intros and matching listings only.
4. Detail pages for listings with enough location specific facts. Thin chain cards stay card only.
5. Cross links between matching groomer and daycare pages for Dogtopia New Rochelle, Woofz N Wagz Harrison, Strawberry Hill Norwalk, Wags Danbury, Central Bark Danbury, and Wipe Your Paws Mount Kisco.
6. Small internal links from homepage, footer, sitemap, llms.txt, parks layout, Fairfield guide, Westchester town pages, and groomers hub.

## Tests

| Test | Result | Summary |
| --- | --- | --- |
| `npx tsc --noEmit` | Pass | No errors |
| `npm run lint` | Pass | No ESLint warnings; verify-local-content ok |
| `npm run build` | Pass | Static pages for hub, counties, boarding, training, and detail slugs |
| Browser 1280 hub | Pass | Filters, map pins, listings, sponsor block |
| Browser 390 hub | Pass | Mobile layout, filters, near me |
| County pages | Pass | Westchester 23 listings; Fairfield 20 listings |
| Boarding page | Pass | Unique intro; 32 boarding listings |
| Training page | Pass | Unique intro; 15 training listings |
| Detail + call for address | Pass | Dogtopia New Rochelle has map, tel link, source, checked date; Bark and Learn shows call for address with no map pin |
| Town and ZIP search | Pass | White Plains, 06830, 10583 resolve; junk query shows no match |
| Near me denied | Pass | Graceful message when location is blocked |
| Tel links | Pass | Call buttons use `tel:+1...` |

Screenshots and walkthrough video live under `/opt/cursor/artifacts/`, including `01-hub-1280-top.png`, `02-hub-390-hero.png`, `05-boarding-1280-top.png`, `06-training-1280-top.png`, `07a-detail-dogtopia-new-rochelle-1280-top-view.png`, `07b-detail-bark-and-learn-rye-brook-1280-top-view.png`, filter and near me shots, and `walkthrough-hub-filters-search-detail.webm`.

## Groomer cross links

| Daycare listing | Groomer slug |
| --- | --- |
| Dogtopia of New Rochelle | dogtopia-new-rochelle |
| Wipe Your Paws Mount Kisco Daycare | wipe-your-paws-mount-kisco |
| Woofz N Wagz Harrison | woofz-n-wagz-harrison |
| Central Bark Danbury | central-bark-danbury |
| Wags Doggie Daycamp and Boarding | wags-danbury |
| Strawberry Hill Groom and Board | strawberry-hill-norwalk |

## Listings included

### Westchester

| Name | Town | Types | Phone | Detail page | Checked | Source |
| --- | --- | --- | --- | --- | --- | --- |
| Northwind Kennels | Bedford | Boarding | (914) 234-3771 | Yes | 2026-12-22 | https://www.northwindkennelsny.com/boarding-rates-2/ |
| Dogtopia of Yorktown | Cortlandt Manor | Daycare, Boarding | (914) 930-8131 | Yes | 2026-12-22 | https://www.dogtopia.com/newyork-yorktown/ |
| Buddy's Barking Lot | Elmsford | Daycare, Boarding | (914) 345-3000 | Yes | 2026-12-22 | https://www.buddysbarkinglotny.com/ |
| PetSmart Doggie Day Camp Greenburgh | Greenburgh | Daycare | (914) 461-2306 | Card only | 2026-12-22 | https://stores.petsmart.com/ny/greenburgh/greenburgh/petshotel-doggie-day-camp |
| Thumping Tails | Harrison | Boarding | (914) 508-0985 | Yes | 2026-12-22 | https://www.thumping-tails.com/dog-boarding-services-new-york/ |
| Woofz N Wagz Harrison | Harrison | Daycare, Boarding | (914) 529-0722 | Yes | 2026-12-22 | https://www.woofznwagz.com/ |
| Ludworth Kennels | Hastings-on-Hudson | Boarding | (914) 478-1633 | Card only | 2026-12-22 | http://ludworthkennels.com/ |
| The Dog Stop Mamaroneck | Mamaroneck | Daycare, Boarding | (914) 222-9400 | Yes | 2026-12-22 | https://thedogstop.com/locations/new-york/mamaroneck/ |
| Dogtopia of Mount Kisco | Mount Kisco | Daycare, Boarding | (914) 218-8258 | Yes | 2026-12-22 | https://www.dogtopia.com/newyork-mountkisco/ |
| Wipe Your Paws Mount Kisco Daycare | Mount Kisco | Daycare | (914) 242-7297 | Yes | 2026-12-22 | https://www.wipeyourpawsny.com/daycare.html |
| Dogtopia of New Rochelle | New Rochelle | Daycare, Boarding, Training | (914) 908-4707 | Yes | 2026-12-22 | https://www.dogtopia.com/new-rochelle/ |
| Gracelane Kennels | Ossining | Boarding, Daycare | (914) 762-6188 | Yes | 2026-12-22 | https://www.gracelane.com/ |
| Just Happy Dogs | Peekskill | Daycare | (914) 257-3917 | Yes | 2026-12-22 | https://justhappydogs.com/doggy-daycare/ |
| PetSmart Doggie Day Camp Pelham | Pelham | Daycare | (914) 235-0796 | Card only | 2026-12-22 | https://stores.petsmart.com/ny/pelham/pelham/petshotel-doggie-day-camp |
| Dogtopia of Port Chester | Port Chester | Daycare, Boarding | (914) 908-4710 | Yes | 2026-12-22 | https://www.dogtopia.com/newyork-portchester/ |
| Bark and Learn | Rye Brook | Daycare, Boarding, Training | (914) 629-6011 | Yes | 2026-12-22 | https://barkandlearn.com/ |
| Kennedy Canine Center | Tuckahoe | Daycare, Training | (914) 779-2695 | Yes | 2026-12-22 | https://www.kennedycaninecenter.net/Dog-Day-Care-and-Behavior-Modification-Tuckahoe-NY |
| Paws and Play Pet Resort | Tuckahoe | Daycare, Boarding, Training | (914) 337-2948 | Yes | 2026-12-22 | https://www.pawsandplaypetresort.com/ |
| Sit Means Sit Dog Training of Westchester | Valhalla | Training | (914) 687-5532 | Yes | 2026-12-22 | https://www.sitmeanssitctny.com/ |
| Bark Busters Westchester | Westchester County | Training | (877) 500-2275 | Yes | 2026-12-22 | https://www.barkbusters.com/dog-training/westchester-ny/ |
| Camelot Dog Training West | Westchester County | Training | (914) 296-4100 | Yes | 2026-12-22 | https://camelotdogtrainingwest.com/ |
| Canine Time | White Plains | Daycare | (914) 358-4488 | Yes | 2026-12-22 | https://caninetimeny.com/doggy-day-care/ |
| Hospitable Hounds | White Plains | Training | (914) 393-9118 | Yes | 2026-12-22 | https://www.hospitablehounds.com/ |

### Fairfield

| Name | Town | Types | Phone | Detail page | Checked | Source |
| --- | --- | --- | --- | --- | --- | --- |
| Camp Bow Wow Fairfield Trumbull | Bridgeport | Daycare, Boarding | (475) 255-2351 | Yes | 2026-12-22 | https://www.campbowwow.com/fairfield-trumbull/ |
| The Furry Inn | Bridgeport | Daycare, Boarding | (203) 981-4973 | Yes | 2026-12-22 | https://www.thefurryinndogboardingdaycare.com/ |
| Central Bark Danbury | Danbury | Daycare, Boarding, Training | (203) 616-5144 | Yes | 2026-12-22 | https://www.centralbarkusa.com/danbury/ |
| Dawg House Daycare and Boarding | Danbury | Daycare, Boarding, Training | (203) 448-8525 | Yes | 2026-12-22 | https://dawghousedaycareandboarding.com/daycare/ |
| Wags Doggie Daycamp and Boarding | Danbury | Daycare, Boarding | (203) 744-9247 | Yes | 2026-12-22 | https://wagsdaycamp.com/dog-daycare/ |
| Dogtopia of Fairfield | Fairfield | Daycare, Boarding | (203) 993-6757 | Yes | 2026-12-22 | https://www.dogtopia.com/connecticut-fairfield/ |
| Dog Gone Smart | Norwalk | Daycare, Boarding, Training | (203) 838-7729 | Yes | 2026-12-22 | https://www.doggonesmart.com/home |
| Dogtopia of Norwalk | Norwalk | Daycare, Boarding | (203) 993-6822 | Yes | 2026-12-22 | https://www.dogtopia.com/connecticut-norwalk/ |
| Strawberry Hill Groom and Board | Norwalk | Boarding | (203) 846-8592 | Yes | 2026-12-22 | https://groomandboard.com/ |
| PAWS of Greenwich | Old Greenwich | Daycare, Boarding, Training | (203) 742-9170 | Yes | 2026-12-22 | https://pawsofgreenwich.com/ |
| Dogtopia of Shelton | Shelton | Daycare, Boarding | (203) 973-7233 | Yes | 2026-12-22 | https://www.dogtopia.com/connecticut-shelton/ |
| Camp Bow Wow Stamford | Stamford | Daycare, Boarding | (203) 442-9429 | Yes | 2026-12-22 | https://www.campbowwow.com/stamford/ |
| Dogtopia of Stamford Downtown | Stamford | Daycare, Boarding | (203) 716-6013 | Yes | 2026-12-22 | https://www.dogtopia.com/stamford-downtown/ |
| K9 Resorts Stamford | Stamford | Daycare, Boarding | (203) 344-7615 | Yes | 2026-12-22 | https://www.k9resorts.com/stamford/ |
| Room for Paws Pet Resort | Stamford | Daycare, Boarding, Training | (203) 459-0002 | Yes | 2026-12-22 | https://www.roomforpawspetresort.com/ |
| Spot On Veterinary Hospital and Hotel Stamford | Stamford | Daycare, Boarding, Training | (203) 973-7768 | Yes | 2026-12-22 | https://spotonvet.com/ |
| Wagmore | Stamford | Daycare, Boarding | (203) 658-8231 | Yes | 2026-12-22 | https://wagmorect.com/ |
| Pet Degree Dog Training Center | Trumbull | Training, Daycare | (203) 268-2275 | Yes | 2026-12-22 | https://petdegreedogtraining.com/ |
| Spot On Veterinary Hospital and Hotel Westport | Westport | Daycare, Boarding | (203) 303-9933 | Yes | 2026-12-22 | https://spotonvet.com/ |
| Benny's Backyard Daycare and Boarding | Wilton | Daycare, Boarding | (203) 914-2412 | Yes | 2026-12-22 | https://www.bennysbackyarddogs.com/ |

## Left out

| Name | Reason |
| --- | --- |
| Westchester K-9 | Facility is in Carmel in Putnam County. |
| Haute Dog Hotel Southbury | Southbury is in New Haven County. |
| Dogtopia of Milford | Milford is in New Haven County. |
| Wiggles Pet Resort | Mahopac is in Putnam County. |
| Happy Cat Hotel and Spa Westchester | Cat focused hotel. |
| Unleashed Doggie Daycare New Milford | New Milford is in Litchfield County. |
| Dawg On It Doggie Daycare | Official site did not publish street address or phone for listing use. |
| Pleasant Paws Inn | Official website did not load for verification. |
| Tails R Waggin Inc | Official domain unavailable. |
| PeggiLand Yonkers | Not verified from an official business site for daycare or boarding. |
| Evans Canine Care | Official website not confirmed with publishable daycare facts. |
| Pets a Go Go | Official pages not confirmed for in county daycare or boarding locations in this pass. |
| Pooch Hotel Norwalk | No operating official location page verified. |

## Known gaps and unresolved items

1. Town by town coverage is strong in major hubs (Stamford, Norwalk, Danbury, White Plains, Dogtopia corridors) but smaller towns may still have independents that did not surface with a loadable official site during this pass.
2. Some kennels publish limited online facts; Ludworth stays card only. Pleasant Paws Inn and Tails R Waggin remain out until an official page can be checked.
3. Bark Busters uses the published national booking number from the Westchester page. Local trainer identity is Nicole Martel on that page.
4. PR #12 (groomers) is still open and may keep changing. This branch was rebased onto its latest tip before finish; another groomer follow up may need a later merge.
5. Sponsor prices and Formspree were not changed. Sponsor blocks stay empty labeled spots.
6. Vercel preview for `74ce04c` is READY at the branch alias above. A follow up push of this report will create a newer preview for the report commit.

## Questions for the architect

1. Should PetSmart Doggie Day Camp stay card only, or should a thin detail page be added once vaccine rules are confirmed from each store page?
2. Do you want a later pass to add more trainers that only publish Instagram or Facebook as the official presence?
3. Should boarding only kennels without daycare still appear in the daycare hub filters as Boarding, as they do now?
