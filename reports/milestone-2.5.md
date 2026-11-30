# Milestone 2.5 report: Redesign to mockup

Branch: `westchester-build`. Not pushed, not deployed. Date: 2026-11-29.

There are no mockup images in `design/`, so `design/DESIGN.md` was followed literally. M4 was not started.

## What changed

### Tokens, fonts, global styles
- **`src/app/globals.css`** is rewritten around a Tailwind v4 `@theme`:
  - The full DESIGN.md palette (pine, sun, cream, paper, ink, line, danger).
  - Radii sm 8, md 12, lg 16, xl 24.
  - `shadow-1` to `shadow-4` and `shadow-sun`.
  - The `ease-out-expo` curve, and `font-display` / `font-sans`.
  - The type scale classes: `text-display-xl`, `text-h1`, `text-h2`, `text-h3`, `text-body-lg`, `eyebrow`, `prose-width`, `tabular`.
- **Removed:** the old dark mode block, the Arial body font, the old `--wc-*` colors and the mobile `body { padding: 0 16px }`. That padding broke every full width band. The `--wc-*` names now point at the new tokens. The NYC era classes (`.park-card`, `.hero`, and so on) are kept and retuned, so the NYC pages pick up the new look.
- **Added styles:**
  - Focus rings: 2px pine-600 with a 2px offset, and pine-900 on yellow.
  - Skeleton shimmer, floating hero blobs and the sponsor sheen.
  - Map pin drop and hover styles, mini card popups, and `details` accordion height animation.
  - A full `prefers-reduced-motion` block.
- **`src/app/layout.tsx`:**
  - Loads Fraunces (variable, opsz and SOFT axes) and Plus Jakarta Sans (400 to 700) with `next/font/google`, `display: swap`. No Geist, Inter or Arial remain.
  - Adds the new SiteHeader and Footer, a `MotionProvider` (LazyMotion plus `reducedMotion="user"`), a pine skip link, and a noscript rule that keeps reveal content visible when JS is off.
  - The NYC era metadata and og tags are untouched. They are left for M4, as in the M3 known gaps.

### Shared UI (`src/components/ui`)
- **Primitives:**
  - `Button` / `ButtonLink` / `buttonClass`, with variants primary, accent, ghost, outline and light, and sizes sm, md and lg.
  - `Badge`, `Rating` (stars with halves), `Container` and `Card`, `SectionHeader`, `Skeleton`.
  - `Accordion`, built on native `details` so the answers are always in the served HTML.
- **Motion and art:**
  - `Reveal`: fade up once in view, with an optional 60ms stagger for up to 8 children.
  - `CountUp`: the served HTML always holds the real number.
  - `MotionProvider`.
  - `PhotoPlaceholder`: an illustrated stand in that varies per seed.
- **Helper:** `src/lib/cn.ts` (clsx plus tailwind-merge, extended for the custom shadow tokens).

### Header and footer (every page, including NYC)
- **`SiteHeader.tsx`**
  - Sticky, h-16 on mobile and h-18 on desktop.
  - The Fraunces wordmark with a sun paw mark.
  - Nav: Westchester, Best Dog Runs, NYC, Advertise.
  - A green "Find a run near me" button.
  - After 8px of scroll it turns white and blurred with shadow-1.
  - On mobile, a hamburger opens a motion slide down sheet that closes on Escape.
  - It replaces `NavBar.tsx`, whose links (/size-options, /hours, /accessibility) all went to pages that do not exist. NavBar.tsx is now unused; I could not `git rm` it in this session, so it is still in the tree.
- **`Footer.tsx`**
  - A pine-900 footer with rounded top corners on desktop, over a cream band.
  - Four columns: a brand blurb, the top 8 Westchester towns by run count plus "All 34 towns", Explore (all NYC routes), and For businesses (Advertise, Contact, Our story, GitHub).
  - The bottom row has the copyright and "Westchester data last verified November 27, 2026".
- **`Logo.tsx`** is a shared wordmark.

### Westchester components
- **RunCard**
  - A 4/3 illustrated image that zooms 1.04 on hover.
  - Badges top left: the status (when not open) plus confirmed features, at most 2, then "+n".
  - A distance pill top right.
  - Body: the type, the name as the heading link (the whole card is clickable), the town with a MapPin, and a Rating only when `showableRating` allows it.
  - The first sentence of the hours, a water, shade and fenced icon row with screen reader text that never shows unknown as no, and "View details" with an arrow that slides.
  - The card lifts 4px with shadow-2 to shadow-3.
  - It is still a server component, so no run ids leak into the hub payload.
- **FilterChips** (new)
  - Toggle buttons with `aria-pressed` and `data-filter`, an icon, and a confirmed count badge.
  - The check icon slides in with an animated width, and the chip scales to .96 on press.
  - Scrolls sideways with snap and fade edges on mobile, and wraps on desktop.
- **WestchesterExplorer**
  - `split` mode:
    - The chips are sticky under the header.
    - Desktop: the list is on the left and the map is sticky on the right.
    - Mobile: the map is on top (55vh) with the list below, plus a floating List / Map pill that only shows while the explorer is on screen.
    - Hovering or focusing a card highlights its pin.
    - A sponsor card sits after the third card.
  - `preview` mode (homepage): the chips and a 480px map, with "Open full map".
  - It keeps `data-explorer-count`, the per filter tallies and the unknown is not no note.
- **RunMap**
  - CARTO Positron tiles, with attribution.
  - A pine teardrop pin with a white paw. Pins drop in with a bounce, staggered 30ms. The active pin scales 1.15 and turns sun-500; seasonal pins are amber.
  - Popups are mini cards.
  - A shimmer skeleton shows until the tiles load.
  - Leaflet is dynamically imported on the client only. The labeled region is in the server HTML.
- **TownSearch (HeroSearch)**
  - A big white panel with a Search icon, the placeholder "Town or ZIP, like Rye or 10580" and a green Search button.
  - The datalist is replaced with a custom ARIA combobox: arrow keys, Enter and Escape work, the match is highlighted, and ZIP prefixes are suggested.
  - The routing logic is unchanged.
- **NearMe**
  - The pill "Use my location", with a spinner while locating.
  - Results show as a mini card list with distances.
  - With `autoFromHash`, it starts when the page opens at `/westchester#near-me`, which is where the header button goes.
- **FeaturedSponsorCard (`SponsorBlock.tsx`)**
  - sun-100 background, a 1.5px sun-400 border, radius-xl, shadow-sun, and a hover sheen.
  - Empty: "Your business here", "Reach dog owners looking at dog runs in {town}." and a pine "Advertise with us" button.
  - Filled: an initial avatar, a category badge, the name, the blurb and a `rel="sponsored noopener"` button.
  - With no town (hub, homepage, Advertise preview) it always shows the empty card.
  - It is still server only, so sponsor data never ships in client JS.
- **GearBlock**
  - Cream tiles with icons.
  - "See price" buttons appear only for live https links.
  - The disclosure sits right under the heading, before any link, as M3 requires.
- **Also restyled:** StatusBadge (icons), Breadcrumbs (chevrons, with a light tone), SearchedPlaceNotice, and RunIllustration (a richer wide scene).

### Pages
- **`/`**
  1. Cream hero with drifting blobs and a dotted pattern. The eyebrow reads "Westchester County, NY". The h1 "Find the best dog run near you" fades up word by word (80ms each), in CSS so it starts at first paint.
  2. The search panel, Use my location, and quick town chips: White Plains, Rye, Scarsdale, New Rochelle, Yonkers, Mamaroneck.
  3. An illustrated collage with a real "Most reviewed run" card (name and Google rating from the data) and a "Verified" pill.
  4. A stats strip overlapping the hero, with count up: 26 runs listed, 34 town pages, 3 free, and the last verified date.
  5. The map preview with chips.
  6. Top rated RunCards (6, the same set and order as M2, `#top-rated`).
  7. Browse by town (34 pill tiles with counts).
  8. The sponsor band, then a dark NYC band (all NYC parks, the 5 boroughs, trails, swimming).
  9. "How we check every listing" (`#about`).
  10. The ball game, restyled as a card.
- **`/westchester`**
  - A cream hero band with breadcrumbs, the h1, the count paragraph, a Last verified pill, and a search plus Use my location card (`#near-me`).
  - The split list and map, with sticky chips and a sponsor card in the list.
  - Then "Closed right now", Dog parks by town (pills with counts), the Larchmont note, and an NYC link.
- **`/westchester/[town]`**
  - A cream hero band: breadcrumbs, the place notice, the eyebrow "Westchester County", the h1, the intro built from the data, and Last verified.
  - Towns with runs: the split list and map for that town, with the town's sponsor card after the first 3 cards. "Permits and access" is now a `details` accordion, open by default, with every answer in the HTML.
  - Then the closed or uncertain status cards, the nearest runs with distance pills, and a sponsor card for towns with no runs.
- **`/dog-runs/[town]/[slug]`**
  - A 16/9 illustrated hero (4/3 on mobile) with rounded bottom corners, a gradient and breadcrumbs.
  - A white title card (shadow-4) overlapping the hero. It holds the status, type and Verified badges, the h1, the address, the rating, "Get directions" (pine) and "Report a change" (ghost, which jumps to the report section).
  - The closed, uncertain and seasonal notices.
  - Two columns:
    - Main: Hours and location, Access and permits, Rules, an Amenities grid with icons, the Google rating summary (rating only, no review text), Good to know, Sources with ShieldCheck and Last verified, and Report a change.
    - Sticky sidebar: the mini map with directions, the FeaturedSponsorCard, and a "Close by" list.
  - Then the GearBlock and the "Nearby dog runs" card row.
- **`/advertise`**
  - A pine-800 hero with a dot pattern and the white Fraunces h1 "Put your business in front of Westchester dog owners".
  - Three stat tiles with count up: 25 open runs, 34 town pages, 10 NYC parks. They are labeled as counts of what we list, not visitor numbers.
  - Who visits (icon cards).
  - What a featured local sponsor spot is, with a live preview of the empty card (no fake sponsor) and Town page spot and Run page spot cards.
  - How it works, with numbered sun circles.
  - The form card (shadow-4) and an email side panel.
  - No prices, no testimonials and no exclamation points.
- **AdvertiseForm** now uses react-hook-form plus zod (both already installed):
  - Inline validation on touch, red error text tied to each field with `aria-describedby` and `aria-invalid`, and focus rings.
  - A loading spinner, and a success state with an animated check.
  - The Formspree not configured path and its message are unchanged.
  - The same 8 fields plus the spam trap.
- **HeroGameSection**
  - Only the markup it returns was restyled; the game logic is untouched.
  - Its copy had an em dash and emoji, which are now removed. The game over text is also clean.
  - **Bug fix:** the space bar handler called `preventDefault` on every Space press on the page. That made it impossible to type "White Plains" in the homepage search. It now ignores key presses from form fields, links and buttons.
- **NYC pages** are not deeply restyled, as DESIGN.md allows. They get the new header, footer, fonts and tokens, and the retuned NYC classes.

## Dependencies added
- `motion` 14.14.0 (imported from `motion/react`, with LazyMotion and the `domAnimation` features)
- `clsx` 2.1.1
- `tailwind-merge` 3.7.1

Nothing else was added. react-hook-form, zod and @hookform/resolvers were already in package.json.

## Verify results (all after the final `npm run build`)

| Test | Result |
| --- | --- |
| `npm run build` | PASS, "Generating static pages (110/110)", the same 110 pages as M3 |
| `npx tsc --noEmit` | PASS, no output |
| ESLint on every new and touched file | PASS, 0 errors and 0 warnings |
| `node scripts/verify-m1.mjs` | PASS, "ALL CHECKS PASSED" |
| `node scripts/verify-m2.mjs` | PASS, 1103 passed, 0 failed |
| `node scripts/verify-m3.mjs` | PASS, 739 passed, 0 failed |
| `node scripts/verify-m3.mjs --sponsor-test` | PASS, 149 passed, 0 failed. The test sponsor rendered on exactly `westchester/rye` and the 2 Rye run pages. sponsors.json and affiliate.json were restored byte for byte. |
| Spec dash grep | Only the same pre existing NYC lines: `dog-rules/page.tsx:11,17,18,45` and `TopParksCarousel.tsx:14`. The two `HeroGameSection.tsx` hits are fixed. |

**Changes to the verify scripts.** Only `verify-m2.mjs` changed, and only where the markup changed:
1. "Dog runs near me" became "Use my location" (DESIGN.md 8.2). The home and hub checks now require both `data-near-me-button` and "Use my location".
2. The homepage dash and emoji slice used to end at the old NYC stats text "Dog runs tracked", which no longer exists. It now ends at the `data-ball-game` marker, which covers more of the page than before.
3. Two new checks scan the whole homepage `<main>`, including the game, for dashes and emoji.

No check was removed or loosened.

**First load JS:** homepage 184 KB, /westchester 174 KB, town pages 169 KB, run pages 150 KB, /advertise 193 KB (react-hook-form plus zod). Leaflet loads separately on the client. The homepage is about 4 KB over the "about 180 KB where practical" target.

## Known gaps
1. **No real photos.** DESIGN.md asks for real photography, but there are no Westchester photos. CLAUDE.md rule 7 and the verify-m1 check "no park photo on any non park page" both forbid using the NYC photos anywhere else. The cards, the run heroes and the homepage collage use illustrated placeholders that say we have no photo yet. Licensed or owner taken photos per run would be the biggest visual upgrade.
2. **No visual browser pass.** Playwright and HTTP requests were not permitted in this session, so the layouts were checked through the build, type checks and the built HTML only. Someone should click through on desktop and mobile:
   - The sticky map and chips, and the List / Map pill.
   - Pin hover and the popups.
   - The search combobox.
   - Form validation.
   - Reduced motion.
3. **The "Best Dog Runs" nav link** goes to `/#top-rated` until the M4 guide page `/westchester/best-dog-runs` exists. It should be switched in M4.
4. **Town page FAQ.** DESIGN 8.11 mentions an FAQ accordion. The accordion is built and used for "Permits and access", but FAQ content and FAQPage schema are M4 work.
5. **A new token, `sun-800` (#8A5A14), for small text on yellow.** sun-700 on sun-100 is 3.3:1, below AA, so the eyebrows and badges on yellow use sun-800 (5.4:1). sun-700 is still used for borders and icons.
6. **The root layout still has the NYC era title, description and og tags.** They were left for M4, as in M3.
7. **The ball game still takes the space bar** (to jump) anywhere on the homepage outside form fields, links and buttons, so Space does not scroll the homepage. This is the original behavior; I only stopped it from blocking typing.

## Copy changes from the DESIGN.md wording, for truth
- **Hero subhead.** DESIGN.md: "Every dog run in Westchester with hours, rules, photos and what to expect". New: "Dog runs across Westchester with hours, rules, permit costs and what to expect before you go." We have no photos, and "every" overclaims.
- **Sponsor empty card.** DESIGN.md: "Reach dog owners in {town} every day". New: "Reach dog owners looking at dog runs in {town}." We have no traffic numbers to back "every day".
- **Gear heading.** DESIGN.md: "Dog gear we love". New: "Gear to bring to the dog run". The picks are generic and untested. It shows all 4 items from affiliate.json, not 3.

## Questions for the architect
1. **Photos:** should we budget for owner taken or licensed photos per run, or stay with illustrations through launch?
2. **H1:** the homepage H1 is now "Find the best dog run near you" (DESIGN.md) instead of "Find dog runs near me, with hours and permit rules". Keep it, or put the exact "dog runs near me" keyword back in M4?
3. **sun-800:** approve it as a token for small text on yellow?
4. **Homepage NYC sections:** the old NYC cards, trails and swimming grids, and the About section with the r/AskNYC voting claim are replaced by the NYC band and links. All of those routes still exist and are linked. OK, or do you want NYC cards back on the homepage?

## Fix pass: content visible without JS (2026-11-29)

### Problem
A headless Chrome screenshot of the homepage (1440 wide, no scrolling) showed the header and an empty hero. Two causes, both of which hid server HTML until JavaScript ran:
1. `Reveal` used motion's `initial={{ opacity: 0, y: 16 }}`, so every reveal block and staggered item shipped `style="opacity:0;transform:translateY(16px)"` in the static HTML. The noscript override only helped with JS fully off. A browser that runs JS but has not hydrated yet, or does not fire IntersectionObserver (like a headless screenshot), showed nothing. The Westchester explorer list items (`m.li`) shipped the same inline opacity 0.
2. The hero `.hero-in` and `.hero-in-block` CSS keyframes started at `opacity: 0` with fill mode `both`, so the H1, subhead, search, chips and hero collage were transparent at first paint and during each item's delay. Map pin `pin-drop` did the same.

The old build failed the new check on 67 of 121 assertions (every Westchester page, /advertise and the homepage).

### Fix (progressive enhancement)
- `src/components/ui/Reveal.tsx`: rewritten without motion. It renders plain elements with no inline opacity or transform. After hydration it arms a block (adds `reveal-armed`, which hides it) only when all of these are true: the block starts below the fold, IntersectionObserver exists, and the visitor has not asked for reduced motion. It adds `reveal-in` when the block scrolls into view. Content already on screen at load is never hidden. The stagger delay is a `--reveal-delay` CSS variable.
- `src/app/globals.css`: the hero and pin keyframes now animate transform only, never opacity, with fill mode `backwards`. Added the `reveal-armed` and `reveal-in` rules, plus a reduced motion override that forces armed blocks visible.
- `src/components/ui/CountUp.tsx`: the real number shows in the HTML and at first paint. The count up runs only for numbers that start below the fold, and it starts from 0 only when the number scrolls into view. Before, it dropped to 0 before first paint, even above the fold.
- `src/components/westchester/WestchesterExplorer.tsx`: list rows render with `initial={false}` on the first render, so the server HTML is visible. Only rows that appear after a filter change fade in.
- `src/app/layout.tsx`: removed the noscript `[data-reveal]` override, which nothing needs now.
- Checked for the same issue and found it nowhere else: NYC pages (/parks, /park/[slug], /nyc/[borough], /trails, /swimming, /questions, /faq, /dog-rules) use no Reveal or hero animation. Motion use in SiteHeader, TownSearch, NearMe, FilterChips and AdvertiseForm covers only client-only states (open menus, dropdowns, results, success message) or already uses `initial={false}`.

### New done test: `scripts/verify-m25.mjs`
It sweeps every prerendered HTML page (104), including the required /, /westchester, a town with runs, a town without runs, an open run page, the closed run page and /advertise. It fails if any of these are found:
- Inside `<main>` (skipping `aria-hidden` decorative layers): an inline `opacity:0`, `visibility:hidden` or `display:none`; an `opacity-0` or `invisible` class; a `hidden` attribute; or a `data-reveal` block with an inline opacity or transform.
- In the built CSS: `hero-in` or `pin-drop` keyframes that touch opacity, or a rule that hides `[data-reveal]` without requiring `.reveal-armed`.
- A leftover noscript reveal override.

It also checks that the homepage `<main>` has an H1 with text and the search form, and that /westchester server HTML names every listed run.

### Done test results (after the fix)
| Test | Result |
|---|---|
| `npm run build` | PASS, 110 static pages generated |
| `npx tsc --noEmit` | PASS, no errors |
| `node scripts/verify-m1.mjs` | PASS, ALL CHECKS PASSED |
| `node scripts/verify-m2.mjs` | PASS, 1103 passed, 0 failed |
| `node scripts/verify-m3.mjs` | PASS, 739 passed, 0 failed |
| `node scripts/verify-m25.mjs` | PASS, 122 passed, 0 failed (104 built pages swept). The pre fix build gave 54 passed, 67 failed |
| `grep -c 'opacity:0'` on built index, westchester, advertise, parks HTML | 0 in each |

### Gap
I could not take the headless Chrome screenshot again. Running Chrome directly and the Playwright tools were not permitted in this session. The fix is verified on the built HTML and CSS only. Please take the 1440 wide no scroll screenshot of / again, plus /westchester, a town page, a run page and /advertise, once with JS on and once with JS off.

## Polish pass: AI photos and icon system (2026-11-29)

### 1. Photos
The owner approved AI generated lifestyle scenes in `public/images/westchester/` (hero-1, hero-2 and 13 card scenes), mapped per run in `data/westchester/photo-assignments.json`. That file and the images are committed with this pass; their content is unchanged.

- **`src/lib/westchesterPhotos.ts`** (new) reads the assignments. `runPhoto(id)` returns the run's card scene, `heroPhotos` returns hero-1 (main) and hero-2 (secondary), and `collagePhoto` is one generic card scene for the homepage collage. The JSON stays server side: a search of `.next/static` finds none of its text.
- **Alt text** is the provided generic description, with one change. Hyphenated compounds are written as separate words ("liver-and-white" becomes "liver and white", "leaf-strewn" becomes "leaf strewn") because CLAUDE.md rule 6 covers alt text. No alt names a park. verify-m1 now checks this on every run page.
- **`RunPhoto`** (new, `src/components/westchester/RunPhoto.tsx`): next/image with `fill`, `sizes`, quality 70 and object-cover. It is lazy unless given `priority`. A `decorative` option gives an empty alt for thumbnails. If a run has no assignment, it falls back to PhotoPlaceholder.
- **Where the photos appear:**
  - **Homepage hero:** hero-1 is the main collage photo, with `priority`, so it is the LCP image. On mobile it now shows as a wide rounded photo under the search; before, mobile had no hero image. On desktop, hero-2 and `card-small-dogs.jpg` fill the rotated collage beside the "Most reviewed run" card and the Verified pill. The two secondary photos load eagerly without a preload, and are hidden below lg.
  - **RunCard** (every grid, list and nearest row): the run's assigned scene, with a soft top and bottom gradient so the badges stay legible.
  - **Run page hero:** the run's scene at 16/9 (4/3 on mobile), with `priority` and `sizes="100vw"`, inside a `<figure>`. A small `figcaption` reading "Illustrative photo" (a pine-900/55 pill) sits top right, opposite the breadcrumbs. It is placed there because the title card covers the bottom of the hero.
  - **Run page "Close by" sidebar:** a 48px decorative thumbnail per nearby run.
  - **Town page hero (desktop):** a 4/3 photo card beside the intro with the same "Illustrative photo" caption. For a town with runs it shows the scene assigned to its first open run; for a town without one it shows hero-2.
  - **Map popups:** the hand copied Dog SVG is replaced by the run's photo through the Next image optimizer (w=384, q=70). `MapRun` has a new `photo` field.
- **CLAUDE.md rule 7 is rewritten.**
  - NYC photos stay on their own NYC park page only.
  - Westchester uses the approved AI scenes, with generic alt text that never names a park and an "Illustrative photo" caption on run heroes.
  - The two photo sets never cross over, and an AI scene is never presented as a photo of a specific park.
- **verify-m1:**
  - Section 6, the NYC photo checks, is unchanged: no NYC photo on another park's page, all 14 manifest photos on their own page, and no NYC photo on any non park page.
  - New section 7, Westchester photos, checks that:
    - every image in the list is a file in `public/images/westchester/`;
    - every run has an assignment from that list, and every assignment matches a real run id;
    - no NYC manifest photo is filed under the Westchester folder;
    - every run page hero shows its assigned photo, an alt of more than 20 characters that does not contain the run name, and the "Illustrative photo" caption;
    - no Westchester photo appears on any of the 40 NYC pages (/park, /nyc, /trails, /swimming, /questions, /parks, /faq, /dog-rules);
    - the homepage uses hero-1.

  No existing check was removed or loosened.

### 2. Icon system
- **`src/components/ui/Icon.tsx`** (new) is now the only way an icon is drawn. It uses lucide-react, a stroke fixed at 1.75 with `absoluteStrokeWidth` (a 16px icon is as heavy as a 24px one), and sizes limited to `16 | 20 | 24`. Icons are aria-hidden unless given a `label`. The `firstLine` option wraps the icon in an `h-[1lh]` box so it centers on the first line of wrapping text. That replaces the hand tuned `mt-0.5` and `mt-1` offsets.
- **`src/components/ui/icons.ts`** (new) gives one glyph per idea, so the same idea never shows two pictures. Two cases changed:
  - Size and Surface both used Layers. Size is now Ruler.
  - Free and Permit cost both used BadgeDollarSign. Permit cost is now Ticket.

  "Run by" is now Landmark. The gear leash used Dog, which means small dog area elsewhere; it is now Link.
- **`src/components/ui/FeatureBadge.tsx`** (new):
  - `IconTile` is a soft rounded tile in three sizes: sm 32px with a 16 icon, md 40 with 20, lg 48 with 24. The icon is half the tile, and the padding and radius are a quarter.
  - Tones: pine, sun, neutral, danger, white and dark, from the DESIGN tints, with a 1px inset ring.
  - `FeatureBadge` maps a feature state to a tone: yes is pine, "reported" is sun, and no or unknown are neutral, with the state in words as the tooltip and screen reader text. It also has a `pill` layout for badges over photos.
  - `toneForState` is exported.
- **Hover:** `.icon-tile` lifts 1px and gains shadow-1 over 150ms, and an `.icon-row` parent lifts its tile. Reduced motion drops the lift (in globals.css).
- **Applied everywhere:**
  - RunCard: feature pills and the distance pill at 28px, the amenity row as sm FeatureBadge tiles above the card link overlay so the tooltips work, and MapPin, Clock and the arrow at 16.
  - StatusBadge and Badge are now 28px pills with 16 icons.
  - Rating stars are 16 and 20 (they were 14 and 16) and are drawn through `Icon` with a fill.
  - FilterChips: Check at 16 (it was a 2.5 stroke), feature icons at 20.
  - The run page fact rows use sm tiles, with the answer text aligned to the tile center. The amenity grid uses md tiles with state tones. The closed, unconfirmed, seasonal, Google rating, Sources and Report a change sections use lg tiles. The buttons use 20 (md) or 16 (sm).
  - The town page, hub, homepage, Advertise page (audience and spot cards in lg tiles), GearBlock (lg white tiles), SponsorBlock, Accordion toggle (md tile), Breadcrumbs, SectionHeader, SiteHeader, Footer, Logo, TownSearch, NearMe, WestchesterExplorer and SearchedPlaceNotice all use the shared components.
  - The AdvertiseForm success mark was a hand drawn animated SVG. It is now the lucide Check in a pine lg tile that pops in.
- **Emoji and text arrows removed, NYC included:**
  - ParkCard status: the green, yellow and red circle emoji became CircleCheck, TriangleAlert and CircleSlash.
  - The pin emoji in "Directions" on ParkCard and TrailCard and in the /parks distance note became MapPin or Navigation.
  - The arrow characters on /park/[slug], the dog beach page, /questions, /questions/[slug] and /swimming became lucide ArrowRight or ArrowLeft.
  - The map popup's text arrow was dropped. No arrow characters or emoji remain in `src`.
- **DESIGN.md:** section 7 is rewritten for the photos, and a new **7a. Icons** section covers the family and stroke, the size table, optical alignment, tile geometry and tones, feature states, hover, the glyph registry and accessibility.

### Done tests (after a final clean `npm run build`)
| Test | Result |
| --- | --- |
| `npx tsc --noEmit` | PASS, no output |
| `npm run build` | PASS, 110 of 110 static pages |
| ESLint on every touched file | 4 errors, all `no-explicit-any` lines that were already there and that this pass did not edit (`ParkCard.tsx:58,59`, `questions/[slug]/page.tsx:20,30`). Nothing new. |
| `node scripts/verify-m1.mjs` | PASS, ALL CHECKS PASSED, including the 7 new Westchester photo checks |
| `node scripts/verify-m2.mjs` | PASS, 1103 passed, 0 failed |
| `node scripts/verify-m3.mjs` | PASS, 739 passed, 0 failed |
| `node scripts/verify-m3.mjs --sponsor-test` | PASS, 149 passed, 0 failed. The data files were restored, and the site was rebuilt clean afterwards. |
| `node scripts/verify-m25.mjs` | PASS, 122 passed, 0 failed (104 pages swept) |
| Spec dash grep (also over DESIGN.md) | Only the same NYC lines as before: `dog-rules/page.tsx:11,17,18,45` and `TopParksCarousel.tsx:14` |

**First load JS** (before, then after): homepage 184 to 190 KB, /westchester 174 to 181 KB, town pages 169 to 176 KB, /advertise 193 KB (unchanged), run pages 150 to 109 KB. The increase on the map pages is the next/image client runtime, not the photo data. The homepage is now about 10 KB over the "about 180 KB where practical" target.

### Known gaps
1. **No visual browser pass.** The Playwright tools were not permitted in this session. I started `next start` but could not take screenshots. Please check at 1440 and 390 wide:
   - the homepage collage and the mobile hero photo;
   - the run hero caption next to long breadcrumbs on mobile;
   - the town page photo card;
   - the map popup thumbnails;
   - the tile hover.
2. **Unused files.** `src/components/westchester/RunIllustration.tsx` is no longer used, and `PhotoPlaceholder` is now only a fallback. File deletion (`git rm`) was not permitted in this session, so RunIllustration is still in the tree, as NavBar.tsx is.
3. **Image weights.** The source JPEGs are 300 to 490 KB each at 1280 wide. next/image serves resized WebP or AVIF on Vercel, so visitors do not download those sizes. Compressing the originals would still shrink the repo.
4. **Popup images.** The map popup thumbnails use the `/_next/image` URL directly. That works with `next start` and on Vercel, but not with a static export.

### Questions for the architect
1. Should the homepage collage also carry an "Illustrative photo" caption? This pass adds the caption only on run heroes, as asked, and on the town page photo, because it is tied to a run's scene.
2. Is converting hyphens to spaces in the provided alt text the right call, or should the alt stay exactly as written in photo-assignments.json?
