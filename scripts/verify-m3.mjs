// M3 done tests. Run after `npm run build`: node scripts/verify-m3.mjs
// Add --sponsor-test to also run the temporary sponsor test: it writes one test sponsor to data/sponsors.json and one
// test https link to data/affiliate.json, rebuilds, checks where they render, then restores both files byte for byte
// and rebuilds again (the restore runs in a finally block, so it happens even if a check throws).

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { buildSearchIndex, resolveSearch, resultHref, townHref } from '../src/lib/search.ts';
import { haversineMiles } from '../src/lib/geo.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const appDir = path.join(root, '.next/server/app');
const staticDir = path.join(root, '.next/static');
const readJson = (p) => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'));
const read = (p) => fs.readFileSync(p, 'utf8');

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

function walk(dir, exts) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p, exts));
    else if (exts.some((x) => e.name.endsWith(x))) out.push(p);
  }
  return out;
}
const rel = (p) => path.relative(appDir, p);
const slugify = (s) => s.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const visible = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&copy;|©/g, ' ')
    .replace(/\s+/g, ' ');

const runs = readJson('data/westchester/westchester_dog_runs.json').dog_runs;
const townsFile = readJson('data/westchester/towns.json');
const towns = townsFile.towns;
const zipsFile = readJson('data/westchester/zips.json');
const affiliate = readJson('data/affiliate.json');
const runPages = runs.map((r) => ({ run: r, file: path.join(appDir, 'dog-runs', slugify(r.town), `${slugify(r.name)}.html`) }));
const townPages = towns.map((t) => ({ town: t, file: path.join(appDir, 'westchester', `${t.slug}.html`) }));

const EN = String.fromCharCode(0x2013);
const EM = String.fromCharCode(0x2014);
const dashRe = new RegExp(`${EN}|${EM}|&mdash;|&ndash;`);
const emojiRe = /\p{Extended_Pictographic}/u;
const priceRe = /\$\s?\d|\bper month\b|\/mo\b|\bper year\b/i;

function build() {
  execSync('npm run build', { cwd: root, stdio: ['ignore', 'ignore', 'inherit'] });
}

// ---------------------------------------------------------------------------------------------
// Sponsor test mode
// ---------------------------------------------------------------------------------------------
if (process.argv.includes('--sponsor-test')) {
  const sponsorsPath = path.join(root, 'data/sponsors.json');
  const affiliatePath = path.join(root, 'data/affiliate.json');
  const sponsorsBackup = read(sponsorsPath);
  const affiliateBackup = read(affiliatePath);
  const TEST_NAME = 'Zzq Test Sponsor M3 Check';
  const TEST_TOWN = 'rye';
  const TEST_URL = 'https://www.example.com/m3-affiliate-test';
  try {
    fs.writeFileSync(sponsorsPath, JSON.stringify([{ name: TEST_NAME, town: TEST_TOWN, category: 'groomer', url: 'https://www.example.com/', blurb: 'Test entry for the M3 check.' }], null, 2) + '\n');
    const aff = JSON.parse(affiliateBackup);
    aff.items[0].url = TEST_URL;
    fs.writeFileSync(affiliatePath, JSON.stringify(aff, null, 2) + '\n');
    console.log('Building with one test sponsor (town rye) and one test affiliate link ...');
    build();

    const expected = new Set([
      `westchester/${TEST_TOWN}`,
      ...runs.filter((r) => slugify(r.town) === TEST_TOWN).map((r) => `dog-runs/${TEST_TOWN}/${slugify(r.name)}`),
    ]);
    const files = walk(appDir, ['.html', '.rsc', '.body', '.json']);
    const hits = new Set(files.filter((f) => read(f).includes(TEST_NAME)).map((f) => rel(f).replace(/\.(html|rsc|body|json)$/, '')));
    console.log(`Test sponsor found in: ${Array.from(hits).sort().join(', ')}`);
    console.log(`Expected pages: ${Array.from(expected).sort().join(', ')}`);
    for (const e of expected) {
      check(`test sponsor renders on ${e}`, hits.has(e));
      const html = read(path.join(appDir, `${e}.html`));
      check(`${e} labels it Featured local sponsor`, html.includes('data-sponsor-block="filled"') && html.includes('Featured local sponsor'));
      check(`${e} sponsor link is rel sponsored`, /href="https:\/\/www\.example\.com\/"[^>]*rel="sponsored noopener"|rel="sponsored noopener"[^>]*href="https:\/\/www\.example\.com\/"/.test(html));
    }
    const extra = Array.from(hits).filter((h) => !expected.has(h));
    check('test sponsor renders on no other page', extra.length === 0, extra.join(', '));
    const inStatic = walk(staticDir, ['.js']).filter((f) => read(f).includes(TEST_NAME));
    check('test sponsor is not shipped in any client JS bundle', inStatic.length === 0, inStatic.join(', '));

    let gearPages = 0;
    for (const { file } of runPages) {
      const html = read(file);
      const hasLink = html.includes(`href="${TEST_URL}"`);
      if (hasLink) gearPages += 1;
      check(`${rel(file)} shows the test affiliate link`, hasLink);
      check(`${rel(file)} affiliate link is rel sponsored nofollow`, html.includes('rel="sponsored nofollow noopener"'));
      check(`${rel(file)} shows the disclosure with the live link`, html.includes(affiliate.disclosure));
      const discAt = html.indexOf('data-affiliate-disclosure');
      check(`${rel(file)} disclosure comes before the first affiliate link`, discAt > 0 && discAt < html.indexOf(`href="${TEST_URL}"`));
    }
    console.log(`Pages with the test affiliate link: ${gearPages}`);
    for (const f of walk(appDir, ['.html'])) {
      const html = read(f);
      if (html.includes('data-affiliate-link')) check(`${rel(f)} has disclosure next to affiliate links`, html.includes(affiliate.disclosure));
    }
  } finally {
    fs.writeFileSync(sponsorsPath, sponsorsBackup);
    fs.writeFileSync(affiliatePath, affiliateBackup);
    console.log('Restored data/sponsors.json and data/affiliate.json. Rebuilding ...');
    build();
  }
  check('sponsors.json restored byte for byte', read(path.join(root, 'data/sponsors.json')) === sponsorsBackup);
  check('affiliate.json restored byte for byte', read(path.join(root, 'data/affiliate.json')) === affiliateBackup);
  const after = walk(appDir, ['.html', '.rsc']).filter((f) => read(f).includes(TEST_NAME));
  check('after restore and rebuild, the test sponsor is gone from every page', after.length === 0, after.map(rel).join(', '));
  console.log(`\nSponsor test: ${pass} passed, ${fail} failed`);
  if (fail) {
    console.log(failures.join('\n'));
    process.exit(1);
  }
  process.exit(0);
}

// ---------------------------------------------------------------------------------------------
// 1. Architect decision 4: ZIPs for places with no town page route to the nearest town page
// ---------------------------------------------------------------------------------------------
const searchTowns = towns.map((t) => ({ name: t.name, slug: t.slug }));
const index = buildSearchIndex(searchTowns, zipsFile.zips, zipsFile.aliases);
const nearestRows = [];
function nearestTown(lat, lng) {
  return towns.map((t) => ({ slug: t.slug, miles: haversineMiles(lat, lng, t.lat, t.lng) })).sort((a, b) => a.miles - b.miles);
}
const routed = [...zipsFile.zips.filter((z) => z.routing), ...zipsFile.aliases.filter((a) => a.routing)];
for (const z of routed) {
  const label = z.zip ? `ZIP ${z.zip} ${z.place}` : `alias ${z.name}`;
  const slug = z.zip ? z.towns[0] : z.town;
  check(`${label} has place coordinates`, typeof z.place_lat === 'number' && typeof z.place_lng === 'number');
  const ranked = nearestTown(z.place_lat, z.place_lng);
  if (z.routing === 'nearest_town') {
    check(`${label} routes to the nearest town page`, ranked[0].slug === slug, `${slug} vs ${ranked[0].slug}`);
    check(`${label} miles matches`, Math.abs(Math.round(ranked[0].miles * 10) / 10 - z.miles) < 0.001, `${z.miles} vs ${ranked[0].miles}`);
  } else {
    check(`${label} in_town target is in towns.json`, towns.some((t) => t.slug === slug));
  }
  if (z.zip) check(`${label} has exactly one town`, z.towns.length === 1);
  nearestRows.push({ label, routing: z.routing, to: slug, miles: ranked.find((r) => r.slug === slug).miles, runnerUp: ranked.find((r) => r.slug !== slug) });
  const page = path.join(appDir, 'westchester', `${slug}.html`);
  check(`${label} target page is built`, fs.existsSync(page));

  if (z.zip) {
    for (const q of [z.zip, `${z.zip}-0001`]) {
      const r = resolveSearch(q, index);
      const ok = r.kind === 'match' && r.towns.length === 1 && r.towns[0].slug === slug;
      check(`"${q}" resolves to ${slug}`, ok, JSON.stringify(r));
      if (z.routing === 'nearest_town') {
        check(`"${q}" carries the nearest notice`, ok && r.nearest && r.nearest.place === z.place && r.nearest.miles === z.miles);
        check(`"${q}" href has ?from=${z.zip}`, ok && resultHref(slug, r.nearest) === `${townHref(slug)}?from=${z.zip}`);
      } else {
        check(`"${q}" (in_town) has no nearest notice`, ok && !r.nearest);
      }
    }
  }
  const name = z.zip ? z.place : z.name;
  const isTownName = towns.some((t) => t.name.toLowerCase() === name.toLowerCase());
  if (!isTownName) {
    const r = resolveSearch(name, index);
    const ok = r.kind === 'match' && r.towns.length === 1 && r.towns[0].slug === slug;
    check(`place name "${name}" resolves to ${slug}`, ok, JSON.stringify(r));
    if (z.routing === 'nearest_town') check(`place name "${name}" carries the nearest notice`, ok && Boolean(r.nearest));
  }
  if (z.routing === 'nearest_town') {
    const key = z.zip || slugify(z.name);
    const html = read(page);
    check(`${slug} page carries the notice data for ${key}`, html.includes(`\\"key\\":\\"${key}\\"`) || html.includes(`"key":"${key}"`));
  }
}
// The notice only renders for keys listed for that town, so a made up ?from= value shows nothing.
const notice = read(path.join(root, 'src/components/westchester/SearchedPlaceNotice.tsx'));
check('notice only shows places listed for the town', notice.includes('places.find((p) => p.key === from)') && notice.includes('if (!place) return null'));
check('M2 places now resolve: Chappaqua', resolveSearch('Chappaqua', index).kind === 'match');
check('M2 places now resolve: 10595 Valhalla', resolveSearch('10595', index).kind === 'match');
check('town names still win: "Rye" goes to rye with no notice', (() => { const r = resolveSearch('Rye', index); return r.kind === 'match' && r.towns[0].slug === 'rye' && !r.nearest; })());
check('town ZIP keeps no notice: 10601', (() => { const r = resolveSearch('10601', index); return r.kind === 'match' && !r.nearest; })());
check('unknown ZIP still unknown: 10001', resolveSearch('10001', index).kind === 'unknown_zip');
check('zips.json documents the place coordinate source', typeof zipsFile.place_coord_source === 'string' && zipsFile.place_coord_source.length > 60);

// ---------------------------------------------------------------------------------------------
// 2. Sponsors: empty file renders no sponsor names anywhere
// ---------------------------------------------------------------------------------------------
const sponsors = readJson('data/sponsors.json');
check('data/sponsors.json is an empty array', Array.isArray(sponsors) && sponsors.length === 0);
const allHtml = walk(appDir, ['.html']);
const allPayload = walk(appDir, ['.html', '.rsc']);
check('no page renders a sponsor name (data-sponsor-name)', allPayload.every((f) => !read(f).includes('data-sponsor-name')));
check('no page renders a filled sponsor block', allPayload.every((f) => !read(f).includes('data-sponsor-block="filled"')));
for (const { file } of [...runPages, ...townPages]) {
  const html = read(file);
  check(`${rel(file)} shows the empty sponsor block`, html.includes('data-sponsor-block="empty"') && html.includes('Featured local sponsor') && html.includes('Your business here'));
  check(`${rel(file)} empty sponsor block links /advertise`, /data-sponsor-block="empty"[\s\S]*?href="\/advertise"/.test(html));
}
check('no sponsor prospect list in the repo', !fs.existsSync(path.join(root, 'data/sponsors_westchester.csv')) && walk(root + '/data', ['.csv']).every((f) => !/sponsor/i.test(f)));

// ---------------------------------------------------------------------------------------------
// 3. Gear block and disclosure
// ---------------------------------------------------------------------------------------------
check('affiliate.json has 3 to 4 items', affiliate.items.length >= 3 && affiliate.items.length <= 4);
check('affiliate disclosure text is exact', affiliate.disclosure === 'We may earn a commission when you buy through these links.');
let gearCount = 0;
for (const f of allHtml) {
  const html = read(f);
  if (html.includes('data-gear-block')) {
    gearCount += 1;
    check(`${rel(f)} gear block shows the disclosure`, html.includes('data-affiliate-disclosure') && html.includes(affiliate.disclosure));
  }
  if (html.includes('data-affiliate-link') || html.includes('rel="sponsored nofollow')) {
    check(`${rel(f)} has affiliate links and the disclosure`, html.includes(affiliate.disclosure));
  }
}
for (const { file } of runPages) check(`${rel(file)} has the gear block`, read(file).includes('data-gear-block'));
const placeholderLinks = allHtml.filter((f) => read(f).includes('AFFILIATE_LINK_HERE'));
check('placeholder affiliate urls are never rendered as links', placeholderLinks.length === 0, placeholderLinks.map(rel).join(', '));

// ---------------------------------------------------------------------------------------------
// 4. Report a change on every run page
// ---------------------------------------------------------------------------------------------
const site = readJson('data/site.json');
for (const { run, file } of runPages) {
  const html = read(file);
  const subject = encodeURIComponent(`Report a change: ${run.name}`);
  check(`${rel(file)} has Report a change`, html.includes('data-report-change') && html.includes('Report a change'));
  check(`${rel(file)} Report a change mailto names the run`, html.includes(`mailto:${site.contact_email}?subject=${subject.replace(/&/g, '&amp;')}`) || html.includes(`mailto:${site.contact_email}?subject=${subject}`));
}

// ---------------------------------------------------------------------------------------------
// 5. Advertise page
// ---------------------------------------------------------------------------------------------
const advFile = path.join(appDir, 'advertise.html');
check('/advertise is built', fs.existsSync(advFile));
const adv = read(advFile);
const advText = visible(adv);
check('/advertise has exactly one H1', (adv.match(/<h1\b/g) || []).length === 1);
check('/advertise has a canonical', adv.includes('rel="canonical" href="https://www.dogrunnearme.com/advertise"'));
check('/advertise covers who visits', advText.includes('Who visits'));
check('/advertise explains what a slot is', advText.includes('What a featured local sponsor spot is'));
check('/advertise form is present', adv.includes('Send us a sponsor inquiry') && adv.includes('name="email"'));
check('site.json Formspree value is still the placeholder', site.formspree_endpoint === 'FORMSPREE_ENDPOINT_HERE');
check('/advertise form knows it is not configured', adv.includes('data-formspree-configured="no"') && !/<form[^>]*action="FORMSPREE/.test(adv));
const formSrc = read(path.join(root, 'src/components/AdvertiseForm.tsx'));
check('form supports mailto when Formspree is not configured', formSrc.includes("data-form-mode") && (formSrc.includes('mailto:') || formSrc.includes('buildMailto')));
const siteSrc = read(path.join(root, 'src/lib/site.ts'));
check('endpoint only counts when it is a formspree.io URL', siteSrc.includes('https:\\/\\/formspree\\.io\\/f\\/'));
const inputs = (adv.match(/<(input|select|textarea)\b[^>]*\bid="([^"]+)"/g) || []).map((m) => m.match(/id="([^"]+)"/)[1]);
for (const id of inputs) check(`/advertise field ${id} has a label`, adv.includes(`for="${id}"`));
check('/advertise has the inquiry form fields', inputs.length >= 6, String(inputs.length));
// M5 pricing override: the architect added monthly tiers on /advertise. Assert prices are present, not absent.
check('/advertise shows the three sponsor prices', /\$99\/mo/.test(advText) && /\$149\/mo/.test(advText) && /\$199\/mo/.test(advText));
check('/advertise has a mailto path to hello@dogrunnearme.com', /mailto:hello@dogrunnearme\.com/.test(adv));
check('footer links /advertise on the homepage', read(path.join(appDir, 'index.html')).includes('href="/advertise"'));
check('sitemap lists /advertise', read(path.join(appDir, 'sitemap.xml.body')).includes('https://www.dogrunnearme.com/advertise'));

// ---------------------------------------------------------------------------------------------
// 6. No prices in sponsor or gear copy, no dashes or emoji
// ---------------------------------------------------------------------------------------------
const newFiles = [
  'src/app/advertise/page.tsx', 'src/components/AdvertiseForm.tsx', 'src/components/westchester/SponsorBlock.tsx',
  'src/components/westchester/GearBlock.tsx', 'src/components/westchester/SearchedPlaceNotice.tsx',
  'src/components/westchester/TownSearch.tsx', 'src/lib/site.ts', 'src/lib/search.ts', 'src/lib/searchData.ts',
  'src/app/dog-runs/[town]/[slug]/page.tsx', 'src/app/westchester/[town]/page.tsx', 'src/app/sitemap.ts',
  'src/components/Footer.tsx', 'data/site.json', 'data/affiliate.json', 'data/sponsors.json', 'data/westchester/zips.json',
];
for (const f of newFiles) {
  const s = read(path.join(root, f));
  check(`no dashes in ${f}`, !dashRe.test(s));
  check(`no emoji in ${f}`, !emojiRe.test(s.replace(/©/g, '')));
}
for (const f of ['src/components/westchester/SponsorBlock.tsx', 'src/components/westchester/GearBlock.tsx', 'data/affiliate.json']) {
  check(`no prices in ${f}`, !priceRe.test(read(path.join(root, f))));
}
for (const { file } of [...runPages, ...townPages, { file: advFile }]) {
  const text = visible(read(file));
  check(`no dashes in rendered ${rel(file)}`, !dashRe.test(text));
  check(`no emoji in rendered ${rel(file)}`, !emojiRe.test(text));
}
const bangs = (advText.match(/!/g) || []).length;
check('/advertise has no exclamation points (money page)', bangs === 0, String(bangs));

// ---------------------------------------------------------------------------------------------
console.log('Places routed to a town page (decision 4):');
for (const r of nearestRows) {
  console.log(`  ${r.label} -> ${r.to} (${r.routing}, ${r.miles.toFixed(2)} mi; runner up ${r.runnerUp.slug} ${r.runnerUp.miles.toFixed(2)} mi)`);
}
console.log(`Pages with the gear block: ${gearCount}. Run pages: ${runPages.length}. Town pages: ${townPages.length}. HTML pages scanned: ${allHtml.length}.`);
console.log(`\n${pass} passed, ${fail} failed`);
if (fail) {
  console.log(failures.join('\n'));
  process.exit(1);
}
