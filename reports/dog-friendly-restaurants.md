# Dog friendly restaurants report

Branch: `cursor/dog-friendly-restaurants-1e34`
Base: `cursor/dog-daycare-directory-383c` (PR #13)
Verified date (America/New_York): 2026-12-22
PR: https://github.com/ronaldregan621/dogrunnearme-web/pull/14
Preview: https://dogrunnearme-web-git-cursor-dog-friend-d2ab43-kamaal-s-projects.vercel.app/dog-friendly-restaurants
Head SHA: `f0fd5b29598d14e5eda902c07a68111453a94a34`

## Counts (after second pass)

| Scope | Count |
| --- | --- |
| Total listings | 48 |
| Westchester | 29 |
| Fairfield | 19 |
| Restaurant type | 39 |
| Cafe type | 9 |
| Brewery and bar type | 14 |
| Brunch type | 24 |
| Strong proof | 27 |
| Reported proof | 21 |
| Detail pages | 26 |
| Card only | 22 |
| Map pins | 48 |
| Left out | 55 |

Type counts overlap. Confirmed (strong) listings sort above reported ones by default.

## Second pass changes

1. Rewrote every summary by hand into one or two natural sentences. Removed templated "Dogs welcome on the…" stacking and duplicate seasonal lines.
2. `services_stated` now lists features (patio, dog menu, water bowls, brunch), not a copy of the summary.
3. Red Horse states daily patio Yappy Hour 3pm to 6pm with water bowls, matching the Yappy Hour page.
4. "Reported dog friendly. Call to confirm." appears once as the card or detail badge. It is not in the summary or `requirements_stated`.
5. Added 9 listings from the coverage pass (below).
6. Patio rules section now lists the main Public Health Law 1352-e diner conditions in plain words, notes the NYSDOH FAQ indoor rule (companion dogs outdoors only, FAQ revised August 2017), and confirms Connecticut still uses the Feb 17, 2023 FDA Food Code outdoor pet dog approval path as of December 2026.

## OpenTable amenity rechecks

Exact Additional amenity lines scraped Dec 22, 2026:

- **Red Hat on the River** (`https://www.opentable.com/r/red-hat-on-the-river-irvington`): includes `Dog Friendly` and `Patio/Outdoor Dining`. Kept as strong. Summary does not invent a seating zone beyond patio dining.
- **179 Bar and Grill** (`https://www.opentable.com/r/179-bar-and-grill-new-rochelle`): includes `Dog Friendly` and `Patio/Outdoor Dining`. Kept as strong, card only.

## Additions (this pass)

| Name | Town | County | Proof | Detail |
| --- | --- | --- | --- | --- |
| Nadine's | Yorktown Heights | Westchester | reported (lohud May 9, 2025) | Card |
| Our Place Kitchen & Bar | Yorktown Heights | Westchester | reported (lohud May 9, 2025) | Card |
| Bobo's Cafe Somers | Somers | Westchester | reported (lohud May 9, 2025) | Card |
| Averna Italian Steakhouse | Rye | Westchester | strong (OpenTable Dog Friendly) | Yes |
| The Granola Bar Darien | Darien | Fairfield | strong (OpenTable Dog Friendly) | Yes |
| Romanacci Westport | Westport | Fairfield | strong (OpenTable Dog Friendly) | Yes |
| Baldanza Cafe | New Canaan | Fairfield | strong (OpenTable Dog Friendly) | Yes |
| Baldanza at the Schoolhouse | Wilton | Fairfield | strong (OpenTable Dog Friendly) | Yes |
| Cafe on the Green | Danbury | Fairfield | strong (OpenTable Dog Friendly) | Yes |

## Coverage notes

- lohud May 9, 2025: every Westchester entry checked. Rockland skipped. Baldwin Place Bobo's left out as a separate listing without a separate confirmation beyond the brand list.
- Westchester Magazine April 17, 2026: every entry already listed or previously left out (Bridge View).
- Named leads checked and left out when proof failed: Lusardi's, Augie's, Stanz Cafe, Terra, Doppio, Eastend, L'Escale, Tigin, Bedford Hall, Winfield Street Coffee, Terrain Cafe, Spotted Horse, Knot Norm's, bartaco Westport and Port Chester, Brick Walk Tavern, Gruel Britannia.

## Removals

None in this pass.

## Patio rules sources

- https://health.ny.gov/environmental/indoors/food_safety/food_faqs.htm
- https://www.nysenate.gov/legislation/laws/PBH/1352-E
- https://www.cga.ct.gov/2023/rpt/pdf/2023-R-0158.pdf
- https://portal.ct.gov/dph/food-protection-program/regulations

## Tests

| Test | Result |
| --- | --- |
| `npx tsc --noEmit` | Pass |
| `npm run lint` | Pass |
| `npm run build` | Pass |
| Every new page HTTP 200 | Pass (29 pages: hub, 2 counties, 26 details) |
| Dash scan on new public fields | Pass |
| Repeated sentence scan on public fields | Pass |
| Browser 1280: Red Horse Yappy Hour copy, reported badge once, filters, near me denied, White Plains search | Pass |
| Browser 390: Westchester cards and reported badge | Pass |
| Fairfield patio rules NY conditions and CT FDA wording | Pass |

## Browser artifacts (pass 2)

- `/opt/cursor/artifacts/r2-hub-desktop.png`
- `/opt/cursor/artifacts/r2-red-horse-card.png`
- `/opt/cursor/artifacts/r2-reported-card-JackieB.png`
- `/opt/cursor/artifacts/r2-fairfield-patio-rules-section.png`
- `/opt/cursor/artifacts/r2-westchester-mobile.png`

## Unresolved

- Many larger towns still have few or no listings when official dog policy text is missing.
- OpenTable Dog Friendly amenities do not always name the exact outdoor zone; summaries stay conservative.
- Nod Hill Biergarten remains closed for winter (planned reopen April 2027).
- Owner still decides whether reported listings stay after launch (kept for now, sorted below strong).
- Do not merge or deploy without owner approval.
