# DogRunNearMe.com build spec (read this first, every session)

You are the builder. The architect (Grok Bot) writes this spec, reviews every milestone, and decides what ships. Kamaal (the owner) approves anything public. Work through MILESTONES.md one milestone at a time and stop at the end of each one.

## 1. Goal

An SEO first local directory of dog runs that earns money from:
1. Featured local sponsor slots on town and run pages (groomers, vets, trainers, daycares).
2. Affiliate gear links (Amazon, Chewy), with disclosure.
3. An Advertise page that brings sponsor inquiries to the owner.

Market order: Westchester County, NY is the new primary market. The existing 10 NYC parks stay live as the second market. Keep the existing ball catching game (HeroGameSection), the trails, swimming, questions, FAQ and dog rules sections, and every existing URL (/park/[slug], /nyc/[borough], /parks, /trails, /swimming, /questions, /faq, /dog-rules). Do not break or redirect existing URLs.

## 2. Stack (already in the repo, do not change it)

Next.js 15 App Router, React 19, TypeScript, Tailwind 4, lucide-react, swiper, @vercel/analytics. Static generation for every directory page (generateStaticParams). No new paid services and no API keys. Maps use free embeds or a free tile source (Leaflet plus OpenStreetMap tiles is fine if you add the dependency; Google Maps embed iframes with no key are also fine). Keep dependencies minimal.

Note: next.config.ts sets ignoreBuildErrors and ignoreDuringBuilds, so `npm run build` alone does not prove type safety. Every done test also runs `npx tsc --noEmit` and it must report no errors in files you created or touched. Known pre existing errors in src/components/HeroGameSection.tsx (around lines 184 and 195, null safety) may be fixed with minimal null guards.

## 3. Data (source of truth)

- `data/westchester/westchester_dog_runs.json`: 27 verified runs. Top level keys: market, verified_date, methodology, counts, dog_runs. Each run has id, name, aka, town, operator, address, city_state_zip, address_notes, latitude, longitude, type, status, hours, access, permit_cost, size, small_dog_section, surface, water, shade, parking, rules_summary, fenced, official_source_url, additional_sources, google_rating, google_review_count, rating_notes, notes, verified_date, plus *_source fields.
- `data/westchester/westchester_dog_runs.csv`: same data, for humans. Code reads the JSON.
- Status values: open (24), closed (1, Bronxville Dog Park), seasonal_currently_open (1, Playland Dog Beach), uncertain (1, Larchmont Dog Beach (unverified)).
- `data/sponsors.json`: create it as an empty array `[]`. Sponsor blocks read it. Never fill it with real or fake businesses.
- Never add sales prospect lists to the repo. There is no sponsors_westchester.csv in this repo and there must never be one.
- `src/data/*.ts`: existing NYC data. Keep it; adapt with a thin adapter rather than rewriting it.
- `data/westchester/towns.json` (you create it in M1): every Westchester town that has a run plus these towns with none: Scarsdale, Mount Vernon, Tarrytown, Dobbs Ferry, Eastchester, Mount Kisco, Pelham, Irvington, Hastings-on-Hudson, Briarcliff Manor, Tuckahoe. Fields: name, slug, has_runs, lat, lng, coord_source. Town center coordinates may come from a public gazetteer (US Census Gazetteer or Wikipedia coordinates); record the source in coord_source. Distances shown to users are straight line and labeled "about X miles".

## 4. Hard rules

1. Never invent facts. Hours, fees, amenities, ratings, phone numbers, addresses: show only what the data has. If a field is blank, show "Not listed" or hide the row. No made up reviews, photos, crowd levels, or safety scores.
2. Larchmont Dog Beach (status uncertain): never present it as an off leash run. Either exclude it from listings, map and counts, or show it only with a clear notice that official sources say dogs must be leashed. It must not appear in "best" lists or off leash filters.
3. Bronxville Dog Park (closed): show a clear "Closed" badge and the closure note; rank it last; exclude from near me results and "best" lists; keep its page so the search traffic lands somewhere useful, pointing to the nearest open runs.
4. Playland Dog Beach (seasonal): show a clear "Seasonal" badge with the season as stated in the data.
5. Every run page shows "Last verified" using the run's verified_date, and links to its official_source_url.
6. Customer facing copy: plain, friendly, specific. No em dashes, no en dashes, no emoji, no exclamation points in anything about money. Ranges use "to" (8am to 6pm, $25 to $50). Hyphenated place names that are proper names (Hastings-on-Hudson, Croton-on-Hudson) keep their official spelling. This applies to headings, body, buttons, breadcrumbs, footer, alt text, meta tags and JSON-LD text.
7. Photos: a real photo of a park appears only on the page for the park it actually shows. NYC photos (public/images/parks/<slug>/) stay on their own NYC park page and nowhere else. Westchester uses owner approved AI generated lifestyle scenes (public/images/westchester/, mapped per run in data/westchester/photo-assignments.json): hero-1 and hero-2 are site wide, each run uses its assigned card scene on its cards, its run page hero and its town page. They are illustrative, not photos of the park: alt text describes the generic scene and never names a park, and every run page hero carries a visible "Illustrative photo" caption. Never use a Westchester scene on an NYC page or an NYC photo on a Westchester page, and never present an AI scene as a photo of a specific park.
8. Scope: work only inside this repo, on branch `westchester-build`. Never commit to or push main. Never push at all (the architect pushes after review). Never deploy, never run vercel commands, never touch DNS, env vars, or Vercel settings. Never read or copy files from outside this repo except the skill files listed in section 7. Never add secrets, keys, .env files, config.json or .mcp.json to the repo.
9. Do not delete existing NYC content. Do not restore or merge the local-only branch `phase-1-venue-ingestion` (indoor venue pipeline); it lives in a different checkout and is out of scope.

## 5. URL structure

- `/` homepage: hero with search by town or ZIP, a "Near me" button, featured Westchester runs, a link to NYC, and the ball game.
- `/westchester`: county hub with map, filters, every run, and links to every town.
- `/westchester/[town]`: town page. If the town has runs, list them. If it has none, it becomes "Nearest dog runs to [Town]": the open runs ranked by straight line distance from the town center (top 5, with about X miles), plus a short honest note that the town has no public fenced dog run listed.
- `/dog-runs/[town]/[slug]`: run page. `slug` is a kebab case of the run name; town is the town slug.
- `/westchester/best-dog-runs`: the Best Dog Runs in Westchester guide (M4). Rank only on data we have (open status, google_rating with review count, amenities). Explain the method in one sentence.
- `/advertise`: Advertise with us page and inquiry form (M3).
- Existing NYC routes stay as they are.

## 6. Features

- Search: town name or ZIP (static lookup of Westchester ZIPs to towns, from a public source, stored in data/westchester/zips.json with a source note). "Near me" uses browser geolocation, ranks open runs by distance, and fails gracefully if location is denied.
- Map with filters: free (no permit fee), small dog area, water, shade, fenced. Filters only use values present in the data; unknown counts as unknown, not as no.
- Run page: name, status badge, address, hours, rules summary, access and permits with cost, amenities (small dog area, water, shade, surface, parking, fenced), directions link (Google Maps URL from address or coordinates), embedded map, 3 nearest other runs, "Report a change" (mailto or form link to the Advertise or contact endpoint), Last verified date, official source link, sponsor block, gear block.
- Sponsor block: reads data/sponsors.json filtered by town and category. Labeled "Featured local sponsor". When empty, show a small tasteful "Your business here" card linking to /advertise. Never show a fake sponsor.
- Affiliate gear block: 3 to 4 generic gear picks (leash, water bottle, waste bags, ball launcher) with placeholder links from a single config file (data/affiliate.json) and a visible disclosure line: "We may earn a commission when you buy through these links."
- Advertise page: who visits, what a slot is, an inquiry form posting to a Formspree endpoint read from data/site.json (placeholder value "FORMSPREE_ENDPOINT_HERE"; the form shows a friendly message if it is not configured). No prices on the page unless the architect adds them.
- Photos: NYC photos live in public/images/parks/<slug>/ (see public/images/parks/MANIFEST.json). Show them on the matching NYC park page (swiper gallery is fine), with descriptive alt text. The etiquette header image (public/images/guides/dog-park-etiquette-header.jpg) is for a dog park etiquette guide or the /dog-rules page.

## 7. House skills (follow these; key rules are copied here so this spec stands alone)

Skill files live at absolute paths on this Mac. Read them when working on the matching area:
- /Users/kamaalmorrison/Documents/Agent 51/Skills/frontend_design_skill.md
- /Users/kamaalmorrison/Documents/Agent 51/Skills/copy_skill.md
- /Users/kamaalmorrison/Documents/Agent 51/Skills/house-voice.md
- /Users/kamaalmorrison/Documents/Agent 51/Skills/no-dashes-content.md
- /Users/kamaalmorrison/Documents/Agent 51/Skills/seo-new-project.md
- /Users/kamaalmorrison/Documents/Agent 51/Skills/seo-content.md
- /Users/kamaalmorrison/Documents/Agent 51/Skills/rank-higher-google.md
- /Users/kamaalmorrison/Documents/Agent 51/Skills/seo-llm-search-audit.md
- /Users/kamaalmorrison/Documents/Agent 51/Skills/blog-standards.md
- /Users/kamaalmorrison/Documents/Agent 51/Skills/seo-audit.md (used as a done test in M4 and M5)
Not for this build: local-citations-kit.md and google-business-profile-kit.md (post launch), and all sales or outreach skills. Do not use or touch anything in "Agent 51/Tool".

Key rules from those skills:
- Design (frontend_design_skill): commit to one clear direction; here it is warm, friendly, outdoorsy. Distinctive display font paired with a clean body font (not Arial or Inter), CSS variables for color, warm green and sunny yellow on white, generous spacing, mobile first, real hover and focus states, no generic template look.
- No dashes (no-dashes-content, blog-standards): replace em dashes with a comma or period, en dash ranges with "to", hyphenated multi word phrases in body copy with spaces (proper place names excepted). Check with: `grep -rnP "\x{2014}|\x{2013}|&mdash;|&ndash;" src data/sponsors.json data/affiliate.json data/site.json`.
- Voice (house-voice, copy_skill): specific and concrete, short sentences, first person plural is fine. Emoji effectively never. At most one exclamation point on a page, none near money. No filler such as "valued customer", "per our policy", "just checking in".
- Technical SEO (seo-new-project, seo-audit): robots.txt allows public pages; XML sitemap with every page; canonical URL on every page using https://www.dogrunnearme.com; unique title tag of 50 to 60 characters and meta description of 150 to 160 characters per page; exactly one H1 with the primary keyword; logical H2 and H3 order; breadcrumbs plus BreadcrumbList schema on inner pages; Open Graph and Twitter tags; llms.txt at /llms.txt (not llm.txt); footer links to key hubs; no orphan pages.
- Schema: the most specific type that is true. Run pages: schema.org Park (or DogPark where valid) with geo, address and openingHours only when known. Town and hub pages: ItemList. FAQ sections use FAQPage with answers of 40 to 80 words that name the place rather than using pronouns.
- Content (seo-content, blog-standards): no duplicate or thin pages. Town and run pages need real, page specific text drawn from the data (operator, access rules, permit cost, nearby runs), not swapped town names in a template. Keyword in the H1, the first 100 words and at least one H2. Internal links to 3 or more related pages.
- Truth (seo-llm-search-audit, rank-higher-google): do not invent facts or keywords; every number traces to the data.

## 8. Target keywords (from the owner's earlier research, adapted to Westchester first)

- Core: dog runs near me, dog parks near me, dog park near me, off leash dog park, fenced dog park, dog park map.
- Local templates: dog park in [Town] NY, [Town] dog run, dog runs in Westchester, best dog parks in Westchester, nearest dog park to [Town].
- Features: small dog park, dog park with water, dog park with shade, dog parks open late, free dog parks, dog park permit [Town].
- NYC (keep): nyc dog parks, dog parks manhattan, dog parks brooklyn.
Note: the old keyword volumes in the research folder are unverified estimates; use them for direction only and never print them on the site.

## 9. Reports and commits

At the end of each milestone: run its done tests, write `reports/milestone-N.md` (what was built, files changed, every done test with its actual output summary and pass or fail, page counts, known gaps, questions for the architect), commit on westchester-build with message `MN: <summary>`, then stop. Do not start the next milestone.
