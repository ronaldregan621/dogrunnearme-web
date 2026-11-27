# Milestones

Work one milestone at a time. At the end of each: run its done tests, write reports/milestone-N.md, commit on westchester-build, stop.

## M1: Data layer and Westchester routes
Build:
- Typed loader for data/westchester/westchester_dog_runs.json (src/lib/westchester.ts or similar) with slug helpers, town grouping, status helpers, and a haversine distance helper.
- data/westchester/towns.json as described in CLAUDE.md section 3 (all towns with runs plus the 11 towns with none), with coord_source.
- data/sponsors.json as `[]`, data/affiliate.json with placeholder links, data/site.json with the Formspree placeholder.
- Routes with generateStaticParams: /westchester, /westchester/[town] (with the "Nearest dog runs to [Town]" variant for towns with none), /dog-runs/[town]/[slug].
- Run pages show every field listed in CLAUDE.md section 6 that exists in the data (map embed and sponsor or gear blocks may be simple placeholders in M1), status badges for closed, seasonal and uncertain, Last verified, official source link.
- Larchmont, Bronxville and Playland handled exactly per CLAUDE.md section 4.
- NYC photos: wire public/images/parks/MANIFEST.json into the existing NYC park page (/park/[slug]) and the Prospect Park dog beach page so each photo appears only on its own park.
Done tests:
- `npm run build` passes.
- `npx tsc --noEmit` reports no errors in new or touched files.
- Build output lists exactly one /dog-runs page per run in the JSON that is published (27, or 26 if Larchmont is excluded; state which), one /westchester/[town] page per town in towns.json (23 with runs plus 11 without, 34 total), and /westchester.
- All existing NYC routes still build.
- No em or en dashes and no emoji in new src files (grep from CLAUDE.md section 7).
- Spot check 3 run pages (one open, Bronxville, Playland) and 2 nearest pages (Scarsdale, Tarrytown) by reading the generated HTML in .next/server/app, and quote what each shows in the report.

## M2: Homepage, search, near me, map and filters
Build: homepage hero with town or ZIP search and Near me; data/westchester/zips.json with source; /westchester map with filters (free, small dog area, water, shade, fenced); NYC link and ball game kept.
Done tests: build and tsc clean; search resolves every town name in towns.json and every ZIP in zips.json to a page (script that asserts this); filters only use known values; Near me handles denied permission; no dashes or emoji.

## M3: Monetization blocks and Advertise page
Build: sponsor block from data/sponsors.json labeled "Featured local sponsor" with the empty state "Your business here"; affiliate gear block from data/affiliate.json with disclosure; /advertise page with Formspree ready form; Report a change link on every run page.
Done tests: build and tsc clean; with sponsors.json empty no sponsor names render anywhere; adding a test sponsor in a temporary copy renders only on its town (test then revert); disclosure appears on every page with gear links; no prices unless provided; no dashes or emoji.

## M4: SEO, sitemap and content guide
Build: unique titles and metas, canonicals, OG and Twitter tags, JSON-LD (Park or DogPark, ItemList, BreadcrumbList, FAQPage), breadcrumbs, sitemap with every Westchester and NYC page, robots, /llms.txt, /westchester/best-dog-runs guide, town page FAQs.
Done tests: build and tsc clean; a script asserts every page has a unique title of 50 to 60 characters, a meta description of 150 to 160 characters, one H1, a canonical, and valid JSON-LD that parses; sitemap URL count equals the built page count; run the seo-audit.md checklist (Technical, On Page, Internal Linking sections) and record each item as pass or fail with notes.

## M5: Polish and QA
Build: design pass per frontend_design_skill, mobile layout check, NYC integration check (all old URLs work, nav includes both markets), accessibility basics (labels, focus, contrast, alt text), image optimization.
Done tests: build and tsc clean; `npm run lint` with no new errors; full no dash and no emoji scan over rendered HTML in .next; Lighthouse style sanity (run `npx lighthouse` against `npm run start` if available, otherwise report bundle sizes and LCP image handling); repeat the seo-audit.md checklist and the Larchmont, Bronxville, Playland checks.
