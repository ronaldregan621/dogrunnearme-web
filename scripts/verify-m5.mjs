#!/usr/bin/env node
/**
 * M5 polish checks: NYC index, advertise tiers, no invented safety/reviews,
 * no Google static maps, copy lint on rendered HTML, unused components gone.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const appDir = path.join(root, '.next', 'server', 'app');

let pass = 0;
let fail = 0;
const failures = [];

function check(name, ok, detail = '') {
  if (ok) {
    pass += 1;
  } else {
    fail += 1;
    failures.push(`FAIL: ${name}${detail ? ` (${detail})` : ''}`);
  }
}

function read(p) {
  return fs.readFileSync(p, 'utf8');
}

function exists(p) {
  return fs.existsSync(p);
}

function listHtml(dir) {
  const out = [];
  if (!exists(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) out.push(...listHtml(p));
    else if (ent.name.endsWith('.html')) out.push(p);
  }
  return out;
}

function visible(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ');
}

if (!exists(appDir)) {
  console.error('No .next/server/app. Run npm run build first.');
  process.exit(1);
}

const allHtml = listHtml(appDir);
const sitemap = exists(path.join(appDir, 'sitemap.xml.body'))
  ? read(path.join(appDir, 'sitemap.xml.body'))
  : exists(path.join(appDir, 'sitemap.xml'))
    ? read(path.join(appDir, 'sitemap.xml'))
    : '';

// --- /nyc ---
const nycFile = path.join(appDir, 'nyc.html');
check('/nyc is built', exists(nycFile));
if (exists(nycFile)) {
  const nyc = read(nycFile);
  const text = visible(nyc);
  check('/nyc has one H1', (nyc.match(/<h1\b/g) || []).length === 1);
  check('/nyc canonical', nyc.includes('rel="canonical" href="https://www.dogrunnearme.com/nyc"'));
  check('/nyc lists borough links', /href="\/nyc\/manhattan"/.test(nyc) && /href="\/nyc\/brooklyn"/.test(nyc));
  check('/nyc lists park links', (nyc.match(/href="\/park\/[^"]+"/g) || []).length >= 10);
  check('/nyc has JSON-LD', nyc.includes('application/ld+json'));
  check('/nyc breadcrumbs', /Home/.test(text) && /NYC/.test(text));
}
check('/nyc is in the sitemap', sitemap.includes('https://www.dogrunnearme.com/nyc'));

// --- /advertise tiers + mailto ---
const advFile = path.join(appDir, 'advertise.html');
check('/advertise is built', exists(advFile));
if (exists(advFile)) {
  const adv = read(advFile);
  const advText = visible(adv);
  check('/advertise has Town Spotlight $99/mo', /Town Spotlight/.test(advText) && /\$99\/mo/.test(advText));
  check('/advertise has Featured Partner $149/mo', /Featured Partner/.test(advText) && /\$149\/mo/.test(advText));
  check('/advertise has Exclusive Town Sponsor $199/mo', /Exclusive Town Sponsor/.test(advText) && /\$199\/mo/.test(advText));
  check('/advertise has mailto:hello@dogrunnearme.com', /mailto:hello@dogrunnearme\.com/.test(adv));
  check('/advertise form knows Formspree is not configured', /data-formspree-configured="no"/.test(adv));
  check('/advertise form uses mailto mode', /data-form-mode="mailto"/.test(adv));
  check('/advertise title present', /<title>/.test(adv));
}

// --- sponsor callouts on run + town pages ---
const bark = path.join(appDir, 'dog-runs/white-plains/bark-dog-park.html');
const scarsdale = path.join(appDir, 'westchester/scarsdale.html');
for (const [label, file] of [
  ['run page', bark],
  ['town page', scarsdale],
]) {
  check(`${label} exists for callout check`, exists(file));
  if (exists(file)) {
    const html = read(file);
    check(`${label} has sponsor callout`, /data-sponsor-callout/.test(html) && /Sponsor this page/.test(html) && /href="\/advertise"/.test(html));
  }
}

// --- no Safety rating / placeholder review text ---
const banned = [
  /Safety rating/i,
  /Minimum Safety Rating/i,
  /Safety:\s*\d/i,
  /Safety\s+\d+(\.\d+)?\/5/,
  /Loved by NYC dog owners!/,
  /Great space for my golden retriever/,
  /Convenient location in the Village/,
];
for (const file of allHtml) {
  const html = read(file);
  const rel = path.relative(appDir, file);
  for (const re of banned) {
    check(`no "${re}" in ${rel}`, !re.test(html));
  }
}

// --- no Google static maps ---
for (const file of allHtml) {
  const html = read(file);
  const rel = path.relative(appDir, file);
  check(`no maps.googleapis.com/staticmap in ${rel}`, !/maps\.googleapis\.com\/maps\/api\/staticmap/.test(html));
}

// --- no em/en dashes or emoji in rendered HTML (allow official hyphenated place names) ---
const emEn = /[\u2013\u2014]|&mdash;|&ndash;/;
const emoji = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
const placeOk = /Croton-on-Hudson|Hastings-on-Hudson/;
for (const file of allHtml) {
  const text = visible(read(file));
  const rel = path.relative(appDir, file);
  check(`no em/en dashes in ${rel}`, !emEn.test(text));
  check(`no emoji in ${rel}`, !emoji.test(text.replace(/©/g, '')));
  // Hyphen as a spaced dash: "word - word". Official hyphenated place names do not match this pattern.
  const spacedDash = text.match(/[A-Za-z0-9] - [A-Za-z]/g) || [];
  check(`no hyphen-as-dash in ${rel}`, spacedDash.length === 0, spacedDash.slice(0, 3).join(' | '));
}

// --- unused components gone ---
check('RunIllustration.tsx is gone', !exists(path.join(root, 'src/components/westchester/RunIllustration.tsx')));
check('NavBar.tsx is gone', !exists(path.join(root, 'src/components/NavBar.tsx')));

// --- guide hours copy ---
const guide = path.join(appDir, 'westchester/best-dog-runs.html');
check('best guide is built', exists(guide));
if (exists(guide)) {
  const g = read(guide);
  check('guide HTML does not contain "is listed as park hours by"', !/is listed as park hours by/i.test(g));
}

console.log(`\n${pass} passed, ${fail} failed`);
if (fail) {
  console.log(failures.join('\n'));
  process.exit(1);
}
console.log('ALL M5 CHECKS PASSED');
