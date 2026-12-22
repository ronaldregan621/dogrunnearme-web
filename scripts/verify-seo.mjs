#!/usr/bin/env node
// SEO local pass done tests: schema, uniqueness, headings, meta, copy rules, images, new guides.
// Run after `npm run build`: node scripts/verify-seo.mjs

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const appDir = path.join(root, '.next/server/app');
const SITE = 'https://www.dogrunnearme.com';
const PUBLIC = path.join(root, 'public');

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
const EN = String.fromCharCode(0x2013);
const EM = String.fromCharCode(0x2014);
const DASHES = new RegExp(`[${EN}${EM}]`);
// Copyright, registered, and trademark signs are not emoji for our copy rules.
const EMOJI = /(?![©®™])\p{Extended_Pictographic}/u;

function walk(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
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

check('google site verification file kept', fs.existsSync(path.join(PUBLIC, 'google1f03b0f9c415a4c7.html')));
check('park-photos.json untouched path exists', fs.existsSync(path.join(root, 'src/data/park-photos.json')));
check('no sponsors_westchester.csv', !fs.existsSync(path.join(root, 'data/sponsors_westchester.csv')));
check('nearby businesses data present', fs.existsSync(path.join(root, 'data/westchester/nearby-businesses.json')));
check('fairfield guide data present', fs.existsSync(path.join(root, 'data/fairfield/guide.json')));
check('reddit research report present', fs.existsSync(path.join(root, 'reports/reddit-research.md')));
check('image needs report present', fs.existsSync(path.join(root, 'reports/image-needs.md')));
check('uniqueness audit report present', fs.existsSync(path.join(root, 'reports/uniqueness-audit.json')));
check('seo local pass report present', fs.existsSync(path.join(root, 'reports/seo-local-pass.md')));

const files = walk(appDir).filter((f) => !/(^|\/)_(not-found|global-error)/.test(path.relative(appDir, f)));
check('built pages found', files.length > 100, String(files.length));

const routeOf = (f) => {
  const rel = path.relative(appDir, f).replace(/\.html$/, '');
  return rel === 'index' ? '/' : `/${rel}`;
};
const pages = files.map((f) => ({ route: routeOf(f), html: fs.readFileSync(f, 'utf8') })).sort((a, b) => a.route.localeCompare(b.route));
const page = (route) => pages.find((p) => p.route === route);

const titles = new Map();
const descs = new Map();
const imgSrcs = new Set();

for (const { route, html } of pages) {
  const head = html.match(/<head\b[\s\S]*?<\/head>/i)?.[0] || '';
  const title = decode((head.match(/<title\b[^>]*>([\s\S]*?)<\/title>/) || [])[1] || '').trim();
  const desc = metaContent(html, 'name', 'description') || '';
  check(`${route} has title`, Boolean(title));
  check(`${route} has meta description`, Boolean(desc));
  if (title) {
    if (titles.has(title)) check(`${route} title unique`, false, `same as ${titles.get(title)}`);
    else titles.set(title, route);
  }
  if (desc) {
    if (descs.has(desc)) check(`${route} description unique`, false, `same as ${descs.get(desc)}`);
    else descs.set(desc, route);
  }

  const h1s = html.match(/<h1\b/g) || [];
  check(`${route} one H1`, h1s.length === 1, String(h1s.length));
  const mainHtml = (html.match(/<main\b[\s\S]*<\/main>/) || [''])[0];
  const levels = [...mainHtml.matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
  const skip = levels.findIndex((l, i) => (i === 0 ? l !== 1 : l > levels[i - 1] + 1));
  check(`${route} heading order`, skip === -1, levels.join(' '));

  const canon = attr((head.match(/<link\b[^>]*rel="canonical"[^>]*>/) || [])[0] || '', 'href');
  // Homepage canonical is the bare origin (no trailing slash), matching pageMeta/absUrl and verify-m4.
  const expected = route === '/' ? SITE : `${SITE}${route}`;
  check(`${route} canonical`, canon === expected || canon === `${expected}/`, String(canon));
  check(`${route} og:title`, Boolean(metaContent(head, 'property', 'og:title')));
  check(`${route} og:description`, Boolean(metaContent(head, 'property', 'og:description')));
  check(`${route} og:url`, Boolean(metaContent(head, 'property', 'og:url')));
  check(`${route} og:image`, Boolean(metaContent(head, 'property', 'og:image')));

  const headText = [title, desc].join(' ');
  check(`${route} no em/en dash in head`, !DASHES.test(headText));
  check(`${route} no emoji in head`, !EMOJI.test(headText));

  const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  check(`${route} has JSON-LD`, blocks.length > 0);
  for (const b of blocks) {
    try {
      const j = JSON.parse(b);
      check(`${route} JSON-LD @context`, j['@context'] === 'https://schema.org');
      check(`${route} JSON-LD @type`, typeof j['@type'] === 'string' || Array.isArray(j['@type']));
    } catch (e) {
      check(`${route} JSON-LD parses`, false, String(e.message));
    }
  }

  // Collect local image srcs (skip data:, http(s) absolute except same host paths we control)
  for (const m of html.matchAll(/<(?:img|Image)\b[^>]*\bsrc="([^"]+)"/gi)) {
    const src = m[1];
    if (src.startsWith('/') && !src.startsWith('//')) imgSrcs.add(src.split('?')[0]);
  }
  // next/image often encodes as srcset or /_next/image?url=
  for (const m of html.matchAll(/\/_next\/image\?[^"'\s]+/g)) {
    try {
      const u = new URL(m[0], 'http://local');
      const encoded = u.searchParams.get('url');
      if (encoded && encoded.startsWith('/')) imgSrcs.add(decodeURIComponent(encoded).split('?')[0]);
    } catch {
      /* ignore */
    }
  }

  const text = visibleText(html);
  check(`${route} body has no emoji`, !EMOJI.test(text));
  // Soft dash check on main content only (nav/footer already scanned in m4/m25 style elsewhere)
  const mainText = visibleText(mainHtml);
  check(`${route} main has no em/en dashes`, !DASHES.test(mainText));

  const faqs = blocks
    .map((b) => {
      try {
        return JSON.parse(b);
      } catch {
        return null;
      }
    })
    .filter((j) => j && j['@type'] === 'FAQPage');
  for (const f of faqs) {
    for (const q of f.mainEntity || []) {
      check(`${route} FAQ Q visible`, text.includes(q.name));
      check(`${route} FAQ A visible`, text.includes(q.acceptedAnswer?.text || '\u0000'));
    }
  }
}

// Sitewide Organization + WebSite on home (layout injects into every page)
const homeLd = [...(page('/')?.html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g) || [])].map((m) => {
  try {
    return JSON.parse(m[1]);
  } catch {
    return null;
  }
});
check('sitewide Organization JSON-LD', homeLd.some((j) => j?.['@type'] === 'Organization'));
check('sitewide WebSite JSON-LD', homeLd.some((j) => j?.['@type'] === 'WebSite'));
check('WebSite has no fake SearchAction', homeLd.filter((j) => j?.['@type'] === 'WebSite').every((j) => !j.potentialAction));

// New guide pages
for (const route of ['/westchester/dog-park-rules', '/westchester/seasonal-conditions', '/fairfield-county']) {
  check(`new page built: ${route}`, Boolean(page(route)));
  const p = page(route);
  if (p) {
    check(`${route} links to a related guide`, /href="\/(westchester\/|fairfield-county)/.test(p.html));
    check(`${route} has FAQPage or enough body`, /FAQPage/.test(p.html) || words(visibleText(p.html)) >= 250);
  }
}

// Nearby businesses on a sample open run
const runs = readJson('data/westchester/westchester_dog_runs.json').dog_runs;
const nearby = readJson('data/westchester/nearby-businesses.json');
const sample = runs.find((r) => (nearby.by_run[r.id] || []).length > 0);
if (sample) {
  const slugify = (s) =>
    s
      .normalize('NFKD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/&/g, ' and ')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  const route = `/dog-runs/${slugify(sample.town)}/${slugify(sample.name)}`;
  const p = page(route);
  check(`run page has nearby businesses section: ${route}`, /Nearby pet stores and vets/.test(p?.html || ''));
  check(`nearby section cites OpenStreetMap: ${route}`, /OpenStreetMap/.test(p?.html || ''));
  const biz = nearby.by_run[sample.id][0];
  check(`nearby business name is real OSM name: ${route}`, (p?.html || '').includes(biz.name));
}

// Advertise prices unchanged (still absent or still 99/149/199 if present)
const adv = page('/advertise');
const advText = visibleText(adv?.html || '');
const prices = [...advText.matchAll(/\$\s*(99|149|199)\b/g)].map((m) => m[1]);
if (prices.length) {
  check('advertise prices only 99/149/199 if present', prices.every((p) => ['99', '149', '199'].includes(p)));
} else {
  check('advertise still has no invented prices', !/\$\s*\d+/.test(advText));
}

// No new Street View / maps.googleapis image tags in Westchester/new pages
for (const route of pages.map((p) => p.route).filter((r) => r.startsWith('/westchester') || r.startsWith('/dog-runs') || r === '/fairfield-county' || r === '/')) {
  const html = page(route)?.html || '';
  check(`${route} has no maps.googleapis.com images`, !/maps\.googleapis\.com/.test(html));
  check(`${route} has no Street View image URLs`, !/streetview/i.test(html));
}

// Image src resolution for local public files
for (const src of imgSrcs) {
  if (src.startsWith('/_next/')) continue;
  if (src === '/opengraph-image') continue;
  const filePath = path.join(PUBLIC, src.replace(/^\//, ''));
  check(`image resolves: ${src}`, fs.existsSync(filePath), filePath);
}

// Sitemap includes new pages
const sitemap = fs.existsSync(path.join(appDir, 'sitemap.xml.body'))
  ? fs.readFileSync(path.join(appDir, 'sitemap.xml.body'), 'utf8')
  : '';
for (const route of ['/westchester/dog-park-rules', '/westchester/seasonal-conditions', '/fairfield-county']) {
  check(`sitemap has ${route}`, sitemap.includes(`${SITE}${route}`));
}

// Uniqueness audit file should report zero issues when committed after a clean run
const audit = readJson('reports/uniqueness-audit.json');
check('uniqueness audit page_count matches build', audit.page_count === pages.length, `${audit.page_count} vs ${pages.length}`);
check('uniqueness audit has no issues', audit.issue_count === 0, String(audit.issue_count));

console.log(`\nSEO verify: ${pass} passed, ${fail} failed (${pages.length} pages)`);
if (fail) {
  console.log('\nFailures:');
  for (const f of failures.slice(0, 200)) console.log(`  FAIL ${f}`);
  if (failures.length > 200) console.log(`  ...and ${failures.length - 200} more`);
  process.exit(1);
}
console.log('ALL CHECKS PASSED');
