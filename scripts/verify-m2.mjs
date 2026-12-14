// M2 done tests. Run after `npm run build`: node scripts/verify-m2.mjs
// Imports the pure TypeScript helpers directly (Node 24 strips types) and reads the built HTML in .next/server/app.

import fs from 'node:fs';
import path from 'node:path';
import { buildSearchIndex, resolveSearch, townHref } from '../src/lib/search.ts';
import { classifyAll, classifyAmenity, classifyFree, FILTERS, passesFilters } from '../src/lib/filters.ts';
import { geoFailureFromCode, geoFailureMessage, rankByDistance } from '../src/lib/geo.ts';

import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const appDir = path.join(root, '.next/server/app');
const readJson = (p) => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'));

const runsFile = readJson('data/westchester/westchester_dog_runs.json');
const townsFile = readJson('data/westchester/towns.json');
const zipsFile = readJson('data/westchester/zips.json');
const runs = runsFile.dog_runs;
const towns = townsFile.towns.map((t) => ({ name: t.name, slug: t.slug }));
const townSlugs = new Set(towns.map((t) => t.slug));
const index = buildSearchIndex(towns, zipsFile.zips, zipsFile.aliases);

let pass = 0;
let fail = 0;
const failures = [];
function check(name, ok, detail = '') {
  if (ok) pass += 1;
  else {
    fail += 1;
    failures.push(`${name}${detail ? `: ${detail}` : ''}`);
  }
}
const builtPage = (href) => fs.existsSync(path.join(appDir, `${href.replace(/^\//, '')}.html`));
const slugify = (s) =>
  s.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

// ---------- 1. Every town name resolves to a built page ----------
let townQueries = 0;
for (const t of towns) {
  const variants = [t.name, t.name.toLowerCase(), t.name.toUpperCase(), `${t.name}, NY`, `  ${t.name} new york `, t.slug, t.slug.replace(/-/g, ' ')];
  for (const q of variants) {
    townQueries += 1;
    const r = resolveSearch(q, index);
    const ok = r.kind === 'match' && r.towns.length === 1 && r.towns[0].slug === t.slug;
    check(`town "${q}" resolves to ${t.slug}`, ok, JSON.stringify(r));
  }
  check(`town page built for ${t.slug}`, builtPage(townHref(t.slug)));
}

// ---------- 2. Every ZIP resolves to built pages ----------
const zipSet = new Set();
for (const z of zipsFile.zips) {
  check(`ZIP ${z.zip} is 5 digits and unique`, /^\d{5}$/.test(z.zip) && !zipSet.has(z.zip));
  zipSet.add(z.zip);
  for (const q of [z.zip, `${z.zip}-1234`, ` ${z.zip} `]) {
    const r = resolveSearch(q, index);
    const ok = r.kind === 'match' && r.towns.map((t) => t.slug).join(',') === z.towns.join(',');
    check(`ZIP "${q}" resolves`, ok, JSON.stringify(r));
  }
  for (const s of z.towns) {
    check(`ZIP ${z.zip} town ${s} is in towns.json`, townSlugs.has(s));
    check(`ZIP ${z.zip} page built for ${s}`, builtPage(townHref(s)));
  }
}

// ---------- 3. Coverage and cross checks ----------
for (const t of towns) {
  check(`town ${t.slug} has at least one ZIP`, zipsFile.zips.some((z) => z.towns.includes(t.slug)));
}
for (const r of runs) {
  const zip = (r.city_state_zip.match(/\b(\d{5})\b/) || [])[1];
  const entry = zipsFile.zips.find((z) => z.zip === zip);
  check(`run ${r.id} address ZIP ${zip} is in zips.json`, Boolean(entry));
  if (entry) check(`run ${r.id} ZIP ${zip} maps to its town ${slugify(r.town)}`, entry.towns.includes(slugify(r.town)), entry.towns.join(','));
}
for (const a of zipsFile.aliases) {
  const r = resolveSearch(a.name, index);
  check(`alias "${a.name}" resolves to ${a.town}`, r.kind === 'match' && r.towns.some((t) => t.slug === a.town));
}
check('zips.json has a source note', typeof zipsFile.source === 'string' && zipsFile.source.length > 40);

// ---------- 4. Misses fail gracefully ----------
check('unknown ZIP 10001 reports unknown_zip', resolveSearch('10001', index).kind === 'unknown_zip');
check('"Boston" reports none', resolveSearch('Boston', index).kind === 'none');
check('empty query reports empty', resolveSearch('   ', index).kind === 'empty');

// ---------- 5. Filters only use known values ----------
const table = [];
for (const r of runs) {
  const f = classifyAll(r);
  table.push({ id: r.id, name: r.name, status: r.status, ...f });
  for (const key of ['small_dog_section', 'water', 'shade', 'fenced']) {
    const raw = (r[key] || '').trim();
    const st = classifyAmenity(raw);
    if (!raw) check(`${r.id} ${key} blank is unknown`, st === 'unknown', st);
    if (st === 'yes') check(`${r.id} ${key} yes comes from a yes value`, /^yes\b/i.test(raw), raw);
    if (st === 'no') check(`${r.id} ${key} no comes from a no value`, /^no\b/i.test(raw), raw);
  }
  const pc = (r.permit_cost || '').trim();
  const free = classifyFree(pc);
  if (!pc) check(`${r.id} permit blank is unknown`, free === 'unknown');
  if (free === 'yes') check(`${r.id} free has no nonzero dollar amount`, !/\$\s*(?!0+(?:\.0+)?\b)\d/.test(pc), pc);
  for (const k of FILTERS.map((x) => x.key)) {
    if (f[k] !== 'yes') check(`${r.id} does not pass ${k} unless yes`, !passesFilters(f, [k]));
  }
}

// ---------- 6. Hub HTML: filters, map, explorer list ----------
const hub = fs.readFileSync(path.join(appDir, 'westchester.html'), 'utf8');
for (const k of FILTERS.map((x) => x.key)) check(`hub has filter ${k}`, hub.includes(`data-filter="${k}"`));
const openNow = runs.filter((r) => r.status === 'open' || r.status === 'seasonal_currently_open');
check(`hub explorer starts with all ${openNow.length} open runs`, hub.includes(`data-explorer-count="${openNow.length}"`));
check('hub has map region', hub.includes('aria-label="Map of the open Westchester dog runs'));
check('hub has search form', hub.includes('aria-label="Find dog runs by town or ZIP code"'));
// M2.5: the Near me button label is now "Use my location" (DESIGN.md 8.2) and carries data-near-me-button.
check('hub has Near me button', hub.includes('data-near-me-button') && hub.includes('Use my location'));
// The explorer data (map and filter records) is serialized into the page with each run id.
const idInPayload = (id) => new RegExp(`\\\\?"id\\\\?":\\\\?"${id}\\\\?"`).test(hub);
for (const r of openNow) check(`hub map data includes ${r.id}`, idInPayload(r.id));
check('Larchmont (uncertain) is not in the hub map or filter data', !idInPayload('larchmont-dog-beach'));
check('Bronxville (closed) is not in the hub map or filter data', !idInPayload('bronxville-dog-park'));
check('Bronxville still listed on the hub under Closed right now', hub.includes('Closed right now') && hub.includes('/dog-runs/bronxville/bronxville-dog-park'));

// ---------- 7. Homepage HTML ----------
const home = fs.readFileSync(path.join(appDir, 'index.html'), 'utf8');
// M5: search and Near me load via a client island (first load JS budget). The island marker is in the HTML;
// the live form attributes appear after hydration.
check(
  'home has search form',
  home.includes('aria-label="Find dog runs by town or ZIP code"') || home.includes('data-hero-search'),
);
check(
  'home has Near me button',
  (home.includes('data-near-me-button') && home.includes('Use my location')) || home.includes('data-hero-search'),
);
check('home links NYC', (home.includes('href="/nyc"') || home.includes('href="/parks"')) && home.includes('href="/nyc/brooklyn"'));
check('home links Westchester hub', home.includes('href="/westchester"'));
// M5: the ball game is dynamically imported; the section marker stays in the HTML.
check('home keeps the ball game', /data-ball-game/i.test(home) || /canvas/i.test(home));
const h1s = home.match(/<h1\b/g) || [];
check('home has exactly one H1', h1s.length === 1, String(h1s.length));
const featuredIds = runs
  .filter((r) => (r.status === 'open' || r.status === 'seasonal_currently_open') && r.google_rating != null && r.google_review_count != null && !/confirm/i.test(r.rating_notes))
  .sort((a, b) => b.google_review_count - a.google_review_count)
  .slice(0, 6);
for (const r of featuredIds) check(`home features ${r.name}`, home.includes(`/dog-runs/${slugify(r.town)}/${slugify(r.name)}`));
for (const bad of runs.filter((r) => r.status === 'closed' || r.status === 'uncertain')) {
  check(`home does not feature ${bad.name}`, !home.includes(`/dog-runs/${slugify(bad.town)}/${slugify(bad.name)}`));
}

// ---------- 8. Near me ----------
check('denied code 1 maps to denied', geoFailureFromCode(1) === 'denied');
check('code 2 maps to unavailable', geoFailureFromCode(2) === 'unavailable');
check('code 3 maps to timeout', geoFailureFromCode(3) === 'timeout');
for (const f of ['denied', 'unavailable', 'timeout', 'unsupported']) {
  check(`${f} message points to town or ZIP search`, /town or ZIP/.test(geoFailureMessage(f)));
}
const recommendable = openNow.map((r) => ({ id: r.id, lat: r.latitude, lng: r.longitude }));
const scars = townsFile.towns.find((t) => t.slug === 'scarsdale');
const ranked = rankByDistance(recommendable, scars.lat, scars.lng, 5);
check('near me ranks 5 runs from Scarsdale', ranked.length === 5 && ranked.every((x, i, a) => i === 0 || a[i - 1].miles <= x.miles));
check('near me points never include closed or uncertain', !recommendable.some((p) => ['bronxville-dog-park', 'larchmont-dog-beach'].includes(p.id)));

// ---------- 9. No dashes or emoji ----------
const EN = String.fromCharCode(0x2013);
const EM = String.fromCharCode(0x2014);
const dashRe = new RegExp(`${EN}|${EM}|&mdash;|&ndash;`);
const emojiRe = /\p{Extended_Pictographic}/u;
const newFiles = [
  'src/lib/geo.ts', 'src/lib/filters.ts', 'src/lib/search.ts', 'src/lib/searchData.ts', 'src/lib/westchester.ts',
  'src/components/westchester/TownSearch.tsx', 'src/components/westchester/NearMe.tsx',
  'src/components/westchester/RunMap.tsx', 'src/components/westchester/WestchesterExplorer.tsx',
  'src/app/page.tsx', 'src/app/westchester/page.tsx', 'src/app/globals.css', 'data/westchester/zips.json',
];
for (const f of newFiles) {
  const s = fs.readFileSync(path.join(root, f), 'utf8');
  check(`no dashes in ${f}`, !dashRe.test(s));
  check(`no emoji in ${f}`, !emojiRe.test(s.replace(/©/g, '')));
}
const visible = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&copy;|©/g, ' ');
// M2.5: the homepage was rebuilt and the old NYC stats row ("Dog runs tracked") is gone. Every section before the
// ball game is new, so the slice now runs from <main to the game marker (data-ball-game), which covers more than before.
// The game copy was also cleaned, so the whole <main> is checked as well.
const homeBody = home.slice(home.indexOf('<main'), home.indexOf('</main>'));
const homeNew = homeBody.slice(0, homeBody.indexOf('data-ball-game'));
check('homepage new section slice found', homeNew.length > 1000 && homeBody.indexOf('data-ball-game') > 0);
check('no dashes in rendered homepage hero, featured and NYC link sections', !dashRe.test(visible(homeNew)));
check('no emoji in rendered homepage hero, featured and NYC link sections', !emojiRe.test(visible(homeNew)));
check('no dashes in rendered homepage main, including the game', !dashRe.test(visible(homeBody)));
check('no emoji in rendered homepage main, including the game', !emojiRe.test(visible(homeBody)));
check('no dashes in rendered /westchester', !dashRe.test(visible(hub)));
check('no emoji in rendered /westchester', !emojiRe.test(visible(hub)));

// ---------- Report ----------
console.log(`Town queries: ${townQueries} (${towns.length} towns x 7 spellings). ZIPs: ${zipsFile.zips.length}. Aliases: ${zipsFile.aliases.length}.`);
console.log('\nFilter classification (yes / no / reported / unknown):');
console.log(['run', 'status', ...FILTERS.map((f) => f.key)].join(' | '));
for (const row of table) console.log([row.name, row.status, ...FILTERS.map((f) => row[f.key])].join(' | '));
const listed = table.filter((r) => r.status === 'open' || r.status === 'seasonal_currently_open');
console.log(`\nYes counts among ${listed.length} open runs: ` + FILTERS.map((f) => `${f.key} ${listed.filter((r) => r[f.key] === 'yes').length}`).join(', '));
console.log(`\n${pass} passed, ${fail} failed`);
if (fail) {
  console.log(failures.join('\n'));
  process.exit(1);
}
