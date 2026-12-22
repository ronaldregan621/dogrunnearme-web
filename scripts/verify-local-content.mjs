#!/usr/bin/env node
/**
 * Fails if visitor-rendered fields in local content data contain internal research phrases.
 * Run: node scripts/verify-local-content.mjs
 */
import { readFileSync } from 'node:fs';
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
    extra: (data) => [data.statewide_notes?.NY, data.statewide_notes?.CT, data.methodology].filter(Boolean),
  },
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
      for (const phrase of PHRASES) {
        if (text.toLowerCase().includes(phrase.toLowerCase())) {
          hits.push(`${file.path} ${id}.${field}: contains "${phrase}"`);
        }
      }
    }
  }
  if (file.extra) {
    for (const text of file.extra(data)) {
      for (const phrase of PHRASES) {
        if (String(text).toLowerCase().includes(phrase.toLowerCase())) {
          hits.push(`${file.path} (top-level): contains "${phrase}"`);
        }
      }
    }
  }
}

if (hits.length) {
  console.error('verify-local-content failed:\n' + hits.map((h) => ` - ${h}`).join('\n'));
  process.exit(1);
}

console.log('verify-local-content: ok (no internal phrases in rendered fields)');
