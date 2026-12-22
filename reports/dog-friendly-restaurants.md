# Dog friendly restaurants report

Branch: `cursor/dog-friendly-restaurants-1e34`
Base: `cursor/dog-daycare-directory-383c` (PR #13)
Verified date: 2026-12-22
PR: https://github.com/ronaldregan621/dogrunnearme-web/pull/14
Preview: https://dogrunnearme-web-git-cursor-dog-friend-d2ab43-kamaal-s-projects.vercel.app/dog-friendly-restaurants
Head SHA: `9686fcfff5b1885d02cc4ba9309acf68e6f94b30`

No merge. No deploy.

## Counts

| Scope | Count |
| --- | --- |
| Total listings | 63 |
| Westchester | 30 |
| Fairfield | 33 |
| Restaurant type | 52 |
| Cafe type | 12 |
| Brewery and bar type | 14 |
| Brunch type | 32 |
| Strong proof | 40 |
| Reported proof | 23 |
| Detail pages | 40 |
| Card only | 23 |
| Map pins | 63 |
| Left out | 54 |

Type counts overlap. Confirmed listings sort above reported listings by default. Near me results stay in distance order. Reported cards show "Reported dog friendly. Call to confirm." once, as the card or detail badge.

## This pass

1. Rewrote every summary by hand. Each one says what kind of place it is, where dogs can sit when a source says so, and any season limit, with each fact once.
2. `services_stated` now lists real features such as patio dining, a dog menu, water bowls, or weekend brunch.
3. Red Horse stays limited to the Yappy Hour page: every day 3pm to 6pm on the patio, with water bowls on site.
4. Reported listings stay, with the label, below confirmed listings.
5. Hours are current winter hours checked on December 22, 2026, or omitted.
6. Patio rules now list the Public Health Law 1352-e conditions in plain words, including pitcher refills and cleaning of soiled surfaces.

## OpenTable rechecks

Live OpenTable pages were reopened on December 22, 2026 with cache bypass. Exact Additional lines:

- Red Hat on the River (`https://www.opentable.com/r/red-hat-on-the-river-irvington`): `Bar Dining, Bar/Lounge, Beer, Cocktails, Corkage Fee, Delivery, Dog Friendly, Full Bar, Gender Neutral Restroom, Gluten-free Options, Non-Smoking, Patio/Outdoor Dining, Patio/Outdoor Dining, Private Room, Vegan, View, Weekend Brunch, Wheelchair Access, Wine`. Kept as strong. Westchester Magazine also says the outdoor seating can be enjoyed with a dog.
- 179 Bar and Grill (`https://www.opentable.com/r/179-bar-and-grill-new-rochelle`): `Beer, BYO Wine, Cafe, Cocktails, Corkage Fee, Delivery, Dog Friendly, Full Bar, Gender Neutral Restroom, Gluten-free Options, High Tea, Late Night, Non-Smoking, Patio/Outdoor Dining, Patio/Outdoor Dining, Takeout, Vegan, Weekend Brunch, Wheelchair Access, Wine`. Kept as strong. Hours come from the official site: Wednesday and Thursday 12pm to 9:30pm, Friday and Saturday 12pm to 10pm, Sunday Monday and Tuesday 12pm to 9pm.
- Sign of the Whale: Additional line includes `Dog Friendly`. Official homepage phone is (475) 250-2662. OpenTable lists (203) 883-8282. The listing uses the official phone.
- Arezzo Ristorante: Additional line includes `Dog Friendly`.
- Gabriele's of Westport: Additional line includes `Dog Friendly`.
- South Bay Fairfield: Additional line includes `Dog Friendly`.
- Tequila Escape Stamford: Additional line includes `Dog Friendly`. Hours come from the official Stamford listing, which differ from OpenTable.
- Towne Parlor Pizza: Additional line includes `Dog Friendly`. Phone comes from the official site.

Search snippets and OpenTable FAQ paraphrases of guest reviews were not used as proof.

## Coverage

lohud, May 9, 2025. The live page after the intro was blocked, so the Westchester list was read from the indexed article text. Every Westchester entry was checked. Rockland and Putnam were skipped. Westchester names in that guide:

- Bobo's Cafe, Chappaqua, Baldwin Place, and Somers. All three are listed as reported. Hours and addresses were rechecked on the Bobo's locations page. Dog wording still rests on the dated guide.
- Hudson Social, Dobbs Ferry. Already listed.
- Nadine's, 715 Saw Mill River Road, Yorktown Heights. Listed as reported. Official site has no dog statement. The listing does not say dogs sit in the biergarten.
- Our Place Kitchen and Bar, 334 Underhill Ave, Yorktown Heights. Listed as reported. Official site mentions a patio, not dogs.
- Red Horse by David Burke. Strong, from the Yappy Hour page.
- River Outpost Brewing Co. Strong, beer garden only.
- Southern Table Kitchen and Bar. Reported.
- The Dog Den. Reported.
- Walter's Hot Dogs, Mamaroneck only in the lohud list. The White Plains Walter's stays listed from the April 2026 magazine guide.
- Wood and Fire, Pleasantville and Scarsdale. Reported.
- Yonkers Brewing Co. Reported.
- Half Moon is named in the lohud intro for waterfront dining. It is not in the dog friendly list, and the official FAQ says pets are not allowed unless they are service animals. Left out.
- Red Barn Cidery is a Rockland treat shoutout. Skipped.

Westchester Magazine, April 17, 2026. Every entry was re-read. Bridge View Tavern stays left out because the official beer garden policy discourages dogs. The other magazine entries are listed.

Named leads rechecked on the restaurant site, FAQ, social page, or reservation profile. None met the proof rules, so none were added: Lusardi's, Augie's, and Stanz Cafe in Larchmont; Terra, Doppio, Eastend, and L'Escale in Greenwich; Tigin Irish Pub, Bedford Hall, and Winfield Street Coffee in Stamford; Terrain Cafe, Spotted Horse Tavern, Knot Norm's, and bartaco; Brick Walk Tavern and Gruel Britannia in Fairfield.

OpenTable and Resy profiles were searched for the larger towns named in the review. A place was added only when the live Additional line included Dog Friendly. Review FAQ text and patio mentions were not enough. Resy pages checked for Greenwich, Norwalk, and Westport did not state a dog policy.

Towns from that search list that still have no listing: Port Chester, Mount Kisco, Bedford, Armonk, Croton, and Hastings. Dobbs Ferry, White Plains, Rye, Yonkers, Greenwich, Stamford, Darien, New Canaan, Norwalk, Westport, Fairfield, Danbury, and Ridgefield have at least one listing. Pleasantville has reported listings.

## Additions since the last pushed commit

| Name | Town | County | Proof | Page |
| --- | --- | --- | --- | --- |
| Le Pain Quotidien Greenwich | Greenwich | Fairfield | strong, own store page | Detail |
| La Taqueria Greenwich | Greenwich | Fairfield | strong, own page | Detail |
| La Taqueria Darien | Darien | Fairfield | strong, own page | Detail |
| Le Penguin | Greenwich | Fairfield | strong, own FAQ | Detail |
| Le Fat Poodle | Old Greenwich | Fairfield | strong, own FAQ | Detail |
| Bistro Versailles | Greenwich | Fairfield | strong, OpenTable Dog Friendly | Detail |
| Farmhouse at the Crossroads | Stamford | Fairfield | strong, OpenTable Dog Friendly | Detail |
| Zucca Gastrobar | Westport | Fairfield | strong, OpenTable Dog Friendly | Detail |
| Bobo's Cafe Baldwin Place | Baldwin Place | Westchester | reported, lohud May 9, 2025 | Card |
| Shake Shack Stamford | Stamford | Fairfield | reported, Moffly July 22, 2025 | Card |
| Sign of the Whale | Stamford | Fairfield | strong, OpenTable Dog Friendly | Detail |
| Arezzo Ristorante | Westport | Fairfield | strong, OpenTable Dog Friendly | Detail |
| Gabriele's of Westport | Westport | Fairfield | strong, OpenTable Dog Friendly | Detail |
| South Bay Fairfield | Fairfield | Fairfield | strong, OpenTable Dog Friendly | Detail |
| Tequila Escape Stamford | Stamford | Fairfield | strong, OpenTable Dog Friendly | Detail |
| Towne Parlor Pizza | Stamford | Fairfield | strong, OpenTable Dog Friendly | Detail |

## Removals

- Sunset Grille. The official site still says the restaurant is open mid April through October and closed for the winter. Left out of the December directory.

## Patio rules

Reopened December 22, 2026.

New York Public Health Law 1352-e, on the state Senate page and the 2025 Justia text, still allows companion dogs only in an outdoor dining area, and only if the restaurant chooses to allow them. The statute has not been rewritten to allow companion dogs indoors. The state health department FAQ, last revised August 2017, still says companion animals are not permitted in indoor dining or food preparation areas.

Conditions the law sets:

- The restaurant chooses to allow companion dogs in its outdoor dining area, or a designated part of it, and may set its own limits.
- Dogs enter through a separate outdoor entrance and do not walk through the restaurant.
- Dogs stay off chairs, benches, seats, and other fixtures.
- The outdoor area is not used to prepare food or drink, or to store utensils. A server may refill a beverage glass from a pitcher or other container.
- Food or water for a dog is served only in a single use disposable container.
- Staff on duty do not have direct contact with the dog. A staff member who does must wash their hands.
- The outdoor area is kept clean. Surfaces soiled by a dog are cleaned and sanitized.
- The dog is on a leash or in a carrier and under the owner's control.
- A sign says companion dogs are allowed outdoors and that those limits do not apply to guide, hearing, or service animals.
- The restaurant follows local sidewalk, nuisance, and sanitation rules, and any other control measures the enforcement agency approves.

A June 2025 New York City proposal would update local outdoor dining definitions and keep a 36 inch aisle. It does not change the statewide indoor rule.

Connecticut: the Department of Public Health regulations page, checked December 22, 2026, still says the state adopted the FDA Food Code on February 17, 2023. Pet dogs may be allowed outdoors only if the restaurant asks and the local health director approves, under Food Code section 6-501.115(D). A 2025 law requires the department to adopt Food Code revisions issued by December 31, 2024. No source found that reversed the outdoor approval path.

Sources:

- https://www.nysenate.gov/legislation/laws/PBH/1352-E
- https://law.justia.com/codes/new-york/pbh/article-13/title-8/1352-e/
- https://health.ny.gov/environmental/indoors/food_safety/food_faqs.htm
- https://www.cga.ct.gov/2023/rpt/pdf/2023-R-0158.pdf
- https://portal.ct.gov/dph/food-protection-program/regulations

## Tests

| Test | Result |
| --- | --- |
| `npx tsc --noEmit` | Pass, no errors |
| `npm run lint` | Pass. ESLint clean. verify-local-content ok |
| `npm run build` | Pass. 466 static pages, including 40 restaurant detail pages |
| HTTP 200 | Pass for hub, both county pages, and new detail pages |
| Dash scan of restaurant data, guidance, and rendered hub and county pages | Pass, no em dash or en dash |
| Repeated sentence scan of summaries and hub copy | Pass, none |
| Browser 1280 | Pass. Confirmed listings above reported. Reported badge once per card. Town search for White Plains. Red Horse Yappy Hour copy. Schoolhouse winter patio note. Rules section names pitcher refill and the indoor rule |
| Browser 390 | Pass. Same flows on the narrow layout |

## Browser artifacts

- `/opt/cursor/artifacts/restaurants-hub-1280.png`
- `/opt/cursor/artifacts/restaurants-hub-390.png`
- `/opt/cursor/artifacts/restaurants-confirmed-1280.png`
- `/opt/cursor/artifacts/restaurants-reported-390.png`
- `/opt/cursor/artifacts/red-horse-390.png`
- `/opt/cursor/artifacts/schoolhouse-1280.png`
- `/opt/cursor/artifacts/restaurants-search-1280.png`

## Unresolved

- Port Chester, Mount Kisco, Bedford, Armonk, Croton, and Hastings still have no listing that meets the proof rules.
- Visit Westchester names Sweet Grass Grill, Lefteris Gyro, and Coffee Labs as dog friendly, but the fetched itinerary has no clear article date, and the official pages checked did not state a dog policy. Not added.
- Tequila Escape Ridgefield was not added. Only the Stamford OpenTable Additional line was reopened.
- OpenTable Dog Friendly does not always name the outdoor zone. Those summaries stay with the amenity and do not invent a seating area.
- Baldanza Cafe hours were omitted because the official site currently serves the Schoolhouse page, and the OpenTable hours were not reopened live in this pass.
- Zucca hours were omitted because the official contact page timed out.
- Nod Hill Biergarten is closed for winter, with a planned reopen in April 2027.
- Gabriele's of Westport, The Granola Bar Darien, and La Taqueria Darien use Census pins because Nominatim resolved those streets to a district or returned no match.
- Do not merge or deploy without owner approval.
