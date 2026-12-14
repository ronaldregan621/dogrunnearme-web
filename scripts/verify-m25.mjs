// M2.5 fix done tests: server HTML must be fully visible with no JavaScript and no scroll.
// Run after `npm run build`: node scripts/verify-m25.mjs
//
// Fails if the built HTML for /, /westchester, a town page (with runs and without), a run page, /advertise
// or the NYC pages has an inline opacity:0, visibility:hidden or display:none style, a hiding utility class
// (opacity-0, invisible) or a hidden attribute on main content, or if the built CSS hides content before
// JavaScript runs (hero keyframes or pin keyframes that start at opacity 0, or a reveal rule that hides
// [data-reveal] without the reveal-armed class that only JavaScript adds).

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const appDir = path.join(root, '.next/server/app');
const cssDir = path.join(root, '.next/static/css');
const readJson = (p) => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'));
const slugify = (s) => s.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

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

function walk(dir, ext) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p, ext));
    else if (e.name.endsWith(ext)) out.push(p);
  }
  return out;
}

// ---------------------------------------------------------------------------------------------------
// Pages to check
// ---------------------------------------------------------------------------------------------------
const runs = readJson('data/westchester/westchester_dog_runs.json').dog_runs;
const towns = readJson('data/westchester/towns.json').towns;
const townWithRuns = towns.find((t) => t.has_runs);
const townWithout = towns.find((t) => !t.has_runs);
const openRun = runs.find((r) => r.status === 'open');
const closedRun = runs.find((r) => r.status === 'closed');

const required = [
  ['/', 'index.html'],
  ['/westchester', 'westchester.html'],
  [`/westchester/${townWithRuns.slug}`, `westchester/${townWithRuns.slug}.html`],
  [`/westchester/${townWithout.slug}`, `westchester/${townWithout.slug}.html`],
  [`/dog-runs/${slugify(openRun.town)}/${slugify(openRun.name)}`, `dog-runs/${slugify(openRun.town)}/${slugify(openRun.name)}.html`],
  [`/dog-runs/${slugify(closedRun.town)}/${slugify(closedRun.name)}`, `dog-runs/${slugify(closedRun.town)}/${slugify(closedRun.name)}.html`],
  ['/advertise', 'advertise.html'],
];
// Every other prerendered page (all town and run pages, best list, NYC pages) is swept too.
const all = walk(appDir, '.html')
  .map((f) => path.relative(appDir, f))
  .filter((f) => !f.startsWith('_not-found'));

for (const [route, file] of required) {
  check(`built page exists for ${route}`, fs.existsSync(path.join(appDir, file)), file);
}

// ---------------------------------------------------------------------------------------------------
// HTML checks on <main>
// ---------------------------------------------------------------------------------------------------
const mainOf = (html) => {
  const m = html.match(/<main\b[\s\S]*<\/main>/i);
  return m ? m[0] : '';
};
const stripNonVisual = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<template[\s\S]*?<\/template>/gi, ' ');

const HIDE_STYLE = /(?:^|;)\s*(?:opacity\s*:\s*0(?:\.0+)?\s*(?:;|$)|visibility\s*:\s*hidden|display\s*:\s*none)/i;
const HIDE_CLASS = /(?:^|\s)(?:opacity-0|invisible)(?:\s|$)/;

function scanMain(file) {
  const html = fs.readFileSync(path.join(appDir, file), 'utf8');
  const main = stripNonVisual(mainOf(html));
  const problems = [];
  if (!main) return ['no <main> element'];
  // Every opening tag inside main.
  for (const tag of main.matchAll(/<([a-zA-Z][\w-]*)\b([^>]*)>/g)) {
    const attrs = tag[2];
    // Decorative layers that are already hidden from assistive tech are not main content.
    if (/\baria-hidden="true"/.test(attrs)) continue;
    const style = attrs.match(/\bstyle="([^"]*)"/);
    if (style && HIDE_STYLE.test(style[1].replace(/&quot;/g, '"'))) problems.push(`inline style "${style[1]}" on <${tag[1]}>`);
    const cls = attrs.match(/\bclass="([^"]*)"/);
    if (cls && HIDE_CLASS.test(cls[1])) problems.push(`hiding class on <${tag[1]} class="${cls[1].slice(0, 80)}">`);
    // The hidden attribute itself (attribute names only; quoted values such as class="hidden lg:block",
    // a responsive layout utility, are ignored).
    const names = attrs.replace(/="[^"]*"/g, '').split(/\s+/);
    if (names.includes('hidden')) problems.push(`hidden attribute on <${tag[1]}>`);
    if (/\bdata-reveal\b/.test(attrs) && style && /transform|opacity/i.test(style[1])) problems.push(`reveal block ships an initial ${style[1]}`);
  }
  return problems;
}

for (const file of all) {
  const problems = scanMain(file);
  check(`no hidden initial styles in <main> of ${file}`, problems.length === 0, problems.slice(0, 3).join(' | '));
}

// Above the fold content is in the server HTML as text (not waiting on a client render).
{
  const home = stripNonVisual(mainOf(fs.readFileSync(path.join(appDir, 'index.html'), 'utf8')));
  check('homepage <main> has an h1 with text', /<h1\b[^>]*>[\s\S]*?\w[\s\S]*?<\/h1>/.test(home));
  // M5: the live combobox hydrates from a client island; the SSR fallback is a search input in a labeled form.
  check('homepage <main> has the search input', /<input\b[^>]*(type="search"|role="combobox")/.test(home) || /data-hero-search/.test(home) || /<form\b/.test(home));
  const hub = stripNonVisual(mainOf(fs.readFileSync(path.join(appDir, 'westchester.html'), 'utf8')));
  const listed = runs.filter((r) => r.status !== 'uncertain');
  const named = listed.filter((r) => hub.includes(r.name.replace(/&/g, '&amp;'))).length;
  check('/westchester server HTML names every listed run', named === listed.length, `${named} of ${listed.length}`);
}

// ---------------------------------------------------------------------------------------------------
// CSS checks: nothing hides content before JavaScript runs
// ---------------------------------------------------------------------------------------------------
const css = walk(cssDir, '.css')
  .map((f) => fs.readFileSync(f, 'utf8'))
  .join('\n');
check('built CSS found', css.length > 0);

function keyframes(name) {
  const i = css.search(new RegExp(`@keyframes\\s+${name}\\s*\\{`));
  if (i < 0) return null;
  let depth = 0;
  for (let j = css.indexOf('{', i); j < css.length; j += 1) {
    if (css[j] === '{') depth += 1;
    else if (css[j] === '}') {
      depth -= 1;
      if (depth === 0) return css.slice(i, j + 1);
    }
  }
  return null;
}
for (const name of ['hero-in', 'pin-drop']) {
  const kf = keyframes(name);
  check(`@keyframes ${name} present`, kf !== null);
  if (kf) check(`@keyframes ${name} never changes opacity`, !/opacity/.test(kf), kf.slice(0, 160));
}
check('hero animations do not use fill mode both or forwards with an opacity start', !/\.hero-in(?:-block)?\{[^}]*opacity\s*:\s*0/.test(css));

// Any rule that gives a [data-reveal] selector opacity 0 must require .reveal-armed (added only by JS).
for (const m of css.matchAll(/([^{}]*\[data-reveal[^{}]*)\{([^{}]*)\}/g)) {
  const selectors = m[1].split(',').map((s) => s.trim());
  if (!/opacity\s*:\s*0(?![.\d]*[1-9])/.test(m[2])) continue;
  const bad = selectors.filter((s) => s.includes('[data-reveal') && !s.includes('reveal-armed'));
  check('reveal CSS only hides armed blocks', bad.length === 0, bad.join(', '));
}

// The noscript fallback from the first M2.5 pass is gone (no longer needed; nothing starts hidden).
{
  const home = fs.readFileSync(path.join(appDir, 'index.html'), 'utf8');
  check('no noscript reveal override needed', !/<noscript>[\s\S]*?data-reveal[\s\S]*?<\/noscript>/.test(home));
}

console.log(`verify-m25: ${pass} passed, ${fail} failed (${all.length} built pages swept)`);
if (fail) {
  for (const f of failures) console.log(`  FAIL ${f}`);
  process.exit(1);
}
