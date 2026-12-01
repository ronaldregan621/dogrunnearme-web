# DESIGN.md: DogRunNearMe visual system (M2.5 Redesign)

Author: architect (Grok Bot). Builder: Claude Code. This file is the source of truth for the look and feel.
Goal: match the approved mockup (warm green and yellow on white, a big search hero at the top, filter chips,
a map panel, clean dog run cards with photos, yellow featured sponsor boxes) and feel premium, robust and rich.
It must NOT look like the old NYC era site and must NOT look like a generic template.

Note on the mockup images: if design/mockup-desktop.png and design/mockup-mobile.png exist, they win on layout.
If they are absent, this document fully describes the approved mockup. Follow it literally.

## 1. Brand feel
Friendly, outdoorsy, trustworthy local guide. Think a well funded consumer app (AllTrails, Airbnb, Rover),
not a hobby site. Generous whitespace, real photography, layered depth, crisp type, small delightful motion.

## 2. Palette (CSS variables in globals.css via Tailwind v4 @theme)
Primary green (park):
- --color-pine-900: #123524  (darkest text on light, footer bg)
- --color-pine-800: #1B4332
- --color-pine-700: #24573F  (primary buttons, header logo)
- --color-pine-600: #2D6A4F  (links, active chips)
- --color-pine-500: #40916C
- --color-pine-300: #95D5B2
- --color-pine-100: #D8F3DC  (soft badge bg)
- --color-pine-50:  #EEF8F0
Accent yellow (sun / sponsor):
- --color-sun-500: #F4B63F   (primary accent, CTA highlight, sponsor border, star ratings)
- --color-sun-400: #F8C95E
- --color-sun-200: #FDE7B0
- --color-sun-100: #FFF4D6   (sponsor card background)
- --color-sun-700: #B7791F   (text on yellow surfaces, AA)
Neutrals (warm):
- --color-cream: #FBF8F1     (page section alternate bg)
- --color-paper: #FFFFFF     (cards, main bg)
- --color-ink-900: #1C1F1A   (body headings)
- --color-ink-700: #3B4038   (body text)
- --color-ink-500: #6B7166   (muted text)
- --color-line:    #E8E4DA   (borders, dividers)
Semantic: success = pine-500, warning = sun-700, danger #C2410C.
Contrast: body text ink-700 on white is AA. White on pine-700 is AA. Never put white text on sun-500; use pine-900 on sun-500.

## 3. Typography (next/font/google, self hosted, display: swap)
- Display / headings: "Fraunces" (variable, opsz + SOFT axis, weights 600 to 800). Gives the warm, crafted, not vibe coded feel.
- UI / body: "Plus Jakarta Sans" (400, 500, 600, 700).
- Numbers in stats and ratings: Plus Jakarta Sans with font-variant-numeric: tabular-nums.
Expose as --font-display and --font-sans. Remove Geist / Inter / any old fonts from layout.tsx.
Scale (rem, mobile -> desktop with clamp):
- display-xl: clamp(2.5rem, 5vw, 4rem), line-height 1.05, letter-spacing -0.02em, Fraunces 700 (hero h1)
- h1: clamp(2rem, 3.5vw, 3rem), 1.1, -0.015em
- h2: clamp(1.5rem, 2.5vw, 2.125rem), 1.15
- h3: 1.25rem, 1.3, Plus Jakarta 700
- body-lg: 1.125rem / 1.65
- body: 1rem / 1.6
- small: 0.875rem / 1.5
- eyebrow: 0.75rem, uppercase, letter-spacing 0.12em, 700, pine-600
Max line length for prose: 68ch.

## 4. Spacing, layout, radii
- 4px base. Use Tailwind spacing (1 = 4px). Section padding: py-16 mobile, py-24 desktop.
- Container: max-w-[1200px] mx-auto px-5 md:px-8.
- Grid: run cards 1 col mobile, 2 col md, 3 col lg, gap-6.
- Radii: --radius-sm 8px (chips inner, inputs small), --radius-md 12px (buttons, inputs), --radius-lg 16px (cards),
  --radius-xl 24px (hero search panel, map panel, sponsor card), full for chips and avatars.

## 5. Elevation (layered soft shadows, warm tinted, never pure black)
- --shadow-1: 0 1px 2px rgba(18,53,36,.06), 0 1px 3px rgba(18,53,36,.08)              (chips, inputs at rest)
- --shadow-2: 0 2px 4px rgba(18,53,36,.05), 0 6px 16px -2px rgba(18,53,36,.10)         (cards at rest)
- --shadow-3: 0 4px 8px rgba(18,53,36,.06), 0 16px 32px -8px rgba(18,53,36,.18)        (cards hover, dropdowns)
- --shadow-4: 0 8px 16px rgba(18,53,36,.08), 0 32px 64px -16px rgba(18,53,36,.28)      (hero search panel, modals, map panel)
- --shadow-sun: 0 8px 24px -6px rgba(244,182,63,.45)                                  (sponsor card, primary CTA hover glow)
- Inner highlight on primary buttons: inset 0 1px 0 rgba(255,255,255,.18).
Cards: white bg, 1px border --color-line, shadow-2, radius-lg. Never flat borderless boxes.

## 6. Motion (use the `motion` package, import from "motion/react"; CSS transitions for simple hovers)
Global easing: cubic-bezier(.22,1,.36,1) ("out-expo-ish"). Durations: 150ms micro, 250ms hover, 500ms reveal.
- Card hover: translateY(-4px), shadow-2 -> shadow-3, photo inside scales 1.00 -> 1.04 (overflow hidden). 250ms.
- Scroll reveal: sections and card grids fade up (opacity 0 -> 1, y 16px -> 0), once, viewport margin -10%,
  grid children stagger 60ms, max 8 staggered items. Build a single <Reveal> client component and reuse it.
- Chips: hover bg tint + shadow-1; press scale .96; selected state animates bg to pine-600 with white text and
  a check icon that slides in (width auto). 150ms.
- Buttons: hover lift -1px + shadow-sun on primary yellow / darker pine on green; active scale .98.
- Hero: h1 words and search panel fade up on load (stagger 80ms). Subtle floating paw / blob shapes in the hero
  background drifting slowly (20s loop, CSS keyframes, low opacity). Optional.
- Map pins: custom divIcon (pine teardrop with white paw or dot). On mount, pins drop in from y -12px with a small bounce,
  staggered 30ms. Active / hovered pin scales 1.15 and turns sun-500. Hovering a card highlights its pin.
- Skeletons: shimmer gradient (cream -> white -> cream) for map panel while Leaflet loads and for image placeholders.
- Number count up for homepage stats (e.g. "27 dog runs", "34 towns") when in view.
- Header: becomes white/blurred with shadow-1 after scrolling 8px (backdrop-blur-md bg-white/85).
- prefers-reduced-motion: reduce -> disable transforms, reveals, pin drops, count ups, floating shapes; keep opacity only or nothing.
  Use useReducedMotion() from motion/react and a CSS @media block.

## 7. Iconography and imagery
- Icons: see "7a. Icons" below. lucide-react only, one stroke (1.75), sizes 16, 20 and 24.
- Photos, NYC: the existing park photos (public/images/parks/<slug>/), only on that park's own page.
- Photos, Westchester: owner approved AI lifestyle scenes in public/images/westchester/, mapped per run in
  data/westchester/photo-assignments.json and read through src/lib/westchesterPhotos.ts.
  hero-1 is the homepage hero (hero-2 and one generic card scene fill the desktop collage; hero-2 is also the town page
  photo for towns with no run). Each run's assigned card scene shows on its RunCard, its run page hero, its town page
  hero (first run in the town) and as the map popup thumbnail.
  They are illustrative: alt text is the provided generic scene description (hyphenated compounds written as words),
  it never names a park, and the run page hero and town page photo carry a small "Illustrative photo" caption
  (pine-900/55 pill, white/90 text, xs). Never on an NYC page.
- Always next/image with `fill` and `sizes`, object-cover, aspect 4/3 on cards, 16/9 hero on run pages (4/3 on mobile),
  pine-100 behind the image while it loads, a soft gradient when text or badges overlay it. Only the one above the
  fold image on a page gets `priority`; everything else lazy loads. Thumbnails next to a run name use empty alt.
- Fallback when a run has no assigned photo: the illustrated PhotoPlaceholder, never a broken image or grey box.

## 7a. Icons
One family, one weight, one grid. Anything that looks hand placed is a bug.

**Family and stroke.** lucide-react only. No emoji, no text arrows (the arrow characters), no hand drawn SVG icons.
Every icon goes through `src/components/ui/Icon.tsx`, which fixes the stroke at 1.75px with `absoluteStrokeWidth`,
so a 16px icon is exactly as heavy as a 24px one. Do not pass strokeWidth or h-/w- classes to an icon.
Exceptions, on purpose: Rating stars are the same lucide Star filled with currentColor; the map pin is a marker
graphic, not an icon; the Logo mark is PawPrint through `Icon` inside the sun disc.

**Sizes (4px grid).**
| Size | Use with | Examples |
| --- | --- | --- |
| 16 | text-xs and text-sm: pills, badges, meta lines, small buttons, breadcrumbs, inline links in small text | status badge, feature pill, distance pill, "View details" arrow, town line on a card |
| 20 | body text and md or lg buttons, chips, nav, form actions | Get directions, filter chips, Search (compact), header button |
| 24 | headings, the big search, menu toggle, icons inside lg tiles | hero search, hamburger |

**Optical alignment.** In a row with `items-center` just place the icon. When text can wrap (`items-start`), pass
`firstLine` to `Icon`: it wraps the icon in a box one line of text tall (`h-[1lh]`), so the icon centers on the first
line at any text size, with no hand tuned margins. Gap between icon and text: 6px (gap-1.5) at 16, 8px (gap-2) at 20
and 24. Pills that start with an icon use 8px left padding and 10px right padding so the icon side looks even.

**Tiles.** Feature and section icons sit in soft rounded tiles (`IconTile` in `src/components/ui/FeatureBadge.tsx`).
One geometry at every size: the icon is half the tile, padding and corner radius are a quarter.
| Tile | Box | Icon | Radius | Use |
| --- | --- | --- | --- | --- |
| sm | 32px | 16 | 8px | card amenity row, fact rows on run pages |
| md | 40px | 20 | 10px | amenity grid, accordion toggle |
| lg | 48px | 24 | 12px | section and notice icons (Sources, Report a change, closed or unconfirmed notices, gear, Advertise cards) |
Tones use the DESIGN tints with a 1px inset ring of the next step:
pine (pine-50 bg, pine-700 icon, pine-100 ring) for confirmed features and trust; sun (sun-100, sun-800, sun-200) for
money, sponsor and report; neutral (cream, ink-500, line) for not listed or no; danger (#fff1ea, danger, #fbd5c3) for
closed; white (white, pine-600, line, shadow-1) on tinted panels; dark (white/10, sun-400) on pine bands.
Hover: the tile lifts 1px and gains shadow-1 over 150ms (`.icon-tile`); a whole row lifts its tile when the row has
`.icon-row`. Reduced motion keeps the color change and drops the lift.

**Feature states.** `FeatureBadge` turns a feature and its state into a tile: yes is pine, "mentioned only by directory
sites" is sun, no and not listed are neutral. The state is always in words too (tooltip and screen reader text), so
unknown is never shown as no. Over photos, features use the `pill` layout (white/95 pill, 28px tall, 16px icon).

**One glyph per idea** (`src/components/ui/icons.ts`, use these keys, do not pick a new glyph for an existing idea):
free BadgeDollarSign, small dog area Dog, water Droplets, shade Trees, fenced Fence, surface Layers, parking Car,
size Ruler, hours Clock, address MapPin, run by Landmark, who can use it Users, permit cost Ticket, directions
Navigation, verified ShieldCheck, last checked CalendarCheck, report Flag, info Info, open CircleCheck, seasonal
CalendarRange, closed CircleSlash, unconfirmed CircleHelp, sponsor Megaphone. Gear: leash Link, water bottle
GlassWater, waste bags Package, ball launcher Target. Arrows: ArrowRight for "go", ArrowUpRight for leaving the site
for a partner, ExternalLink for an outside map or source, ArrowDown for jump links, ChevronRight in breadcrumbs.

**Accessibility.** Icons are aria-hidden unless they stand alone; then give `Icon` or `IconTile` a `label` (it becomes
the accessible name and the tooltip). Color is never the only signal.
- Hero background: large high quality dog park photo with a white-to-transparent overlay on the left (desktop) so the
  headline reads on white, OR a cream background with a rounded photo collage on the right. Choose the collage if no
  great wide photo exists.

## 8. Components (put new ones in src/components/ui and src/components/westchester)
1. Header: white, sticky, h-16 (h-18 desktop). Left: logo wordmark "DogRunNearMe" in Fraunces 700 pine-800 with a small
   sun-500 paw or sun dot mark. Center/right nav: Westchester, Best Dog Runs, NYC, Advertise. Right: green "Find a run near me"
   button (LocateFixed icon). Mobile: hamburger opening a slide-down sheet with motion. Scroll shadow as in section 6.
2. HeroSearch: big search panel (white, radius-xl, shadow-4, p-2) containing: input with Search icon
   "Town or ZIP, like Rye or 10580", a green "Search" button, and below or beside it a secondary pill button
   "Use my location" (LocateFixed). Autocomplete dropdown (shadow-3, radius-lg, keyboard navigable, highlights match).
   Under the panel: a row of quick town chips (White Plains, Rye, Scarsdale, New Rochelle, Yonkers, Mamaroneck).
3. FilterChips: horizontal scroll on mobile (snap, fade edges), wraps on desktop. Chips: Free, Small dog area, Water,
   Shade, Fenced. Each with icon. Rounded full, white bg, border line, shadow-1. Selected per section 6. Shows count badge.
4. MapPanel: radius-xl, overflow hidden, shadow-4, border line. Desktop /westchester: split view, list left (scrolling) and
   map right (sticky, top 88px, height calc(100vh - 112px)). Mobile: map on top (h-[55vh]) with a list below, plus a floating
   "List / Map" toggle pill. Custom pins (section 6), popups styled as mini cards (photo thumb, name, town, link).
   Use a soft, light tile style (Esri World Light Gray Canvas (no key needed).basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png with attribution).
5. RunCard: white card, radius-lg, shadow-2, hover per section 6. Top: 4/3 photo with badges overlaid top-left
   (Free in pine-100/pine-800, Small dog area, etc., max 2 shown plus "+n") and a distance pill top-right when known.
   Body: name (h3, ink-900), town with MapPin (ink-500), rating row (sun-500 stars, value, review count),
   feature icons row (water, shade, fenced) with tooltips/aria labels, and a footer link "View details" with arrow that slides 4px on hover.
6. Badge: small pill, 12px 600, variants green (pine-100/pine-800), sun (sun-100/sun-700), neutral (cream/ink-700), verified (ShieldCheck).
7. Rating: stars rendered with lucide Star filled sun-500 and half support, tabular nums.
8. FeaturedSponsorCard (the yellow box from the mockup): bg sun-100, 1.5px border sun-400, radius-xl, shadow-sun, eyebrow
   "Featured local sponsor". Filled state: logo or initial avatar, business name, one line pitch, category badge, CTA button.
   Empty state: "Your business here" headline, "Reach dog owners in {town} every day" line, pine button "Advertise with us"
   linking to /advertise. Subtle animated sheen on hover (gradient sweep, 700ms, disabled for reduced motion).
9. GearBlock: "Dog gear we love" section, 3 product tiles (cream bg cards, image or icon, name, short why, button
   "See price"). Affiliate disclosure small text under it. Uses data/affiliate.json as today.
10. RunPage layout: full width 16/9 photo hero with rounded bottom corners (radius-xl) and gradient, title block overlapping
    the photo bottom on a white card (shadow-4) with name, town, rating, badges, "Get directions" (pine) and "Report a change" (ghost).
    Below: 2 column on desktop: left main (About, Hours, Rules, Permit, Amenities grid with icons, Reviews summary,
    Last verified date with ShieldCheck), right sticky sidebar (mini map, FeaturedSponsorCard, nearby runs list).
    Then GearBlock, then "Nearby dog runs" card row.
11. TownPage layout: hero band (cream) with eyebrow "Westchester County", h1 "Dog runs in {Town}", count + summary, then
    FilterChips, then split list/map like /westchester filtered to the town, FeaturedSponsorCard after first 3 cards,
    "Nearest runs" for towns with no run, FAQ accordion (headlessui Disclosure with animated height), breadcrumbs.
12. AdvertisePage: hero (pine-800 background with subtle pattern, white Fraunces headline "Put your business in front of
    Westchester dog owners"), 3 stat tiles with count up, "How it works" 3 steps with numbered circles, pricing/placement
    explainer cards (Town page spot, Run page spot) showing a live preview of FeaturedSponsorCard, testimonial placeholder
    is NOT allowed (no fake quotes), then the inquiry form in a white card shadow-4 (react-hook-form + zod already present),
    with inline validation, focus rings, loading spinner, success state with check animation.
13. Footer: pine-900 bg, cream text, 4 columns (brand blurb, Westchester towns top 8, Explore links, For businesses),
    bottom row with copyright and "Data last verified" note. Rounded top corners radius-xl on desktop over cream band.
14. Breadcrumbs, SectionHeader (eyebrow + h2 + optional link), Skeleton, Reveal, Button (variants primary green,
    accent yellow, ghost, outline; sizes sm md lg), Input, Chip, Card primitives in src/components/ui.

## 9. Page by page
Homepage (/):
1. Header. 2. Hero (cream bg with soft blob shapes): eyebrow "Westchester County, NY", h1 "Find the best dog run near you",
   sub "Every dog run in Westchester with hours, rules, photos and what to expect before you go.", HeroSearch, quick chips,
   right side photo collage (2 to 3 rounded photos, shadow-3, slight rotation +-2deg) on desktop.
3. Stats strip (white card overlapping hero bottom, shadow-3): number of dog runs, towns covered, free runs, last verified.
4. "Explore the map" section: FilterChips + MapPanel preview (h-[480px]) with a "Open full map" button to /westchester.
5. "Top rated dog runs" RunCard grid (6) with Reveal stagger.
6. "Browse by town" grid of town tiles (pill cards with count) for the 34 towns.
7. FeaturedSponsorCard band. 8. "Also covering New York City" small band linking /nyc (keep NYC as second market).
9. Keep the ball game section from the old site only if it fits, restyled as a playful card lower on the page; otherwise link to it.
10. Footer.
/westchester: hero band + HeroSearch compact, FilterChips sticky under header, split list/map (section 8.4), sponsor card in list.
Town (/westchester/[town]): section 8.11. Run (/dog-runs/[town]/[slug] and any westchester run route): section 8.10.
/advertise: section 8.12. NYC pages: must keep working and inherit new header, footer, fonts and tokens; deep restyle not required.

## 10. Rules
- Copy: plain English, no dashes of any kind in customer facing copy (no hyphen used as a dash, no en dash, no em dash),
  no emoji. Hyphenated compound words in code identifiers are fine. Do not invent facts, reviews, testimonials or sponsors.
- Accessibility: WCAG AA contrast, visible focus rings (2px pine-600 outline offset 2px, on yellow surfaces use pine-900),
  all icons aria-hidden with text labels, chips are buttons with aria-pressed, map has a list equivalent, alt text on photos,
  44px min touch targets, skip to content link, semantic landmarks.
- Performance budget: Lighthouse perf >= 90 mobile on homepage; LCP < 2.5s; no layout shift from fonts (next/font) or images
  (width/height or fill with sizes); Leaflet and motion heavy parts loaded client side only where needed (dynamic import, ssr false
  for the map); first load JS for homepage under ~180 KB gz where practical; images via next/image with sizes.
- Keep all M1 to M3 data, routes, logic, sponsor json behavior, ZIP routing, verify scripts. Keep NYC routes building.
- Do not add a CSS framework besides Tailwind v4. Allowed new deps: motion, clsx, tailwind-merge. Nothing else without a reason in the report.
