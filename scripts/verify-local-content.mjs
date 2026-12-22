#!/usr/bin/env node
/**
 * Fails if visitor-rendered fields in local content data (or key page copy)
 * contain internal research phrases. Run: node scripts/verify-local-content.mjs
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const PHRASES = [
  'left_out',
  'publishing',
  'must show',
  'badge',
  'do not add',
  'confirming before',
  'read directly from',
  'before publishing',
  'as noted below',
  '7-feet',
  'unit for 1.6',
  'fee table read',
  'seasonal. must show',
  // Process / research phrasing (review items 2 and 3)
  'we only print fees',
  'we do not invent',
  'fees from the',
  'pages we checked',
  'the pages we checked',
  'as of the last history seen',
  'recheck before june 2027',
  'section 109 is a licensing rule',
  'working group',
  'hb 5393',
  'was not enacted',
  'public act 26-112',
  'search text of',
  'could not be opened directly',
  'automated fetches',
  'official fee pages we checked',
];

const LOW_COST_PHRASES = [
  'official vip petcare page',
  'faq says',
  'page notes',
  'on the official petco store page',
  'official valuepetvet home page example',
  'were not listed',
  'are not printed',
  'the site says',
  'what the source lists',
  'example wellness prices',
];

const DAYCARE_PHRASES = [
  'per about page',
  'search summary',
  'per services page',
  'per faq',
  'per location faq',
  'per site',
  'per petsmart',
  'described as',
  'rates not listed',
  'call the location to confirm',
  'home based',
  'home-based',
  'private homes',
];

const FILES = [
  {
    path: 'data/trails/regional-trails.json',
    listKey: 'trails',
    fields: ['summary', 'leash_rule', 'parking', 'notes', 'length', 'surface', 'water', 'shade', 'difficulty', 'hours', 'address'],
    extra: (data) => Object.values(data.county_policy_notes || {}),
  },
  {
    path: 'data/swimming/regional-swimming.json',
    listKey: 'spots',
    fields: ['summary', 'leash_rules', 'resident_or_permit', 'parking', 'water_access', 'rules', 'notes', 'seasonal_dates', 'address'],
    extra: (data) => [data.note, data.methodology].filter(Boolean),
  },
  {
    path: 'data/dog-licenses/licenses.json',
    listKey: 'towns',
    fields: ['fee_altered', 'fee_intact', 'renewal_timing', 'how_to_apply', 'notes'],
    extra: (data) => {
      const notes = data.statewide_notes || {};
      const rules = data.statewide_rules || {};
      const methodology = data.methodology;
      return [
        methodology,
        notes.NY,
        notes.CT,
        ...(rules.NY || []),
        ...(rules.CT || []),
      ].filter(Boolean);
    },
  },
  {
    path: 'data/emergency-vets/hospitals.json',
    listKey: 'hospitals',
    fields: [
      'summary',
      'hours_text',
      'call_ahead',
      'accepts',
      'parking_notes',
      'notes',
      'outside_market_label',
      'address',
    ],
    extra: (data) => [data.methodology, data.call_before_driving_notice].filter(Boolean),
  },
  {
    path: 'data/emergency-vets/guidance.json',
    listKey: 'poison_hotlines',
    fields: ['fee_text', 'notes', 'hours'],
    extra: (data) => {
      const when = data.when_to_go || {};
      return [
        when.intro,
        ...(when.go_now_signs || []),
        ...(when.what_to_bring || []),
        ...(when.what_not_to_do || []),
      ].filter(Boolean);
    },
  },
  {
    path: 'data/emergency-vets/fairfield-zips.json',
    listKey: 'zips',
    fields: ['place'],
    extra: () => [],
  },
  {
    path: 'data/dog-groomers/businesses.json',
    listKey: 'businesses',
    fields: [
      'summary',
      'hours_text',
      'price_notes',
      'requirements_stated',
      'notes',
      'address',
    ],
    extra: (data) => [data.methodology, data.notice].filter(Boolean),
  },
  {
    path: 'data/dog-groomers/guidance.json',
    listKey: 'ask_about',
    fields: [],
    extra: (data) => {
      const before = data.before_you_book || {};
      return [before.intro, ...(before.ask_about || [])].filter(Boolean);
    },
  },
  {
    path: 'data/dog-daycare/businesses.json',
    listKey: 'businesses',
    fields: [
      'summary',
      'hours_text',
      'price_notes',
      'requirements_stated',
      'temperament_test_stated',
      'notes',
      'address',
    ],
    extra: (data) => [data.methodology, data.notice].filter(Boolean),
  },
  {
    path: 'data/dog-daycare/guidance.json',
    listKey: 'ask_about',
    fields: [],
    extra: (data) => {
      const sections = [data.daycare, data.boarding, data.training].filter(Boolean);
      return sections.flatMap((section) => [section.intro, ...(section.ask_about || [])]).filter(Boolean);
    },
  },
  {
    path: 'data/low-cost-vets/providers.json',
    listKey: 'providers',
    fields: [
      'summary',
      'eligibility_stated',
      'price_notes',
      'hours_text',
      'notes',
      'address',
      'outside_market_label',
      'services_stated',
    ],
    extra: (data) => [data.notice].filter(Boolean),
  },
  {
    path: 'data/low-cost-vets/guidance.json',
    listKey: 'unused',
    fields: [],
    extra: (data) => {
      const how = data.how_to_use || {};
      return [how.intro, ...(how.points || []), data.emergency?.body, data.license_note?.body].filter(Boolean);
    },
  },
];

const PAGE_GLOBS = [
  'src/app/dog-licenses',
  'src/app/trails',
  'src/app/swimming',
  'src/app/fairfield-county',
  'src/app/emergency-vets',
  'src/app/dog-groomers',
  'src/app/self-serve-dog-wash',
  'src/app/dog-daycare',
  'src/app/dog-boarding',
  'src/app/dog-training',
  'src/app/low-cost-vets',
];

const hits = [];

for (const file of FILES) {
  const data = JSON.parse(readFileSync(join(root, file.path), 'utf8'));
  const rows = data[file.listKey] || [];
  for (const row of rows) {
    const id = row.slug || row.id || row.name || '?';
    for (const field of file.fields) {
      const value = row[field];
      if (value == null || value === '') continue;
      const text = String(value);
      const phrases = file.path.startsWith('data/dog-daycare/')
        ? [...PHRASES, ...DAYCARE_PHRASES]
        : file.path.startsWith('data/low-cost-vets/')
          ? [...PHRASES, ...LOW_COST_PHRASES]
          : PHRASES;
      for (const phrase of phrases) {
        if (text.toLowerCase().includes(phrase.toLowerCase())) {
          hits.push(`${file.path} ${id}.${field}: contains "${phrase}"`);
        }
      }
    }
  }
  if (file.extra) {
    const phrases = file.path.startsWith('data/dog-daycare/')
      ? [...PHRASES, ...DAYCARE_PHRASES]
      : file.path.startsWith('data/low-cost-vets/')
        ? [...PHRASES, ...LOW_COST_PHRASES]
        : PHRASES;
    for (const text of file.extra(data)) {
      for (const phrase of phrases) {
        if (String(text).toLowerCase().includes(phrase.toLowerCase())) {
          hits.push(`${file.path} (top-level): contains "${phrase}"`);
        }
      }
    }
  }
}

function walkTsx(dir) {
  const abs = join(root, dir);
  for (const name of readdirSync(abs)) {
    const full = join(abs, name);
    const st = statSync(full);
    if (st.isDirectory()) {
      walkTsx(join(dir, name));
      continue;
    }
    if (!name.endsWith('.tsx') && !name.endsWith('.ts')) continue;
    const text = readFileSync(full, 'utf8');
    const daycarePage =
      dir.startsWith('src/app/dog-daycare') ||
      dir.startsWith('src/app/dog-boarding') ||
      dir.startsWith('src/app/dog-training');
    const phrases = daycarePage
      ? [...PHRASES, ...DAYCARE_PHRASES]
      : dir.startsWith('src/app/low-cost-vets')
        ? [...PHRASES, ...LOW_COST_PHRASES]
        : PHRASES;
    for (const phrase of phrases) {
      if (text.toLowerCase().includes(phrase.toLowerCase())) {
        hits.push(`${dir}/${name}: contains "${phrase}"`);
      }
    }
  }
}

for (const dir of PAGE_GLOBS) {
  walkTsx(dir);
}

if (hits.length) {
  console.error('verify-local-content failed:\n' + hits.map((h) => ` - ${h}`).join('\n'));
  process.exit(1);
}

console.log('verify-local-content: ok (no internal phrases in rendered fields)');
