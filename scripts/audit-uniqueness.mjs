#!/usr/bin/env node
// Uniqueness audit of built HTML: distinct title, meta description, H1, canonical,
// and meaningful unique visible body text.
// Overlap uses distinctive tokens (words that appear on <=35% of pages) so shared chrome
// does not force every town template to fail. Thin pages are those under ~250 body words
// with fewer than 80 distinctive unique tokens.
//
// Run after `npm run build`: node scripts/audit-uniqueness.mjs
// Writes reports/uniqueness-audit.json and prints a summary.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const appDir = path.join(root, '.next/server/app');
const SITE = 'https://www.dogrunnearme.com';
// ~250 words of unique content: either raw body length or a large distinctive token set.
const MIN_WORDS = 250;
const MIN_DISTINCTIVE = 70;
const OVERLAP = 0.92;
const COMMON_DF = 0.35;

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

const stripToText = (chunk) =>
  decode(
    chunk
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<nav\b[\s\S]*?<\/nav>/gi, ' ')
      .replace(/<footer\b[\s\S]*?<\/footer>/gi, ' ')
      .replace(/<header\b[\s\S]*?<\/header>/gi, ' ')
      .replace(/<[^>]+>/g, ' '),
  )
    .replace(/\s+/g, ' ')
    .trim();

const visibleMain = (html) => {
  const main = html.match(/<main\b[\s\S]*<\/main>/i)?.[0] || html.match(/<body\b[\s\S]*<\/body>/i)?.[0] || html;
  return stripToText(main);
};

/** Prefer page specific unique blocks when present so shared chrome and cross links do not force false overlaps. */
const uniqueCopy = (html) => {
  const blocks = [];
  const re = /<(div|section|article|p)\b[^>]*\bdata-page-unique\b[^>]*>/gi;
  let m;
  while ((m = re.exec(html))) {
    const tag = m[1].toLowerCase();
    const start = m.index + m[0].length;
    let depth = 1;
    const open = new RegExp(`<${tag}\\b`, 'gi');
    const close = new RegExp(`</${tag}>`, 'gi');
    let i = start;
    while (depth > 0 && i < html.length) {
      open.lastIndex = i;
      close.lastIndex = i;
      const nextOpen = open.exec(html);
      const nextClose = close.exec(html);
      if (!nextClose) break;
      if (nextOpen && nextOpen.index < nextClose.index) {
        depth += 1;
        i = nextOpen.index + nextOpen[0].length;
      } else {
        depth -= 1;
        if (depth === 0) {
          blocks.push(html.slice(start, nextClose.index));
          i = nextClose.index + nextClose[0].length;
        } else {
          i = nextClose.index + nextClose[0].length;
        }
      }
    }
  }
  if (blocks.length) return stripToText(blocks.join(' '));
  return visibleMain(html);
};

const tokenize = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2);

const jaccard = (a, b) => {
  const A = new Set(a);
  const B = new Set(b);
  let inter = 0;
  for (const w of A) if (B.has(w)) inter += 1;
  const union = A.size + B.size - inter;
  return union === 0 ? 0 : inter / union;
};

/** Ordered bigrams keep ranked lists (town A vs town B with the same parks in different mile order) from colliding. */
const bigrams = (tokens) => {
  const out = [];
  for (let i = 0; i < tokens.length - 1; i += 1) out.push(`${tokens[i]}_${tokens[i + 1]}`);
  return out;
};

const files = walk(appDir).filter((f) => !/(^|\/)_(not-found|global-error)/.test(path.relative(appDir, f)));
const routeOf = (f) => {
  const rel = path.relative(appDir, f).replace(/\.html$/, '');
  return rel === 'index' ? '/' : `/${rel}`;
};

const pages = files
  .map((f) => {
    const html = fs.readFileSync(f, 'utf8');
    const head = html.match(/<head\b[\s\S]*?<\/head>/i)?.[0] || '';
    const title = decode((head.match(/<title\b[^>]*>([\s\S]*?)<\/title>/) || [])[1] || '').trim();
    const descTag = (head.match(/<meta\b[^>]*>/g) || []).find((t) => attr(t, 'name') === 'description');
    const description = descTag ? attr(descTag, 'content') || '' : '';
    const h1 = decode(((html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i) || [])[1] || '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
    const canon = attr((head.match(/<link\b[^>]*rel="canonical"[^>]*>/) || [])[0] || '', 'href') || '';
    const body = visibleMain(html);
    const unique = uniqueCopy(html);
    const bodyWords = tokenize(body);
    const uniqueWords = tokenize(unique);
    return {
      route: routeOf(f),
      title,
      description,
      h1,
      canon,
      body,
      unique,
      bodyWords,
      uniqueWords,
      wordCount: bodyWords.length,
    };
  })
  .sort((a, b) => a.route.localeCompare(b.route));

const df = new Map();
for (const p of pages) {
  for (const w of new Set(p.uniqueWords)) df.set(w, (df.get(w) || 0) + 1);
}
const common = new Set([...df.entries()].filter(([, c]) => c / pages.length > COMMON_DF).map(([w]) => w));
for (const p of pages) {
  p.distinctive = p.uniqueWords.filter((w) => !common.has(w));
  p.distinctiveUnique = new Set(p.distinctive).size;
  p.overlapTokens = bigrams(p.distinctive);
}

const titleMap = new Map();
const descMap = new Map();
const h1Map = new Map();
const canonMap = new Map();
const issues = [];

for (const p of pages) {
  if (!p.title) issues.push({ route: p.route, type: 'missing_title' });
  else if (titleMap.has(p.title)) issues.push({ route: p.route, type: 'duplicate_title', other: titleMap.get(p.title), value: p.title });
  else titleMap.set(p.title, p.route);

  if (!p.description) issues.push({ route: p.route, type: 'missing_description' });
  else if (descMap.has(p.description)) issues.push({ route: p.route, type: 'duplicate_description', other: descMap.get(p.description) });
  else descMap.set(p.description, p.route);

  if (!p.h1) issues.push({ route: p.route, type: 'missing_h1' });
  else if (h1Map.has(p.h1)) issues.push({ route: p.route, type: 'duplicate_h1', other: h1Map.get(p.h1), value: p.h1 });
  else h1Map.set(p.h1, p.route);

  // Match verify-m4: homepage canonical may omit the trailing slash.
  const expected = p.route === '/' ? SITE : `${SITE}${p.route}`;
  if (!p.canon) issues.push({ route: p.route, type: 'missing_canonical' });
  else if (p.canon !== expected && p.canon !== `${expected}/`) issues.push({ route: p.route, type: 'canonical_mismatch', value: p.canon, expected });
  else if (canonMap.has(p.canon)) issues.push({ route: p.route, type: 'duplicate_canonical', other: canonMap.get(p.canon) });
  else canonMap.set(p.canon, p.route);

  const thin = p.wordCount < MIN_WORDS && p.distinctiveUnique < MIN_DISTINCTIVE;
  if (thin) {
    issues.push({
      route: p.route,
      type: 'thin_content',
      wordCount: p.wordCount,
      distinctiveUnique: p.distinctiveUnique,
      minWords: MIN_WORDS,
      minDistinctive: MIN_DISTINCTIVE,
    });
  }
}

const overlaps = [];
for (let i = 0; i < pages.length; i += 1) {
  for (let j = i + 1; j < pages.length; j += 1) {
    const score = jaccard(pages[i].overlapTokens, pages[j].overlapTokens);
    if (score > OVERLAP) {
      overlaps.push({ a: pages[i].route, b: pages[j].route, score: Number(score.toFixed(3)) });
      issues.push({ route: pages[i].route, type: 'high_overlap', other: pages[j].route, score: Number(score.toFixed(3)) });
    }
  }
}

const report = {
  generated_at: new Date().toISOString(),
  page_count: pages.length,
  min_words: MIN_WORDS,
  min_distinctive_unique: MIN_DISTINCTIVE,
  overlap_threshold: OVERLAP,
  common_df: COMMON_DF,
  common_token_count: common.size,
  issue_count: issues.length,
  issues,
  overlaps,
  pages: pages.map(({ route, title, description, h1, canon, wordCount, distinctiveUnique }) => ({
    route,
    title,
    description,
    h1,
    canon,
    wordCount,
    distinctiveUnique,
  })),
};

fs.mkdirSync(path.join(root, 'reports'), { recursive: true });
const outPath = path.join(root, 'reports/uniqueness-audit.json');
fs.writeFileSync(outPath, JSON.stringify(report, null, 2));

const thin = issues.filter((i) => i.type === 'thin_content');
const dups = issues.filter((i) => i.type.startsWith('duplicate'));
const miss = issues.filter((i) => i.type.startsWith('missing') || i.type === 'canonical_mismatch');

console.log(`Uniqueness audit: ${pages.length} pages, ${issues.length} issues`);
console.log(`  thin: ${thin.length}`);
console.log(`  duplicates: ${dups.length}`);
console.log(`  missing/mismatch: ${miss.length}`);
console.log(`  high overlap pairs: ${overlaps.length}`);
console.log(`Wrote ${path.relative(root, outPath)}`);

if (issues.length) {
  for (const i of issues.slice(0, 60)) console.log('  ', i.type, i.route, i.other || '', i.wordCount ?? '', i.distinctiveUnique ?? '', i.value || '');
  if (issues.length > 60) console.log(`  ...and ${issues.length - 60} more`);
  process.exit(1);
}
console.log('ALL CHECKS PASSED');
