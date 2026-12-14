// M4 done tests: SEO, sitemap and the Best Dog Runs guide.
// Run after `npm run build`: node scripts/verify-m4.mjs   (add --list to print every title and description)
//
// Reads the prerendered HTML in .next/server/app and checks, for every page:
//   unique title of 50 to 60 characters, unique meta description of 150 to 160 characters, exactly one H1,
//   a canonical on https://www.dogrunnearme.com that matches the route, Open Graph and Twitter tags with the
//   share image, JSON-LD that parses, BreadcrumbList on every inner page, and no dashes or emoji in head text.
// Then: sitemap URL count equals the built page count (and the two sets match), robots.txt points to the
// sitemap, /llms.txt exists and only links to real pages, run page schema (Park or Place, never DogPark,
// AggregateRating only with a real rating), town FAQs (FAQPage only where visible, answers 40 to 80 words),
// and the Best Dog Runs ranking recomputed straight from the JSON.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const appDir = path.join(root, '.next/server/app');
const SITE = 'https://www.dogrunnearme.com';
const LIST = process.argv.includes('--list');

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

const readJson = (p) => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'));
const slugify = (s) =>
  s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

function walk(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');

const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`));
  return m ? decode(m[1]) : null;
};
const metaTags = (html) => html.match(/<meta\b[^>]*>/g) || [];
const metaContent = (html, key, value) => {
  const tag = metaTags(html).find((t) => attr(t, key) === value);
  return tag ? attr(tag, 'content') : null;
};
const visibleText = (html) =>
  decode(
    (html.match(/<body\b[\s\S]*<\/body>/i)?.[0] || html)
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<[^>]+>/g, ' '),
  )
    .replace(/\s+/g, ' ')
    .trim();
const words = (s) => s.trim().split(/\s+/).filter(Boolean).length;

// Built from char codes so this file holds no dash characters.
const EN = String.fromCharCode(0x2013);
const EM = String.fromCharCode(0x2014);
const DASHES = new RegExp(`[${EN}${EM}]`);
// Copyright, registered, and trademark signs are not emoji for our copy rules.
const EMOJI = /(?![©®™])\p{Extended_Pictographic}/u;

// ---------------------------------------------------------------------------------------------------
// Data (read straight from the JSON, not from src, so the checks are independent of the code under test)
// ---------------------------------------------------------------------------------------------------
const runs = readJson('data/westchester/westchester_dog_runs.json').dog_runs.map((r) => ({
  ...r,
  path: `/dog-runs/${slugify(r.town)}/${slugify(r.name)}`,
}));
const towns = readJson('data/westchester/towns.json').towns;
const recommendable = (r) => r.status === 'open' || r.status === 'seasonal_currently_open';
const showable = (r) => r.google_rating != null && r.google_review_count != null && !/confirm/i.test(r.rating_notes || '');

// ---------------------------------------------------------------------------------------------------
// Pages
// ---------------------------------------------------------------------------------------------------
const files = walk(appDir).filter((f) => !/(^|\/)_(not-found|global-error)/.test(path.relative(appDir, f)));
const routeOf = (f) => {
  const rel = path.relative(appDir, f).replace(/\.html$/, '');
  return rel === 'index' ? '/' : `/${rel}`;
};
const pages = files.map((f) => ({ route: routeOf(f), html: fs.readFileSync(f, 'utf8') })).sort((a, b) => a.route.localeCompare(b.route));
check('built pages found', pages.length > 100, String(pages.length));

const titles = new Map();
const descs = new Map();
const ldByRoute = new Map();

for (const { route, html } of pages) {
  const head = html.match(/<head\b[\s\S]*?<\/head>/i)?.[0] || '';

  // Title
  const titleTags = head.match(/<title\b[^>]*>[\s\S]*?<\/title>/g) || [];
  check(`${route} has exactly one <title>`, titleTags.length === 1, String(titleTags.length));
  const title = titleTags[0] ? decode(titleTags[0].replace(/<[^>]+>/g, '')).trim() : '';
  check(`${route} title is 50 to 60 characters`, title.length >= 50 && title.length <= 60, `${title.length}: ${title}`);
  if (titles.has(title)) check(`${route} title is unique`, false, `same as ${titles.get(title)}: ${title}`);
  else titles.set(title, route);

  // Description
  const descTags = metaTags(head).filter((t) => attr(t, 'name') === 'description');
  check(`${route} has exactly one meta description`, descTags.length === 1, String(descTags.length));
  const desc = descTags[0] ? attr(descTags[0], 'content') || '' : '';
  check(`${route} description is 150 to 160 characters`, desc.length >= 150 && desc.length <= 160, `${desc.length}: ${desc}`);
  if (descs.has(desc)) check(`${route} description is unique`, false, `same as ${descs.get(desc)}`);
  else descs.set(desc, route);

  if (LIST) console.log(`${route}\n  T ${title.length} ${title}\n  D ${desc.length} ${desc}`);

  // No filler that repeats itself: no two sentences in a description share most of their words.
  const sentences = desc.split(/(?<=\.)\s+/).map((s) => new Set(s.toLowerCase().replace(/[^a-z0-9 ]/g, '').split(/\s+/).filter((w) => w.length > 2)));
  let repeated = '';
  for (let i = 0; i < sentences.length; i += 1) {
    for (let j = i + 1; j < sentences.length; j += 1) {
      const a = sentences[i];
      const b = sentences[j];
      const shared = [...a].filter((w) => b.has(w)).length;
      if (shared >= 3 && shared / Math.min(a.size, b.size) > 0.6) repeated = desc;
    }
  }
  check(`${route} description does not repeat itself`, !repeated, repeated);

  // H1
  const h1s = html.match(/<h1\b/g) || [];
  check(`${route} has exactly one H1`, h1s.length === 1, String(h1s.length));

  // Heading order inside <main>: starts at H1 and never skips a level going down (H2 then H4 fails)
  const mainHtml = (html.match(/<main\b[\s\S]*<\/main>/) || [''])[0];
  const levels = [...mainHtml.matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
  const skip = levels.findIndex((l, i) => (i === 0 ? l !== 1 : l > levels[i - 1] + 1));
  check(`${route} heading levels are in order`, skip === -1, levels.join(' '));

  // Canonical
  const canon = (head.match(/<link\b[^>]*rel="canonical"[^>]*>/g) || []).map((t) => attr(t, 'href'));
  const expected = route === '/' ? SITE : `${SITE}${route}`;
  check(`${route} has one canonical`, canon.length === 1, String(canon.length));
  check(`${route} canonical matches the route on www`, canon[0] === expected || canon[0] === `${expected}/`, String(canon[0]));

  // Open Graph and Twitter
  for (const [k, v] of [
    ['property', 'og:title'],
    ['property', 'og:description'],
    ['property', 'og:url'],
    ['property', 'og:type'],
    ['property', 'og:image'],
    ['name', 'twitter:card'],
    ['name', 'twitter:title'],
    ['name', 'twitter:description'],
    ['name', 'twitter:image'],
  ]) {
    check(`${route} has ${v}`, Boolean(metaContent(head, k, v)));
  }
  check(`${route} og:title equals the title`, metaContent(head, 'property', 'og:title') === title);
  check(`${route} og:url equals the canonical`, metaContent(head, 'property', 'og:url') === canon[0]);
  const ogImage = metaContent(head, 'property', 'og:image') || '';
  check(`${route} og:image is the branded card on www`, ogImage.startsWith(`${SITE}/opengraph-image`), ogImage);

  // No dashes, emoji or exclamation points in head text
  const headText = [title, desc, metaContent(head, 'property', 'og:image:alt') || ''].join(' ');
  check(`${route} head text has no dash characters`, !DASHES.test(headText), headText);
  check(`${route} head text has no emoji`, !EMOJI.test(headText));
  check(`${route} title and description have no exclamation point`, !/!/.test(`${title} ${desc}`));

  // JSON-LD
  const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  check(`${route} has JSON-LD`, blocks.length > 0);
  const parsed = [];
  for (const b of blocks) {
    try {
      const j = JSON.parse(b);
      parsed.push(j);
      check(`${route} JSON-LD has @context and @type`, j['@context'] === 'https://schema.org' && typeof j['@type'] === 'string', b.slice(0, 80));
    } catch (e) {
      check(`${route} JSON-LD parses`, false, String(e.message));
    }
  }
  ldByRoute.set(route, parsed);
  const ldText = JSON.stringify(parsed);
  check(`${route} JSON-LD uses no DogPark type`, !/"@type":"DogPark"/.test(ldText));
  check(`${route} JSON-LD text has no em or en dashes`, !DASHES.test(ldText));
  check(`${route} JSON-LD URLs use the www domain`, !/https?:\/\/dogrunnearme\.com/.test(ldText) && !/http:\/\/www\.dogrunnearme/.test(ldText));

  // Breadcrumbs on inner pages: visible and in schema, with the same names
  if (route !== '/') {
    const crumbs = parsed.filter((j) => j['@type'] === 'BreadcrumbList');
    check(`${route} has BreadcrumbList JSON-LD`, crumbs.length === 1, String(crumbs.length));
    check(`${route} has visible breadcrumbs`, /<nav aria-label="Breadcrumb"/.test(html));
    if (crumbs[0]) {
      const items = crumbs[0].itemListElement || [];
      check(`${route} breadcrumb starts at Home`, items[0]?.name === 'Home' && items[0]?.item === `${SITE}/`);
      const last = items[items.length - 1];
      check(`${route} last breadcrumb points at this page`, last?.item === expected, String(last?.item));
      const navHtml = html.match(/<nav aria-label="Breadcrumb"[\s\S]*?<\/nav>/)?.[0] || '';
      const navText = visibleText(navHtml);
      check(`${route} breadcrumb schema matches the visible crumbs`, items.every((it) => navText.includes(it.name)), navText);
    }
  }

  // FAQPage only where the questions and answers are visible
  const faqs = parsed.filter((j) => j['@type'] === 'FAQPage');
  if (faqs.length) {
    const text = visibleText(html);
    for (const f of faqs) {
      for (const q of f.mainEntity || []) {
        check(`${route} FAQ question is visible: ${q.name}`, text.includes(q.name));
        check(`${route} FAQ answer is visible: ${q.name}`, text.includes(q.acceptedAnswer?.text || '\u0000'));
      }
    }
  }
}

// ---------------------------------------------------------------------------------------------------
// Sitemap, robots, llms.txt, share image
// ---------------------------------------------------------------------------------------------------
const body = (name) => {
  const p = path.join(appDir, `${name}.body`);
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null;
};

const sitemap = body('sitemap.xml') || '';
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const builtUrls = pages.map((p) => (p.route === '/' ? `${SITE}/` : `${SITE}${p.route}`));
check('sitemap URL count equals the built page count', locs.length === pages.length, `${locs.length} in sitemap, ${pages.length} built`);
check('sitemap has no duplicate URLs', new Set(locs).size === locs.length);
const missingFromSitemap = builtUrls.filter((u) => !locs.includes(u));
const notBuilt = locs.filter((u) => !builtUrls.includes(u));
check('every built page is in the sitemap', missingFromSitemap.length === 0, missingFromSitemap.join(', '));
check('every sitemap URL is a built page (nothing that 404s)', notBuilt.length === 0, notBuilt.join(', '));
check('every sitemap URL is on https://www.dogrunnearme.com', locs.every((u) => u.startsWith(`${SITE}/`)));
for (const r of runs) check(`sitemap has run page ${r.path}`, locs.includes(`${SITE}${r.path}`));
for (const t of towns) check(`sitemap has town page /westchester/${t.slug}`, locs.includes(`${SITE}/westchester/${t.slug}`));
for (const p of ['/', '/westchester', '/westchester/best-dog-runs', '/advertise', '/nyc', '/parks', '/trails', '/swimming', '/questions', '/faq', '/dog-rules']) {
  check(`sitemap has ${p}`, locs.includes(p === '/' ? `${SITE}/` : `${SITE}${p}`));
}

const robots = body('robots.txt') || '';
check('robots.txt allows every page', /User-Agent: \*\s*\nAllow: \//i.test(robots) && !/Disallow: \/\s*$/m.test(robots), robots);
check('robots.txt points to the sitemap', robots.includes(`Sitemap: ${SITE}/sitemap.xml`));

const llms = body('llms.txt');
check('/llms.txt is built', Boolean(llms));
check('/llm.txt is not used', !fs.existsSync(path.join(appDir, 'llm.txt.body')));
if (llms) {
  check('/llms.txt starts with the site name heading', llms.startsWith('# DogRunNearMe'));
  check('/llms.txt has a summary line', /\n> \S/.test(llms));
  check('/llms.txt has no dash characters', !DASHES.test(llms));
  check('/llms.txt has no emoji', !EMOJI.test(llms));
  const links = [...llms.matchAll(/\]\((https?:[^)]+)\)/g)].map((m) => m[1]);
  check('/llms.txt links to pages', links.length > 30, String(links.length));
  const bad = links.filter((u) => u !== `${SITE}/sitemap.xml` && !locs.includes(u) && !(u === SITE && locs.includes(`${SITE}/`)));
  check('/llms.txt links only to real pages', bad.length === 0, bad.join(', '));
  const uncertain = runs.filter((r) => r.status === 'uncertain');
  for (const r of uncertain) check(`/llms.txt does not list ${r.name} as a run`, !llms.includes(`(${SITE}${r.path})`));
}

check('share image is built', Boolean(fs.existsSync(path.join(appDir, 'opengraph-image.body'))));
const ogMetaPath = path.join(appDir, 'opengraph-image.meta');
const ogMeta = fs.existsSync(ogMetaPath) ? fs.readFileSync(ogMetaPath, 'utf8') : '';
check('share image is a PNG', /image\/png/.test(ogMeta));
const ogSrc = fs.readFileSync(path.join(root, 'src/app/opengraph-image.tsx'), 'utf8');
check('share image uses no photo', !/<img\b|src=|\.jpe?g|\.png'|\.webp/.test(ogSrc));
for (const hex of ['#123524', '#24573F', '#F4B63F', '#FBF8F1']) check(`share image uses DESIGN.md color ${hex}`, ogSrc.includes(hex));

// ---------------------------------------------------------------------------------------------------
// Page specific checks
// ---------------------------------------------------------------------------------------------------
const page = (route) => pages.find((p) => p.route === route);
const titleOf = (route) => {
  const p = page(route);
  return p ? decode((p.html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/) || [])[1] || '') : '';
};

// Homepage
const home = page('/');
check('homepage title targets dog runs near me in Westchester', titleOf('/') === 'Dog Runs Near Me in Westchester County, NY | DogRunNearMe', titleOf('/'));
check('homepage H1 stays "Find the best dog run near you"', /<h1\b[^>]*>[\s\S]*?Find[\s\S]*?the[\s\S]*?best[\s\S]*?dog[\s\S]*?run[\s\S]*?near[\s\S]*?you[\s\S]*?<\/h1>/.test(home?.html || ''));
check('homepage links to the best dog runs guide', (home?.html || '').includes('href="/westchester/best-dog-runs"'));

// Run pages
for (const r of runs) {
  const p = page(r.path);
  check(`run page built: ${r.path}`, Boolean(p));
  if (!p) continue;
  const t = titleOf(r.path);
  check(`run title names the town: ${r.path}`, t.includes(r.town), t);
  const d = metaContent(p.html, 'name', 'description') || '';
  const realFee = /non-?resident fee/i.test(r.permit_cost) || /\$\s*(?!0+(?:\.0+)?\b)\d/.test(r.permit_cost);
  if (/Permit fees listed/.test(d)) check(`run description claims a fee only when the data has one: ${r.path}`, realFee, r.permit_cost);
  if (/No permit fee listed/.test(d)) check(`run description says free only when the data has no fee: ${r.path}`, !realFee, r.permit_cost);
  check(`run description has no broken hours phrase: ${r.path}`, !/Open (closes|town|listed|exact)/i.test(d), d);
  const ld = ldByRoute.get(r.path) || [];
  const place = ld.find((j) => ['Park', 'Beach', 'Place'].includes(j['@type']));
  check(`run page has Park, Beach or Place JSON-LD: ${r.path}`, Boolean(place));
  if (!place) continue;
  check(`run JSON-LD url is the canonical: ${r.path}`, place.url === `${SITE}${r.path}`);
  check(`run JSON-LD geo matches the data: ${r.path}`, place.geo?.latitude === r.latitude && place.geo?.longitude === r.longitude);
  check(`run JSON-LD has a postal address: ${r.path}`, place.address?.['@type'] === 'PostalAddress' && Boolean(place.address?.streetAddress));
  check(`run JSON-LD has no openingHours from guesses: ${r.path}`, place.openingHours === undefined);
  const shouldRate = recommendable(r) && showable(r);
  if (shouldRate) {
    check(`run JSON-LD has no third party AggregateRating: ${r.path}`, place.aggregateRating === undefined);
    check(`run page shows the rating it marks up: ${r.path}`, visibleText(p.html).includes(`${r.google_rating.toFixed(1)} out of 5 from ${r.google_review_count} reviews`));
  } else {
    check(`run JSON-LD has no AggregateRating without a real rating: ${r.path}`, place.aggregateRating === undefined);
  }
  if (r.status === 'uncertain') {
    check(`${r.name} is typed Place, not a park`, place['@type'] === 'Place' && place.additionalType === undefined);
  }
  if (r.status === 'closed') check(`${r.name} JSON-LD says closed`, /closed/i.test(place.description || ''));
}

// Town pages
for (const t of towns) {
  const route = `/westchester/${t.slug}`;
  const p = page(route);
  check(`town page built: ${route}`, Boolean(p));
  if (!p) continue;
  const usable = runs.filter((r) => r.town === t.name && recommendable(r));
  const title = titleOf(route);
  if (usable.length) check(`town title targets "Dog Runs in ${t.name}, NY"`, title.startsWith(`Dog Runs in ${t.name}, NY`), title);
  else check(`town title targets the nearest runs to ${t.name}`, title.startsWith(`Nearest Dog Runs to ${t.name}`), title);
  const ld = ldByRoute.get(route) || [];
  const list = ld.find((j) => j['@type'] === 'ItemList');
  check(`town page has ItemList JSON-LD: ${route}`, Boolean(list) && list.itemListElement.length > 0);
  if (list && usable.length) {
    const urls = list.itemListElement.map((i) => i.url).sort();
    check(`town ItemList is the open runs in ${t.name}`, JSON.stringify(urls) === JSON.stringify(usable.map((r) => `${SITE}${r.path}`).sort()));
  }
  if (list) {
    const listed = new Set(list.itemListElement.map((i) => i.url));
    for (const r of runs.filter((x) => !recommendable(x))) check(`town ItemList ${route} leaves out ${r.name}`, !listed.has(`${SITE}${r.path}`));
  }
  const faq = ld.find((j) => j['@type'] === 'FAQPage');
  check(`town page has a FAQ: ${route}`, Boolean(faq) && faq.mainEntity.length > 0);
  if (faq) {
    for (const q of faq.mainEntity) {
      const a = q.acceptedAnswer.text;
      const w = words(a);
      check(`town FAQ answer is 40 to 80 words: ${route} "${q.name}"`, w >= 40 && w <= 80, `${w} words: ${a}`);
      check(`town FAQ question names the place: ${route} "${q.name}"`, q.name.includes(t.name));
      check(`town FAQ answer names a place: ${route} "${q.name}"`, a.includes(t.name) || runs.some((r) => a.includes(r.name.replace(/([A-Za-z])-(?=[A-Za-z])/g, '$1 '))));
      check(`town FAQ has no "Not listed" filler: ${route} "${q.name}"`, !/not listed\./i.test(a));
      check(`town FAQ never quotes hedged hours: ${route} "${q.name}"`, !/(not found|secondary|listed as)[^.]*\./i.test(a) || !/hours/i.test(q.name), a);
      check(`town FAQ never answers from secondary sources: ${route} "${q.name}"`, !/secondary/i.test(a), a);
      check(`town FAQ body copy has no hyphenated run names: ${route} "${q.name}"`, !/Off-Leash|off-leash/.test(a), a);
      const sent = a.split(/(?<=\.)\s+(?=[A-Z])/);
      check(`town FAQ answer repeats no sentence: ${route} "${q.name}"`, new Set(sent).size === sent.length, a);
      check(`town FAQ never calls Larchmont an off leash run: ${route}`, !/Larchmont Dog Beach[^.]*\boff leash (run|area|dog run)\b(?! we)/i.test(a) || /must be leashed/.test(a));
    }
  }
}

// Best Dog Runs guide
const bestRoute = '/westchester/best-dog-runs';
const best = page(bestRoute);
check('best dog runs guide is built', Boolean(best));
if (best) {
  const expectedOrder = runs
    .filter((r) => r.status === 'open' && showable(r))
    .sort((a, b) => b.google_review_count - a.google_review_count || b.google_rating - a.google_rating || a.name.localeCompare(b.name))
    .map((r) => `${SITE}${r.path}`);
  const list = (ldByRoute.get(bestRoute) || []).find((j) => j['@type'] === 'ItemList');
  const order = list ? list.itemListElement.map((i) => i.url) : [];
  check('best guide ranks only open runs with a Google rating, most reviewed first', JSON.stringify(order) === JSON.stringify(expectedOrder), `${order.length} vs ${expectedOrder.length}`);
  for (const r of runs.filter((x) => x.status !== 'open')) check(`best guide does not rank ${r.name}`, !order.includes(`${SITE}${r.path}`));
  const text = visibleText(best.html);
  check('best guide explains the method', /How we rank:/.test(text));
  check('best guide has the empty sponsor card', /data-sponsor-block="empty"/.test(best.html) && text.includes('Your business here'));
  check('best guide uses photo cards', (best.html.match(/<article\b/g) || []).length === expectedOrder.length);
  check('best guide shows the illustrative caption on its scene', text.includes('Illustrative photo'));
  check('best guide uses icon tiles', /icon-tile/.test(best.html));
  check('best guide H1 has the keyword', /<h1\b[^>]*>[^<]*Best Dog Parks[^<]*Westchester/.test(best.html));
  check('best guide has a FAQPage', (ldByRoute.get(bestRoute) || []).some((j) => j['@type'] === 'FAQPage'));
  for (const r of runs.filter((x) => x.status === 'open' && showable(x))) {
    check(`best guide shows ${r.name}'s real rating`, text.includes(r.google_rating.toFixed(1)) && text.includes(`${r.google_review_count} Google reviews`));
  }
  const larch = runs.find((r) => r.status === 'uncertain');
  if (larch) check('best guide does not link the unconfirmed Larchmont listing', !best.html.includes(`href="${larch.path}"`));
  const bronx = runs.find((r) => r.status === 'closed');
  if (bronx) check('best guide does not link the closed run', !best.html.includes(`href="${bronx.path}"`));
}

// Internal linking: the guide is linked from the hub, every town page, every run page, the header and footer.
check('hub links to the guide', (page('/westchester')?.html || '').includes('href="/westchester/best-dog-runs"'));
for (const t of towns) check(`town page links to the guide: ${t.slug}`, (page(`/westchester/${t.slug}`)?.html || '').includes('href="/westchester/best-dog-runs"'));
for (const r of runs) check(`run page links to the guide: ${r.path}`, (page(r.path)?.html || '').includes('href="/westchester/best-dog-runs"'));

// NYC pages keep working
for (const route of ['/nyc', '/parks', '/park/central-park-dog-run','/park/prospect-park-dog-run/dog-beach', '/nyc/manhattan', '/nyc/brooklyn', '/trails', '/swimming', '/questions', '/faq', '/dog-rules']) {
  check(`NYC page still builds: ${route}`, Boolean(page(route)));
}
check('NYC park pages use Park JSON-LD', pages.filter((p) => /^\/park\/[^/]+$/.test(p.route)).every((p) => (ldByRoute.get(p.route) || []).some((j) => j['@type'] === 'Park')));
check('/parks serves its H1 and park links without JavaScript', /<h1\b/.test(page('/parks')?.html || '') && (page('/parks')?.html.match(/href="\/park\/[^"]+"/g) || []).length >= 10);
check('NYC park pages have no Westchester scenes', pages.filter((p) => p.route.startsWith('/park/')).every((p) => !p.html.includes('/images/westchester/')));

// ---------------------------------------------------------------------------------------------------
console.log(`\nM4 verify: ${pass} passed, ${fail} failed (${pages.length} pages, ${locs.length} sitemap URLs)`);
if (fail) {
  console.log('\nFailures:');
  for (const f of failures.slice(0, 200)) console.log(`  FAIL ${f}`);
  if (failures.length > 200) console.log(`  ...and ${failures.length - 200} more`);
  process.exit(1);
}
console.log('ALL CHECKS PASSED');
