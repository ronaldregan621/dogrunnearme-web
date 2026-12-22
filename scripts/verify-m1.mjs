// M1 verification: reads generated HTML in .next/server/app after `npm run build`.
// Usage: node scripts/verify-m1.mjs
import fs from 'node:fs';
import path from 'node:path';

import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const APP = path.join(ROOT, '.next', 'server', 'app');
const runsJson = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/westchester/westchester_dog_runs.json'), 'utf8'));
const townsJson = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/westchester/towns.json'), 'utf8'));

const slugify = (s) => s.normalize('NFKD').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

function listHtml(dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...listHtml(full));
    else if (e.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function text(html) {
  return html
    .replace(/<!-- -->/g, '')
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

let failures = 0;
const check = (ok, msg) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${msg}`);
  if (!ok) failures += 1;
};

// 1. Page counts
const runPages = listHtml(path.join(APP, 'dog-runs'));
// M4 adds one static guide under /westchester. It is not a town page, and no town may use its slug.
const WESTCHESTER_STATIC = ['best-dog-runs', 'dog-park-rules', 'seasonal-conditions'];
const townPages = listHtml(path.join(APP, 'westchester')).filter((p) => !WESTCHESTER_STATIC.includes(path.basename(p, '.html')));
const hub = path.join(APP, 'westchester.html');
const expectedRuns = runsJson.dog_runs.map((r) => `${slugify(r.town)}/${slugify(r.name)}`).sort();
const builtRuns = runPages.map((p) => path.relative(path.join(APP, 'dog-runs'), p).replace(/\.html$/, '')).sort();
check(builtRuns.length === runsJson.dog_runs.length, `/dog-runs pages: ${builtRuns.length} built, ${runsJson.dog_runs.length} runs in JSON`);
check(JSON.stringify(builtRuns) === JSON.stringify(expectedRuns), 'every /dog-runs page matches exactly one run in the JSON');
const builtTowns = townPages.map((p) => path.basename(p, '.html')).sort();
const expectedTowns = townsJson.towns.map((t) => t.slug).sort();
check(builtTowns.length === 34 && JSON.stringify(builtTowns) === JSON.stringify(expectedTowns), `/westchester/[town] pages: ${builtTowns.length} built, ${expectedTowns.length} in towns.json`);
check(townsJson.towns.every((t) => !WESTCHESTER_STATIC.includes(t.slug)), 'no town slug collides with a static /westchester page');
check(townsJson.towns.filter((t) => t.has_runs).length === 23 && townsJson.towns.filter((t) => !t.has_runs).length === 11, 'towns.json: 23 with runs, 11 without');
const runTowns = new Set(runsJson.dog_runs.map((r) => r.town));
check([...runTowns].every((n) => townsJson.towns.some((t) => t.name === n && t.has_runs)), 'every run town is in towns.json with has_runs true');
check(fs.existsSync(hub), '/westchester hub page built');

// 2. NYC routes still built
const nycExpected = ['index', 'parks', 'trails', 'swimming', 'questions', 'faq', 'dog-rules', 'park/prospect-park-dog-run/dog-beach'];
for (const p of nycExpected) check(fs.existsSync(path.join(APP, `${p}.html`)), `NYC route built: /${p === 'index' ? '' : p}`);
check(listHtml(path.join(APP, 'nyc')).length === 5, `/nyc/[borough] pages: ${listHtml(path.join(APP, 'nyc')).length}`);
check(listHtml(path.join(APP, 'park')).length >= 11, `/park pages: ${listHtml(path.join(APP, 'park')).length} (10 parks plus dog beach)`);

// 3. Dashes and emoji in rendered Westchester HTML text
const DASH = new RegExp(`[${String.fromCharCode(0x2013)}${String.fromCharCode(0x2014)}]|&mdash;|&ndash;`);
// Extended_Pictographic also matches the copyright, registered and trademark signs, which are not emoji.
const EMOJI = /(?![©®™])\p{Extended_Pictographic}/u;
const wcPages = [hub, ...runPages, ...townPages];
const dashHits = wcPages.filter((p) => DASH.test(text(fs.readFileSync(p, 'utf8'))));
const emojiHits = wcPages.filter((p) => EMOJI.test(text(fs.readFileSync(p, 'utf8'))));
check(dashHits.length === 0, `no em or en dashes in rendered Westchester text (${dashHits.length} pages with hits)`);
check(emojiHits.length === 0, `no emoji in rendered Westchester text (${emojiHits.length} pages with hits)`);

// 4. Status handling
const read = (rel) => text(fs.readFileSync(path.join(APP, rel), 'utf8'));
const hubText = text(fs.readFileSync(hub, 'utf8'));
const larch = runsJson.dog_runs.find((r) => r.status === 'uncertain');
const bronx = runsJson.dog_runs.find((r) => r.status === 'closed');
const larchHref = `/dog-runs/${slugify(larch.town)}/${slugify(larch.name)}`;
const bronxHref = `/dog-runs/${slugify(bronx.town)}/${slugify(bronx.name)}`;
const hubHtml = fs.readFileSync(hub, 'utf8');
const openSection = hubHtml.split('id="open-heading"')[1].split('id="closed-heading"')[0];
check(!openSection.includes(larchHref), 'Larchmont not in the hub open list');
check(!openSection.includes(bronxHref), 'Bronxville not in the hub open list');
check(hubText.includes('We list 26 dog runs'), 'hub count excludes Larchmont (26 listed)');
let nearLeak = 0;
for (const p of [...runPages, ...townPages]) {
  const html = fs.readFileSync(p, 'utf8');
  // Only the visible nearest section: from its heading to the end of that section.
  const nearest = (html.split(/id="(?:nearby|nearest)-heading"/)[1] || '').split('</section>')[0];
  if (nearest.includes(larchHref) || nearest.includes(bronxHref)) nearLeak += 1;
}
check(nearLeak === 0, `Larchmont and Bronxville never appear in nearest lists (${nearLeak} leaks)`);
const bronxText = read(`dog-runs/${slugify(bronx.town)}/${slugify(bronx.name)}.html`);
check(/Closed/.test(bronxText) && bronxText.includes('This dog park is closed'), 'Bronxville page shows Closed badge and closure note');
const larchText = read(`dog-runs/${slugify(larch.town)}/${slugify(larch.name)}.html`);
check(larchText.includes('Not a confirmed off leash area') && larchText.includes('must be leashed'), 'Larchmont page shows leash notice');
const play = runsJson.dog_runs.find((r) => r.status === 'seasonal_currently_open');
const playText = read(`dog-runs/${slugify(play.town)}/${slugify(play.name)}.html`);
check(/Seasonal\s*:\s*October 5 to April 18/.test(playText),'Playland page shows Seasonal badge with season from data');

// 5. Every run page has Last verified and official source handling
let missing = 0;
for (const r of runsJson.dog_runs) {
  const t = read(`dog-runs/${slugify(r.town)}/${slugify(r.name)}.html`);
  const html = fs.readFileSync(path.join(APP, `dog-runs/${slugify(r.town)}/${slugify(r.name)}.html`), 'utf8');
  const okVerified = t.includes('Last verified November 27, 2026');
  const okSource = r.official_source_url ? html.includes(`href="${r.official_source_url.replace(/&/g, '&amp;')}"`) : t.includes('could not find an official page');
  if (!okVerified || !okSource) {
    missing += 1;
    console.log(`   missing on ${r.id}: verified=${okVerified} source=${okSource}`);
  }
}
check(missing === 0, 'every run page shows Last verified and links its official_source_url (or says none was found)');

// 6. NYC photos only on their own park
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/images/parks/MANIFEST.json'), 'utf8')).parks;
const allPhotoPaths = Object.entries(manifest).flatMap(([k, arr]) => arr.map((p) => ({ key: k, src: p.src })));
const parkPages = listHtml(path.join(APP, 'park'));
let wrong = 0;
let shown = 0;
for (const p of parkPages) {
  const html = fs.readFileSync(p, 'utf8');
  const rel = path.relative(path.join(APP, 'park'), p).replace(/\.html$/, '');
  const key = rel === 'prospect-park-dog-run/dog-beach' ? 'prospect-park-dog-beach' : rel;
  for (const ph of allPhotoPaths) {
    const present = html.includes(encodeURIComponent(ph.src)) || html.includes(ph.src);
    if (present && ph.key !== key) wrong += 1;
    if (present && ph.key === key) shown += 1;
  }
}
const expectedShown = allPhotoPaths.length;
check(wrong === 0, `no NYC photo appears on another park's page (${wrong} misplaced)`);
check(shown === expectedShown, `every manifest photo appears on its own park page (${shown} of ${expectedShown})`);
const otherPages = listHtml(APP).filter((p) => !p.startsWith(path.join(APP, 'park')));
const leaked = otherPages.filter((p) => allPhotoPaths.some((ph) => fs.readFileSync(p, 'utf8').includes(ph.src)));
check(leaked.length === 0, `no park photo on any non park page (${leaked.length})`);

// 7. Westchester illustrative photos (owner approved AI scenes, CLAUDE.md rule 7).
// They live only in public/images/westchester, are assigned per run in photo-assignments.json, appear only on
// Westchester pages and the homepage (never on an NYC page), and every run page hero is captioned "Illustrative photo".
// The NYC checks in section 6 are unchanged: NYC photos still appear only on their own park page.
const WC_DIR = '/images/westchester/';
const photoFile = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/westchester/photo-assignments.json'), 'utf8'));
const wcFiles = photoFile.images.map((i) => i.file);
const wcMissing = wcFiles.filter((f) => /[\\/]/.test(f) || !fs.existsSync(path.join(ROOT, 'public', WC_DIR, f)));
check(wcMissing.length === 0, `every Westchester photo is a file in public${WC_DIR} (${wcMissing.length} missing: ${wcMissing.join(', ')})`);
const unassigned = runsJson.dog_runs.filter((r) => !photoFile.assignments[r.id] || !wcFiles.includes(photoFile.assignments[r.id].file));
check(unassigned.length === 0, `every run has an assigned photo from the image list (${unassigned.map((r) => r.id).join(', ') || 'none missing'})`);
const strayKeys = Object.keys(photoFile.assignments).filter((k) => !runsJson.dog_runs.some((r) => r.id === k));
check(strayKeys.length === 0, `every photo assignment matches a run id (${strayKeys.join(', ') || 'no strays'})`);
const nycPhotoInWc = allPhotoPaths.filter((ph) => wcFiles.some((f) => ph.src.endsWith(`/${f}`) && ph.src.includes(WC_DIR)));
check(nycPhotoInWc.length === 0, 'no NYC manifest photo is filed under the Westchester photo folder');

const hasWcPhoto = (html, f) => html.includes(`${WC_DIR}${f}`) || html.includes(encodeURIComponent(`${WC_DIR}${f}`));
const anyWcPhoto = (html) => html.includes(WC_DIR) || html.includes(encodeURIComponent(WC_DIR));
let heroBad = 0;
for (const r of runsJson.dog_runs) {
  const rel = `dog-runs/${slugify(r.town)}/${slugify(r.name)}.html`;
  const html = fs.readFileSync(path.join(APP, rel), 'utf8');
  const hero = (html.split('data-run-hero')[1] || '').split('</figure>')[0];
  const assigned = photoFile.assignments[r.id].file;
  const okPhoto = hasWcPhoto(hero, assigned);
  const okCaption = /data-illustrative-caption[^>]*>\s*Illustrative photo(?:, not this park)?\s*</.test(hero);
  const altMatch = hero.match(/<img[^>]*\balt="([^"]*)"/);
  const okAlt = Boolean(altMatch && altMatch[1].length > 20 && !altMatch[1].includes(r.name));
  if (!okPhoto || !okCaption || !okAlt) {
    heroBad += 1;
    console.log(`   run hero on ${r.id}: photo=${okPhoto} caption=${okCaption} alt=${okAlt}`);
  }
}
check(heroBad === 0, 'every run page hero shows its assigned photo, a generic alt that does not name the park, and the illustrative photo caption');

const nycPages = [
  ...listHtml(path.join(APP, 'park')),
  ...listHtml(path.join(APP, 'nyc')),
  ...listHtml(path.join(APP, 'trails')),
  ...listHtml(path.join(APP, 'swimming')),
  ...listHtml(path.join(APP, 'questions')),
  ...['parks', 'trails', 'swimming', 'questions', 'faq', 'dog-rules'].map((p) => path.join(APP, `${p}.html`)),
].filter((p) => fs.existsSync(p));
const wcOnNyc = nycPages.filter((p) => anyWcPhoto(fs.readFileSync(p, 'utf8')));
check(wcOnNyc.length === 0, `no Westchester photo on any NYC page (${wcOnNyc.length} of ${nycPages.length} NYC pages)`);
const homeHtml = fs.readFileSync(path.join(APP, 'index.html'), 'utf8');
check(hasWcPhoto(homeHtml, 'hero-1.jpg'), 'homepage hero uses hero-1.jpg');

console.log(failures === 0 ? '\nALL CHECKS PASSED' : `\n${failures} CHECK(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);
