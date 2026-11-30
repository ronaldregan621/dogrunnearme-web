# Milestone 4: SEO, sitemap and content guide

Branch: `westchester-build`. Not pushed. Builds on the M2.5 redesign. Pieces of the unreviewed `m4-wip` branch were ported by hand (read with `git show`, never merged or checked out). Anything in `m4-wip` that clashed with the redesign was dropped or rewritten.

## What was built

### SEO layer (`src/lib/seo.ts`, ported and extended from m4-wip)
- `pageMeta()` gives every page an absolute title, a meta description, a canonical on `https://www.dogrunnearme.com`, Open Graph tags (title, description, url, site name, type, locale, image) and Twitter tags (`summary_large_image`, title, description, image).
- **Length fitter.** Titles must be 50 to 60 characters and descriptions 150 to 160. Each page offers candidate sentences that are true for it, and the fitter picks the first combination that fits.
  - New since m4-wip: optional sentences can come in groups of alternative wordings, and at most one is used per group. Without this, the m4-wip fitter produced filler like "Distances are straight line. Straight line distances."
- JSON-LD builders for BreadcrumbList, ItemList and FAQPage, plus a safe serializer.
- **Share image fix.** Next drops the file based OG image on any page that defines its own `openGraph`. Before this fix, 110 of 111 pages had no `og:image`. `pageMeta` now sets the image explicitly (`OG_IMAGE`).

### Westchester text and schema (`src/lib/westchesterSeo.ts`)
- **Run titles.** Run name plus town, for example "Bark Dog Park, White Plains NY: Hours, Permits and Rules".
  - Closed run: "Bronxville Dog Park (Closed): Nearest Open Dog Runs".
  - Larchmont: "Larchmont Dog Beach: Leash Rules and Nearby Dog Runs". The "(unverified)" marker is dropped from titles and meta text only.
- **Run descriptions.** Built only from data: confirmed amenities, hours (only when stated plainly), fee status, operator, address and the verified date.
  - "No permit fee listed" and "Permit fees listed" use the same free rule as the map filter. Croton's $0.00 permit is therefore not called a fee.
- **Town titles.** Towns with an open run use "Dog Runs in <Town>, NY: ...". Towns without one use "Nearest Dog Runs to <Town>, NY: ...". The second pattern matches their H1, and calling them "Dog runs in Scarsdale" would claim runs that do not exist.
- **Run JSON-LD.** No schema.org `DogPark` type is used anywhere.
  - Fenced dog parks and off leash areas are `Park` with `additionalType` https://en.wikipedia.org/wiki/Dog_park.
  - Playland is `Beach`.
  - Larchmont is plain `Place`, with no dog park type and no free flag.
  - Every run has `geo` and a `PostalAddress`, plus `isAccessibleForFree` only when the free rule gives yes or no.
  - `sameAs` is the official source.
  - `openingHours` is never emitted. No run has official clock hours that map cleanly to that syntax, and guessing is not allowed.
  - `AggregateRating` appears on 9 runs: only open runs with a showable Google rating, and the same numbers are visible on the page.
- **Town FAQs** (98 questions across 34 towns), answered only from verified data.
  - Towns with runs can get these questions: permit, cost, small dog area and hours. A question is asked only if the data answers it for at least one run.
  - Hours and access text that is hedged or comes from secondary sites is left out. For example, Harrison's hours and access come only from secondary listings, so Harrison has no hours or permit question.
  - When the data flags a fee as needing confirmation (Canine Commons, Ryder Park), the answer says to confirm it with the operator.
  - Towns without runs get: "Is there a dog run in X", "What is the nearest dog run to X" and "Can people from X use <nearest run>".
  - Answers are 40 to 80 words and name the place. Padding sentences are true facts (operator, address, last checked date and source, a check the source reminder). Their order rotates per question so the answers on one page do not repeat each other.
  - Questions per town: 22 towns have 3, 6 have 4, 2 have 2 and 4 have 1.
- **Best guide ranking.** Only runs with status `open` and a showable Google rating, most reviewed first. Ties go to the higher rating, then the name.

### Pages
- **`/westchester/best-dog-runs`** (new), in the redesigned look:
  - Cream hero band with the redesigned breadcrumbs and H1 "Best Dog Parks and Dog Runs in Westchester, NY".
  - The method in one sentence in an IconTile callout, plus a "Ratings as listed on" pill.
  - The hero-2 scene with its "Illustrative photo" caption.
  - Nine ranked photo cards: rank disc, real rating, permit cost, hours and operator in IconTile rows, and a feature tile row whose states are given in words.
  - The empty "Your business here" sponsor card, with "Sponsors never change this order".
  - An unranked, alphabetical link list of the open runs without a usable rating, and a "What is not on this list" note.
  - FAQ (best parks, free parks, small dog areas) with FAQPage schema, and ItemList JSON-LD of the ranking.
- **Homepage.** Title is "Dog Runs Near Me in Westchester County, NY | DogRunNearMe". The H1 is unchanged. The "Top rated" section link now goes to the full ranking.
- **`/westchester`.** Fitted title and description, and ItemList JSON-LD of the 26 listed runs (Larchmont excluded). Adds a link to the guide.
- **Town pages.** Fitted title and description, ItemList JSON-LD (open runs in the town, or the nearest open runs), and a visible FAQ section using the Accordion with every answer open in the served HTML. They link to the guide.
- **Run pages.** Fitted title and description, and Park, Beach or Place JSON-LD. The sidebar links to the guide. The amenities H2 now reads "Amenities at <run>", so each run page has an H2 with its name.
- **Breadcrumbs.** The redesigned component is unchanged visually. It now also emits BreadcrumbList JSON-LD built from the same items, so the two cannot drift apart.
- **NYC pages:** all routes are kept, and m4-wip text was ported after checking its facts against `src/data`.
  - Every page now has metadata, a canonical, OG and Twitter tags, and breadcrumbs. Park pages get Park JSON-LD; the hub pages get ItemList.
  - NYC titles and descriptions no longer promise hours or photos. Park pages show neither hours nor (for most parks) photos.
  - "Bronx" reads as "the Bronx" in running text.
  - `/trails/[slug]` and `/swimming/[slug]` are now statically generated (`generateStaticParams`, `dynamicParams = false`), so they are built and in the sitemap.
  - `/parks` used to serve only a loading spinner without JavaScript, because `useSearchParams` bails out to the client. Its Suspense fallback is now the H1 and a link list of all 10 parks, and its ItemList JSON-LD moved to the server layout.
  - The `/questions` layout had a second `<main>` inside the root one. It is now a `div`.
  - `/trails` and `/swimming` H1s gained the keyword ("Paws on the Path: Dog Friendly Trails Near NYC", "Doggie Paddles: Where Dogs Can Swim Near NYC").
  - The four dash lines on `/dog-rules` were fixed ("6:00 am to 9:00 am", and so on).
- **Navigation.** The header item "Best Dog Runs" now goes to `/westchester/best-dog-runs`, with an active state. The footer Explore column links to the guide.
- **Root layout.**
  - `metadataBase`.
  - Default title and description in the new voice.
  - The old hard coded NYC era OG tags are removed (they pointed at a missing `/og-image.png`).
  - The WebSite `SearchAction` is removed: it pointed at a `/parks?query=` URL that does not search.
- **`sitemap.xml`.** 111 URLs, exactly the 111 prerendered pages. Westchester entries carry `lastModified` from the verified dates.
- **`robots.txt`.** Allows everything and points to `https://www.dogrunnearme.com/sitemap.xml`.
- **`/llms.txt`** (route handler, `force-static`):
  - a plain words summary;
  - how the data works (verified sources, "not listed" means unknown, straight line distances, the rating rule, why Larchmont is not listed, sponsors never reorder);
  - the main pages;
  - the five most reviewed runs;
  - every listed run with its status;
  - every town.
  Every number comes from the data.
- **`/opengraph-image`.** A branded 1200x630 card in the DESIGN.md palette (cream, pine-900 headline, sun-500 disc with a paw, pine bars). It uses shapes and type only, with no park photo. I viewed the render and moved the large paw so it no longer overlaps the subtitle.

### Scripts
- `scripts/verify-m4.mjs` (new; `--list` prints every title and description).
- `scripts/verify-m1.mjs`: the town page counter counted every HTML file under `/westchester`, so the new guide read as a 35th town. It now excludes the one named static route (`best-dog-runs`). It also gained a check that no town slug collides with it, so the check is stricter, not weaker.

## Files changed
New:
- `src/lib/seo.ts`
- `src/lib/westchesterSeo.ts`
- `src/lib/nycSeo.ts`
- `src/components/seo/JsonLd.tsx`
- `src/components/seo/FaqSection.tsx`
- `src/app/westchester/best-dog-runs/page.tsx`
- `src/app/llms.txt/route.ts`
- `src/app/opengraph-image.tsx`
- `scripts/verify-m4.mjs`
- `reports/milestone-4.md`

Modified:
- `src/app/layout.tsx`
- `src/app/page.tsx`
- `src/app/sitemap.ts`
- `src/app/robots.ts`
- `src/app/westchester/page.tsx`
- `src/app/westchester/[town]/page.tsx`
- `src/app/dog-runs/[town]/[slug]/page.tsx`
- `src/app/advertise/page.tsx`
- `src/app/nyc/[borough]/page.tsx`
- `src/app/park/[slug]/page.tsx`
- `src/app/park/prospect-park-dog-run/dog-beach/page.tsx`
- `src/app/parks/layout.tsx`
- `src/app/parks/page.tsx`
- `src/app/trails/page.tsx`
- `src/app/trails/[slug]/page.tsx`
- `src/app/swimming/page.tsx`
- `src/app/swimming/[slug]/page.tsx`
- `src/app/questions/layout.tsx`
- `src/app/questions/page.tsx`
- `src/app/questions/[slug]/page.tsx`
- `src/app/faq/page.tsx`
- `src/app/dog-rules/page.tsx`
- `src/components/westchester/Breadcrumbs.tsx`
- `src/components/SiteHeader.tsx`
- `src/components/Footer.tsx`
- `scripts/verify-m1.mjs`

Not committed: `src/data/park-photos.json`. It is a one byte whitespace change written by the prebuild photo script, and it was already modified before this session.

## Done tests (after a final clean `npm run build`)
| Test | Result |
| --- | --- |
| `npx tsc --noEmit` | PASS, no output |
| `npm run build` | PASS, 119 of 119 static entries (111 HTML pages plus robots, sitemap, llms.txt, OG image and favicon) |
| `node scripts/verify-m4.mjs` | PASS, 5933 passed, 0 failed (111 pages, 111 sitemap URLs) |
| `node scripts/verify-m1.mjs` | PASS, ALL CHECKS PASSED |
| `node scripts/verify-m2.mjs` | PASS, 1103 passed, 0 failed |
| `node scripts/verify-m3.mjs` | PASS, 739 passed, 0 failed |
| `node scripts/verify-m3.mjs --sponsor-test` | PASS, 149 passed, 0 failed. `data/sponsors.json` and `data/affiliate.json` were restored, and `git status data/` is clean. |
| `node scripts/verify-m25.mjs` | PASS, 129 passed, 0 failed (111 built pages swept) |
| ESLint on every touched file | 0 errors. 1 warning that was already there (unused eslint-disable in `faq/page.tsx`). The 4 `no-explicit-any` errors M2.5 reported in `questions/[slug]/page.tsx` are gone, because that metadata code was rewritten. |
| Spec dash grep | One hit: `TopParksCarousel.tsx:14`, a code comment (`// 0–5`), not customer facing. The `dog-rules` lines are fixed. |
| Homepage first load JS | 2.93 kB page, 191 kB first load. That is identical to the baseline I measured before any change. |

**What verify-m4 checks, on every one of the 111 built pages:**
- Exactly one `<title>`, 50 to 60 characters, unique across the site.
- Exactly one meta description, 150 to 160 characters, unique, and not repeating itself.
- Exactly one H1, and heading levels in order inside `<main>`.
- One canonical, equal to the route on www.
- `og:title`, `og:description`, `og:url`, `og:type`, `og:image` (the branded card on www), `twitter:card`, `twitter:title`, `twitter:description` and `twitter:image`.
- At least one JSON-LD block. Every block parses and has `@context` and `@type`. No `DogPark` type, no em or en dashes, and www URLs only.
- No dashes, emoji or exclamation points in head text.
- On inner pages, BreadcrumbList JSON-LD plus visible breadcrumbs with matching names, starting at Home and ending at the page URL.
- FAQPage questions and answers present in the visible text.

**Site wide:**
- Sitemap: URL count equals the built page count (111 = 111), the two sets match in both directions, there are no duplicates, and every run, town and hub is present.
- robots.txt allows crawling and points to the sitemap.
- `/llms.txt` exists, has no `/llm.txt` twin, contains no dashes or emoji, links only to real pages, and does not list Larchmont.
- The OG image is a PNG, uses no photo, and uses the DESIGN.md colors.

**Westchester data checks:**
- Run descriptions claim a fee or "free" only when the data agrees, with no broken hours phrases.
- Run JSON-LD matches the data: type, url, geo, address, no `openingHours`. `AggregateRating` appears only with a real rating, which also has to be visible on the page. Larchmont is a `Place`; Bronxville says closed.
- Town titles follow the right pattern. Each town ItemList holds exactly the town's open runs, and never closed or unconfirmed ones.
- Every town page has a FAQ, with answers that are 40 to 80 words, name the place, avoid hedged or secondary sourced facts, never repeat a sentence and use no hyphenated run names.
- The best guide ranking is recomputed straight from the JSON and must match exactly; nothing that is not open ranks. The guide also has to show:
  - the method sentence;
  - the empty sponsor card;
  - one photo card per ranked run;
  - the illustrative caption;
  - icon tiles;
  - every real rating;
  - no links to Larchmont or Bronxville.
- The guide is linked from the hub, all 34 town pages, all 27 run pages and the homepage.
- NYC routes still build, park pages have Park JSON-LD, `/parks` serves its H1 and links without JavaScript, and no Westchester scene appears on an NYC page.

**Page counts:** 111 HTML pages.
- 27 run pages (all published: Larchmont with its leash notice, Bronxville closed).
- 34 town pages.
- `/westchester` and `/westchester/best-dog-runs`.
- The homepage and `/advertise`.
- NYC and guides, 45 pages: `/parks`, 10 park pages, the dog beach page, 5 borough pages, `/trails` plus 3 trail pages, `/swimming` plus 3 spot pages, `/questions` plus 18 questions, `/faq` and `/dog-rules`.

## seo-audit checklist (Technical, On Page, Internal Linking)
I read the checklist through the installed `seo-audit` skill. The skill file under `Agent 51/Skills` was not readable in this session (permission denied).

### Technical
| Item | Result | Notes |
| --- | --- | --- |
| robots.txt present and correct | PASS | Allows `/`, Sitemap line on www. |
| XML sitemap exists and is valid | PASS | 111 URLs = 111 built pages. |
| Sitemap submitted to Google Search Console | NOT DONE (out of scope) | No deploys or console access in this milestone. The owner or architect submits after launch. |
| No important pages blocked | PASS | Nothing is disallowed. |
| Canonical on every page | PASS | 111 of 111, all on www. |
| Apex domain, not a subdomain | PASS with note | The canonical host is `www`, as the architect decided, because the live domain redirects there. No other subdomains. |
| Clean descriptive slugs, no query strings on key pages | PASS | `/parks?near=` exists only as an optional client feature, and the canonical has no query. |
| Consistent trailing slashes | PASS | None anywhere except the root. |
| Unique title on every page | PASS | 111 unique, all 50 to 60 characters. |
| Meta description on every page, with keywords | PASS | 111 unique, all 150 to 160 characters. |
| H1, H2, H3 hierarchy | PASS | The audit found `/trails` jumping from H1 to H3, which is now fixed. verify-m4 enforces the order on all pages. |
| No missing or duplicate H1s | PASS | Exactly one on every page. |
| LocalBusiness (or more specific) schema | PASS with note | This is a directory, not a business, so the true types are used: Organization and WebSite site wide, Park, Beach or Place per run, and ItemList on hubs. LocalBusiness would be false. |
| Service catalog in structured data | N/A | There are no services sold to visitors. Sponsor slots are not public offers yet. |
| FAQ schema on landing pages | PASS | 34 town pages, the best guide and the 18 NYC question pages, only where the FAQ is visible. |
| Breadcrumb schema on inner pages | PASS | 110 of 110 inner pages. |
| Breadcrumb navigation on inner pages | PASS | Redesigned component on every inner page, including NYC. |
| Footer links to key pages | PASS | The footer links the hubs, the top towns, the guide, NYC, trails, swimming, rules, Q and A, FAQ and Advertise. |
| `llm.txt` for AI discoverability | PASS | Shipped as `/llms.txt`, per the spec (not `llm.txt`). |

### On Page
| Item | Result | Notes |
| --- | --- | --- |
| Keyword in title, H1, description, first 100 words and an H2 | PASS on Westchester pages and the homepage | Checked the homepage, `/westchester`, the guide, 5 towns with runs, 3 nearest towns, 2 run pages and an NYC borough. Two gaps the audit found are fixed: the guide H2 is now "The best dog parks in Westchester, ranked", and run pages have "Amenities at <run>". The homepage H1 keeps the architect's wording. |
| Keyword placement on NYC pages | PARTIAL | `/parks` has no H2 with "dog parks" (it is a client page, out of scope for M4). Borough pages carry the keyword in an sr-only H2. |
| Content depth, about 500 words | PASS on all Westchester pages, FAIL on 46 NYC and guide pages | Every Westchester run, town and hub page and the guide have 500 words or more. Under 500: 10 NYC park pages (42 to 73 words), 5 boroughs (62 to 134), 3 trails, 3 swimming spots, 18 question pages (165 to 181), `/faq`, `/dog-rules`, `/parks`, `/trails`, `/swimming` and the dog beach page. I did not expand them: that is a large content change that needs owner approval, and there is no verified source data to write from. |
| Duplicate or near duplicate content | PASS with note | Titles and descriptions are unique. Town and run text comes from each page's own data (operator, access, fees, nearby runs). Run pages share section labels, which is normal for a directory. |
| Thin location pages | PASS with note | The 11 no-run towns are real "nearest runs" pages with distances, five run cards and a 3 question FAQ, all over 500 words. Their value depends on the nearby runs, which is honest. |
| Keyword stuffing | PASS | Each phrase appears once or twice. The length fitter adds factual sentences, not keywords. |

### Internal Linking
| Item | Result | Notes |
| --- | --- | --- |
| Map of internal links | DONE | Every built page was scanned for internal hrefs. |
| Orphan pages | PASS | None. Every page has at least one inbound link. |
| Equity to priority pages | PASS | The guide has 110 inbound links (header nav, footer, hub, every town and run page, homepage). Run pages link to their town, the hub, 3 nearby runs and the guide. Town pages link to their runs, 3 to 5 nearby runs, the hub and the guide. |
| Weakly linked pages | NOTE | Pages with only 1 or 2 inbound links: the 11 no-run towns (hub plus footer or the "Near" pills), Bronxville and Larchmont run pages (on purpose: they are kept out of lists), NYC park pages (2), trail and swimming detail pages (1 each) and some question pages. Suggested for M5: link each no-run town from its nearest runs' pages ("Closest run to Scarsdale"), and link trails and swimming spots from the NYC park pages they sit next to. |

Not in this milestone's scope: Performance (M5), Local SEO NAP (the directory has no NAP of its own) and Content Gap. The skill's instruction to update `CLAUDE.md` with audit results was not followed, because CLAUDE.md is the architect's spec. The results live here.

## Known gaps
1. **No visual browser pass.** I viewed the OG image render, but I could not take page screenshots. Please check `/westchester/best-dog-runs` at 1440 and 390 wide: the photo card layout (photo left at md and up), the rank disc, and the feature tile row next to the "View details" label.
2. **NYC content depth and accuracy** (from before this milestone, not changed beyond metadata):
   - NYC park pages and borough cards show a "Safety rating" that may conflict with CLAUDE.md hard rule 1 (no made up safety scores).
   - `TopParksCarousel` and `dogParks.ts` carry placeholder reviews and crowd levels.
   - Trail, swimming and dog beach pages use a Google Static Maps URL that needs an API key that is not set, so those images break.
   - The `/questions` layout still has its own old "Dog Park Directory" header bar.
   - NYC question answers in the data use hyphens as dashes ("First 3 days - dog feels"), and that text also feeds their FAQPage JSON-LD.
   I left these for M5 or an architect decision rather than change NYC content in an SEO milestone.
3. **Ratings held out of the ranking.** Three runs have a Google rating that the data flags for recheck (`rating_notes` says to confirm): Cedar Lane, Elmsford and Harrison. They are not ranked and are not marked up, the same rule the homepage "Top rated" section uses. Once the ratings are confirmed and the note cleared in the data, they join the ranking automatically.
4. **Long titles for long names.** Long run names fall back to shorter title patterns. For example, "Gedney Park (trail off leash), Millwood NY: Hours and Rules" uses the cleaned name, since the raw name has a hyphen.

## Questions for the architect
1. **AggregateRating from Google.** Google's review snippet guidelines say not to mark up ratings collected on other sites, so these 9 `AggregateRating` blocks will not earn stars. In theory they could be read as a guideline breach. Keep them as you decided, or drop the markup and keep the visible rating only?
2. **Unranked runs on the guide.** The guide lists the 16 open runs without a usable rating in an alphabetical "not ranked" section, for internal links and completeness. Is that fine, or should the guide show ranked runs only?
3. **NYC rule conflicts.** Should M5 remove the NYC "Safety rating" and the placeholder reviews (rule 1), and replace the keyed Google Static Maps images with the free OSM embed used on Westchester run pages?
4. **No-run town titles.** These use "Nearest Dog Runs to <Town>, NY", not "Dog Runs in <Town>, NY", so the title never claims runs that do not exist. Confirm.
5. **Sitemap submission.** Should the owner submit `https://www.dogrunnearme.com/sitemap.xml` in Search Console after the deploy?
