# Milestone 3 report: Monetization blocks and Advertise page

Branch: `westchester-build`. Not pushed, not deployed. Date: 2026-11-29.

## Part 1: Architect decision 4 (ZIPs with no town page go to the nearest town page)

1. **zips.json** has 22 new ZIPs, so there are now 71. Each new entry has `place_lat`, `place_lng` and a `routing` field.
   - 21 have `routing: "nearest_town"`. `towns` holds the town page whose center is closest in a straight line, and `miles` holds that distance.
   - Jefferson Valley (10535) has `routing: "in_town"` and goes to Yorktown. It is a hamlet in the Town of Yorktown, which has a page. This follows the M2 hamlet rule. Somers is 0.27 miles closer by center (see question 1).
   - New alias: Rye Brook goes to Port Chester (nearest_town, 1.3 miles). The two share ZIP 10573.
   - New `place_coord_source` field. It says the coordinates are Wikipedia/GNIS place centers entered from reference knowledge, and that they need a recheck before launch.
2. **Search** (`src/lib/search.ts`):
   - A nearest_town ZIP, a place name ("Chappaqua") or an unambiguous prefix ("chapp") returns a match with a `nearest` record (place, ZIP, town, miles).
   - Town names still win. "Rye" goes to Rye with no notice.
   - Town ZIPs and in_town ZIPs carry no notice.
3. **TownSearch** shows "Chappaqua does not have its own page yet. Opening Pleasantville, the closest town page, about 2.0 miles away." It then opens `/westchester/pleasantville?from=10514`.
4. **Town page notice** (`SearchedPlaceNotice.tsx`, a client component inside Suspense) reads `?from=`. The page shows: "You searched for Chappaqua (10514). Chappaqua does not have its own page yet, so here is Pleasantville, the closest town page, about 2.0 miles away in a straight line."
   - Only places listed in zips.json for that town can show. A made up `?from=` value shows nothing, so the URL cannot put arbitrary text on the page.
   - The static HTML is unchanged for search engines.

Where each place goes (from the verify script, with the runner up):

| ZIP | Place | Goes to | Miles | Runner up |
| --- | --- | --- | --- | --- |
| 10501 | Amawalk | Somers | 2.02 | Yorktown 3.53 |
| 10505 | Baldwin Place | Somers | 2.98 | Yorktown 6.16 |
| 10506 | Bedford | Bedford Hills | 3.41 | Mount Kisco 4.40 |
| 10511 | Buchanan | Cortlandt | 1.78 | Peekskill 1.91 |
| 10514 | Chappaqua | Pleasantville | 2.03 | Armonk 2.98 |
| 10518 | Cross River | Bedford Hills | 4.74 | Somers 6.90 |
| 10519 | Croton Falls | Somers | 4.25 | Bedford Hills 7.50 |
| 10526 | Goldens Bridge | Somers | 2.46 | Bedford Hills 3.71 |
| 10527 | Granite Springs | Somers | 3.26 | Yorktown 3.48 |
| 10532 | Hawthorne | Pleasantville | 1.94 | Briarcliff Manor 3.53 |
| 10535 | Jefferson Valley | Yorktown (in_town) | 4.44 | Somers 4.17 |
| 10536 | Katonah | Bedford Hills | 1.28 | Somers 3.68 |
| 10540 | Lincolndale | Somers | 1.28 | Bedford Hills 5.88 |
| 10548 | Montrose | Cortlandt | 1.30 | Peekskill 2.46 |
| 10560 | North Salem | Somers | 6.92 | Bedford Hills 8.14 |
| 10576 | Pound Ridge | Bedford Hills | 6.28 | Mount Kisco 7.99 |
| 10578 | Purdys | Somers | 3.68 | Bedford Hills 6.16 |
| 10590 | South Salem | Bedford Hills | 7.03 | Somers 9.47 |
| 10594 | Thornwood | Pleasantville | 0.78 | Armonk 3.18 |
| 10595 | Valhalla | Elmsford | 2.48 | White Plains 3.75 |
| 10596 | Verplanck | Cortlandt | 2.76 | Peekskill 3.01 |
| 10597 | Waccabuc | Bedford Hills | 5.72 | Somers 6.20 |
| (alias) | Rye Brook | Port Chester | 1.32 | Harrison 1.89 |

## Part 2: Milestone 3

1. **Sponsor block** (`src/components/westchester/SponsorBlock.tsx`)
   - It reads `data/sponsors.json`, filtered by town slug and an optional category. It shows at most 2 per town. Entries without a name, town and category are skipped.
   - It is labeled "Featured local sponsor".
   - Filled: each card shows the business type and town, the name (linked with `rel="sponsored noopener"` only for https URLs), and an optional one line blurb. A note says "Sponsors pay to appear here. We do not rank dog runs by sponsorship." with a link to Advertise.
   - Empty: a dashed sunny card that reads "Your business here". It names the town ("Groomers, vets, trainers and daycares in White Plains can feature their business in this spot...") and has an "Advertise with us" button to `/advertise`.
   - It appears on all 27 run pages and all 34 town pages.
   - `data/sponsors.json` is still `[]`.
2. **Gear block** (`GearBlock.tsx`)
   - It shows the 4 items from `data/affiliate.json`.
   - The disclosure "We may earn a commission when you buy through these links." sits right under the heading, before any link.
   - Only https URLs become links, with `rel="sponsored nofollow noopener"`, a screen reader "opens Amazon in a new tab" and an "At Amazon" line. The current `AFFILIATE_LINK_HERE` placeholders render as plain text.
   - It is on all 27 run pages.
3. **Report a change** is on every run page as its own section below Sources.
   - Copy: "Did the hours, permit cost or rules at Bark Dog Park change, or is something here wrong? Tell us what you saw. We check every report against the official source before we update the page."
   - The button "Report a change to this listing" is a mailto to `site.json` `contact_email`. The subject is "Report a change: <run name>", and the body has the page URL and two prompts.
4. **/advertise** (`src/app/advertise/page.tsx` and `src/components/AdvertiseForm.tsx`)
   - Breadcrumbs and one H1: "Advertise to dog owners at Westchester dog runs".
   - The intro takes its counts from the data: 25 open runs, 21 towns, 34 town pages, 10 NYC parks.
   - "Who visits" has three audience cards. It states plainly that we do not publish visitor numbers yet.
   - "What a featured local sponsor spot is": one card on one town page and its run pages, clearly labeled, and sponsorship never changes listings or order.
   - "How it works" in 3 steps, then the inquiry form.
   - **Form**: name, business, email, phone (optional), business type, town (all 34 plus New York City), website, message, a hidden `_gotcha` spam trap and `_subject`. Every field has a label. It submits with fetch to Formspree (`Accept: application/json`) and shows sent or error messages in an aria live region.
   - `src/lib/site.ts` only treats the endpoint as set up when it matches `https://formspree.io/f/<id>`. With the current `FORMSPREE_ENDPOINT_HERE`, the form has no action. Submitting shows: "Our inquiry form is not switched on yet, so nothing was sent. Please email us at hello@dogrunnearme.com with your business name and town, and we will reply."
   - An email option is shown beside the form.
   - No prices. Title "Advertise to Westchester Dog Owners | DogRunNearMe" (50 characters), description 153 characters, canonical set.
5. **Links**: a footer "Advertise with us" link (on every page), and `/advertise` in the sitemap, so it is not an orphan page.
6. `data/site.json` has a new `contact_email` (hello@dogrunnearme.com, taken from the existing footer Contact link) with a note to confirm the inbox.

## Files changed

New:
- `src/app/advertise/page.tsx`
- `src/components/AdvertiseForm.tsx`
- `src/components/westchester/SearchedPlaceNotice.tsx`
- `src/lib/site.ts`
- `scripts/verify-m3.mjs`
- `reports/milestone-3.md`

Modified:
- `data/westchester/zips.json`, `data/site.json`
- `src/lib/search.ts`, `src/lib/searchData.ts`
- `src/components/westchester/{SponsorBlock,GearBlock,TownSearch}.tsx`, `src/components/Footer.tsx`
- `src/app/dog-runs/[town]/[slug]/page.tsx`, `src/app/westchester/[town]/page.tsx`, `src/app/sitemap.ts`

Not committed: `src/data/park-photos.json` (prebuild whitespace rewrite, same as M1 and M2).

## Done tests

| Test | Result | Output summary |
| --- | --- | --- |
| `npm run build` | PASS | "Generating static pages (110/110)". It adds `/advertise` (static) to the 109 from M2. |
| `npx tsc --noEmit` | PASS | No output, exit 0. The whole project is clean. |
| With sponsors.json empty, no sponsor names render anywhere | PASS | sponsors.json is `[]`. Across all .html and .rsc files under `.next/server/app`, there is no `data-sponsor-name` and no filled sponsor block. All 61 run and town pages show the empty "Your business here" card linking `/advertise`. |
| A test sponsor in a temporary copy renders only on its town (then revert) | PASS (149 checks) | `node scripts/verify-m3.mjs --sponsor-test` wrote one test sponsor (town rye) and one test https affiliate link, then rebuilt. The sponsor was found in exactly `westchester/rye`, `dog-runs/rye/playland-dog-beach` and `dog-runs/rye/rye-town-park-off-leash-area-north-end-hill`, which are the expected pages. It was on no other page and in no client JS bundle, labeled "Featured local sponsor", with `rel="sponsored noopener"`. Both files were then restored byte for byte, the site was rebuilt, and the test name was gone from every page. `git diff` on both files is empty. |
| Disclosure on every page with gear links | PASS | All 27 pages with the gear block show the disclosure. During the sponsor test, the live test link rendered on all 27 run pages with `rel="sponsored nofollow noopener"`, and the disclosure came before the first link on each. With placeholders, no `AFFILIATE_LINK_HERE` is ever a link. |
| No prices unless provided | PASS | No `$` plus digit, "per month", "/mo" or "per year" in the rendered `/advertise` text, SponsorBlock, GearBlock or affiliate.json. `/advertise` has no exclamation points. |
| Advertise form is Formspree ready | PASS | `data-formspree-configured="no"` with the placeholder, and no action pointing at the placeholder. The not configured message is in the component. All 9 fields have labels. |
| Report a change on every run page | PASS | All 27 run pages have the section, and each mailto subject names its run. |
| Decision 4 routing | PASS | Each of the 23 routed places checks out: it goes to the nearest town by haversine (or its containing town for in_town), its miles match, the ZIP and ZIP+4 resolve, the place name resolves, the href has `?from=`, and the target page carries the notice data. "Rye" and 10601 carry no notice, and 10001 is still unknown. |
| No dashes or emoji | PASS for new and touched work | The spec grep (plus zips.json) finds only the same pre existing NYC lines as M2: `dog-rules/page.tsx:11,17,18,45`, `HeroGameSection.tsx:240,333` and `TopParksCarousel.tsx:14`. The script also scans 17 new or touched source and data files and the rendered text of all 27 run pages, 34 town pages and `/advertise`: 0 dashes and 0 emoji. |
| M1 and M2 regression | PASS | `verify-m1.mjs`: "ALL CHECKS PASSED". `verify-m2.mjs`: 1101 passed, 0 failed (up from 968 because of the new ZIPs). |
| ESLint on new and touched files | PASS | `npx eslint` on 13 files returns nothing. |

`node scripts/verify-m3.mjs` final output: **739 passed, 0 failed**. The `--sponsor-test` run: **149 passed, 0 failed**.

## Page counts

There are 110 static pages: 109 from M2 plus `/advertise`. That includes 27 run pages, 34 town pages and the unchanged NYC routes.

## Known gaps

1. **The place coordinates for decision 4 are from reference knowledge, not a live fetch.** That applies to the hamlet and village centers. This is the same limit as the M2 ZIP list. Three routes are close calls where a small coordinate error could flip the answer:
   - Buchanan: Cortlandt 1.78 vs Peekskill 1.91 miles.
   - Granite Springs: Somers 3.26 vs Yorktown 3.48.
   - Verplanck: Cortlandt 2.76 vs Peekskill 3.01.

   In all three, the runner up page is also a reasonable answer.
2. **The contact email is unconfirmed.** Report a change and the Advertise fallback both use hello@dogrunnearme.com, which comes from the existing footer. If that inbox does not exist, both paths go nowhere.
3. **The Formspree endpoint is still the placeholder.** That is expected until the owner creates the form. To set it up, put the `https://formspree.io/f/<id>` URL in `data/site.json`. Nothing else changes.
4. **The Advertise page states no prices and no traffic numbers**, by design. The "Who visits" section describes intent, not measured audience.
5. **No live browser test** of the form submit, the `?from=` notice or the redirect after search. The checks are at the logic level and the built HTML level, as in M2. Someone should click through once: search "Chappaqua", confirm the notice, and submit the form with the placeholder.
6. The root layout still adds the NYC era og:title and keywords (M4).

## Questions for the architect

1. Jefferson Valley: I sent it to Yorktown, the town that contains it, rather than Somers, which is 0.27 miles closer by center. Keep that, or apply nearest strictly?
2. Should the empty "Your business here" card show on every town and run page, as now, or only on a subset until the first sponsor signs?
3. Is hello@dogrunnearme.com the right inbox for Report a change and sponsor inquiries, or should Report a change get its own address or a Formspree form?
4. Is a limit of 2 sponsors per town right?

## Architect decisions

1. Jefferson Valley stays with Yorktown.
2. Show the empty sponsor card on every town and run page.
3. hello@dogrunnearme.com for both for now; owner to confirm inbox.
4. Two sponsors per town is right.
