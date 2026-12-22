# Dog friendly restaurants report

Branch: `cursor/dog-friendly-restaurants-1e34`
Base: `cursor/dog-daycare-directory-383c` (PR #13)
Verified date (America/New_York): 2026-12-22
PR: https://github.com/ronaldregan621/dogrunnearme-web/pull/14
Preview: https://dogrunnearme-web-git-cursor-dog-friend-d2ab43-kamaal-s-projects.vercel.app/dog-friendly-restaurants
Head SHA: `30ed3438c7fbd68c7398d49e188e4fb8057151e4`

## Counts

| Scope | Count |
| --- | --- |
| Total listings | 39 |
| Westchester | 25 |
| Fairfield | 14 |
| Restaurant type | 31 |
| Cafe type | 5 |
| Brewery and bar type | 13 |
| Brunch type | 18 |
| Strong proof | 21 |
| Reported proof | 18 |
| Detail pages | 20 |
| Card only | 19 |
| Map pins | 39 |
| Left out | 35 |

Type counts overlap. A place can be restaurant and brunch, or brewery and restaurant.

## Proof rules used

- Strong: the venue own website, own social page, or own OpenTable restaurant profile states dogs are welcome.
- Reported: a dated local news or tourism article. Cards and summaries start with "Reported dog friendly. Call to confirm."
- Not enough alone: BringFido, Yelp, Google reviews, generic blogs.

## Patio rules

Hub and county pages include a short section on pet dogs versus service dogs, with links to:

- New York State Department of Health food safety FAQs and N.Y. Public Health Law 1352-e
- Connecticut OLR report 2023-R-0158 and CT DPH Food Protection regulations

## Pages

- `/dog-friendly-restaurants`
- `/dog-friendly-restaurants/westchester`
- `/dog-friendly-restaurants/fairfield-county`
- 20 detail pages under `/dog-friendly-restaurants/[slug]`

Filters: All, Restaurants, Cafes, Breweries and bars, Brunch. Town and ZIP search and near me reuse `DirectoryNearMe` and `DirectoryMap`. Cards reuse `GroomerListingCard`.

Wired into sitemap, footer, llms.txt, homepage CTAs, parks layout, Westchester town pages, Fairfield County guide, and daycare or groomer hub cross links.

## Listings

### Westchester strong

| Name | Town | Types | Detail |
| --- | --- | --- | --- |
| Horsefeathers | Tarrytown | restaurant, brunch | Yes |
| Toscana on Main | Eastchester | restaurant, brunch | Yes |
| Red Horse by David Burke | White Plains | restaurant, brunch | Yes |
| The Tasty Table | Ossining | restaurant, cafe, brunch | Yes |
| River Outpost Brewing Co. | Peekskill | brewery_bar, restaurant | Yes |
| Broken Bow Brewery | Tuckahoe | brewery_bar, restaurant | Yes |
| Marlowe Artisanal Ales | Mamaroneck | brewery_bar, restaurant | Yes |
| Sing Sing Kill Brewery | Ossining | brewery_bar | Yes |
| Red Hat on the River | Irvington | restaurant, brunch | Yes |
| 179 Bar and Grill | New Rochelle | restaurant, brunch | Card only |

### Westchester reported

Jackie B's, The Lazy Boy Saloon, Hudson Social, Stephen's Green, Wood & Fire Pleasantville, Wood & Fire Scarsdale, RiverMarket Bar and Kitchen, Yonkers Brewing Co., Wolf & Warrior Brewing Company, Walter's Hot Dogs Mamaroneck, Walter's Hot Dogs White Plains, The Dog Den, Mirabella Cocina Latina, Southern Table Kitchen & Bar, Bobo's Cafe Chappaqua.

### Fairfield strong

| Name | Town | Types | Detail |
| --- | --- | --- | --- |
| Basso Restaurant & Wine Bar | Westport | restaurant, brunch | Yes |
| Sails American Grill | Norwalk | restaurant, brunch | Yes |
| Sunset Grille | Norwalk | restaurant, brunch | Yes |
| Milestone Georgetown | Redding | restaurant, brunch | Yes |
| Frenchies Coffee Bar Stratford | Stratford | cafe | Yes |
| Frenchies Coffee Bar Bridgeport | Bridgeport | cafe | Yes |
| 314 Beer Garden | Norwalk | brewery_bar, restaurant | Yes |
| Elicit Brewing Company Danbury | Danbury | brewery_bar, restaurant | Yes |
| Nod Hill Brewery | Ridgefield | brewery_bar | Yes |
| Two Roads Brewing Company | Stratford | brewery_bar | Yes |
| Third Place by Half Full Brewery | Stamford | brewery_bar, cafe | Yes |

### Fairfield reported

Flipside Burgers & Bar, Burger Bar & Bistro, Reverie Brewing Company.

## Notable left outs

- Frenchies Fairfield Beach and Captain's Cove: closed for the season in December 2026.
- Billy & Pete's Social: past tense dogs welcome wording and no published hours.
- Bridge View Tavern: official beer garden policy discourages dogs; magazine used Horsefeathers address.
- Half Moon: official FAQ bans non service pets.
- Captain Lawrence: magazine says no dogs.
- Brewport: official FAQ is service dogs only.
- Little Barn, Old Post Tavern, Allora, Lock City: BringFido or secondary only.
- Frenchies Milford and Flipside Milford: New Haven County.
- Full left out list is in `data/dog-friendly-restaurants/left_out` inside businesses.json.

## Seasonal notes kept on listings

- Nod Hill Biergarten closed for winter, planned reopen April 2027.
- Horsefeathers sidewalk patio when weather is warm.
- 314 Beer Garden, Elicit, Milestone, Basso, Sunset, Third Place, and others carry published seasonal patio notes.

## Tests

| Test | Result |
| --- | --- |
| `npx tsc --noEmit` | Pass |
| `npm run lint` (includes verify:local-content) | Pass |
| `npm run build` | Pass |
| Every new page HTTP 200 | Pass (23 pages: hub, 2 counties, 20 details) |
| Card only detail URLs 404 | Pass |
| Dash scan on new src and restaurant data public fields | Pass (clean) |
| Leftover research phrase scan on public listing fields | Pass |
| Browser 1280: filters, map, near me denied, town and ZIP search | Pass |
| Browser 390: Westchester county page filters and cards | Pass |
| Patio rules section on Fairfield page | Pass |

## Browser artifacts

- `/opt/cursor/artifacts/restaurants-hub-desktop.png`
- `/opt/cursor/artifacts/restaurants-search-white-plains.png`
- `/opt/cursor/artifacts/westchester-mobile.png`
- `/opt/cursor/artifacts/fairfield-patio-rules.png`
- `/opt/cursor/artifacts/restaurant-detail-horsefeathers.png`
- `/opt/cursor/artifacts/restaurants-desktop-filter-search.webm`

## Known gaps

- Some strong OpenTable amenity listings do not name the exact dog seating area on the restaurant own site.
- Nod Hill welcomes dogs only when the Biergarten is open; taproom alone does not allow pet dogs.
- Towns with no verified listing remain empty by design (short honest list).
- No photos of specific restaurants; no star ratings.

## Unresolved

- Whether owner wants reported only listings kept after launch, or strong only.
- Formspree and sponsor inventory remain unchanged.
- Do not merge or deploy without owner approval.
