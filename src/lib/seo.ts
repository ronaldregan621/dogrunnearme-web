// Shared SEO helpers: page metadata (title, description, canonical, Open Graph, Twitter),
// length fitting for titles and descriptions, and JSON-LD builders.
// Rules (CLAUDE.md section 7): title 50 to 60 characters, description 150 to 160 characters,
// canonical on https://www.dogrunnearme.com, no dash characters in any text.

import type { Metadata } from 'next';

export const SITE_URL = 'https://www.dogrunnearme.com';
export const SITE_NAME = 'DogRunNearMe';
export const BRAND = ' | DogRunNearMe';

export const TITLE_MIN = 50;
export const TITLE_MAX = 60;
export const DESC_MIN = 150;
export const DESC_MAX = 160;

const tidy = (s: string) => s.replace(/\s+/g, ' ').trim();
const inRange = (s: string, min: number, max: number) => s.length >= min && s.length <= max;
const gap = (s: string, min: number, max: number) => (s.length < min ? min - s.length : s.length > max ? s.length - max : 0);

/** First candidate whose length is in range; otherwise the closest one (the verify script flags it). */
export function pickFit(candidates: string[], min = TITLE_MIN, max = TITLE_MAX): string {
  const clean = candidates.map(tidy).filter(Boolean);
  const hit = clean.find((c) => inRange(c, min, max));
  if (hit) return hit;
  return clean.slice().sort((a, b) => gap(a, min, max) - gap(b, min, max))[0] ?? '';
}

/** Title candidates, each tried with the brand suffix first and then without it. */
export function fitTitle(cores: string[]): string {
  const candidates: string[] = [];
  for (const c of cores) candidates.push(`${c}${BRAND}`, c);
  return pickFit(candidates, TITLE_MIN, TITLE_MAX);
}

/**
 * An optional slot: one sentence, or a group of alternative wordings of which at most one is used.
 * Groups keep filler from repeating itself ("Straight line distances. Distances are straight line.").
 */
export type Optional = string | string[];

/**
 * Every way to fill the optional slots (order kept; each slot uses one of its wordings or is skipped),
 * appended to `required`. Fuller combinations and earlier wordings come first.
 */
function combos(required: string[], optional: Optional[]): string[] {
  const slots = optional
    .map((o) => (Array.isArray(o) ? o : [o]).filter(Boolean))
    .filter((o) => o.length > 0)
    .slice(0, 9);
  const out: string[][] = [[]];
  for (const slot of slots) {
    const next: string[][] = [];
    for (const base of out) {
      for (const choice of slot) next.push([...base, choice]);
      next.push(base);
    }
    out.splice(0, out.length, ...next);
  }
  const head = required.filter(Boolean);
  return out
    .map((picked, i) => ({ s: tidy([...head, ...picked].join(' ')), n: picked.length, i }))
    .sort((a, b) => b.n - a.n || a.i - b.i)
    .map((c) => c.s);
}

/** Description from required sentences plus optional slots; the first combination of 150 to 160 characters wins. */
export function fitDescription(required: string[], optional: Optional[] = []): string {
  return pickFit(combos(required, optional), DESC_MIN, DESC_MAX);
}

/** Several description variants as [required, optional]; the first variant that fits wins. */
export function fitDescriptionVariants(variants: [string[], Optional[]][]): string {
  return pickFit(
    variants.map(([req, opt]) => fitDescription(req, opt)),
    DESC_MIN,
    DESC_MAX,
  );
}

export function wordCount(s: string): number {
  return s.trim().split(/\s+/).filter(Boolean).length;
}

/** Same subset search measured in words (FAQ answers of 40 to 80 words). Returns the closest when none fit. */
export function fitWords(required: string[], optional: Optional[] = [], min = 40, max = 80): string {
  let best = '';
  let bestGap = Infinity;
  for (const s of combos(required, optional)) {
    const w = wordCount(s);
    if (w >= min && w <= max) return s;
    const g = w < min ? min - w : w - max;
    if (g < bestGap) {
      bestGap = g;
      best = s;
    }
  }
  return best;
}

export function absUrl(path: string): string {
  return path.startsWith('http') ? path : `${SITE_URL}${path === '/' ? '/' : path}`;
}

/**
 * The branded share card from app/opengraph-image.tsx. Set explicitly because Next drops the file based image
 * on any page that defines its own openGraph object.
 */
export const OG_IMAGE = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'DogRunNearMe: find a dog run near you in Westchester County and New York City',
  type: 'image/png',
};

/** Full page metadata with canonical, Open Graph and Twitter tags. The title is used as is (no template). */
export function pageMeta({
  title,
  description,
  path,
  type = 'website',
}: {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
}): Metadata {
  const url = absUrl(path);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: SITE_NAME, type, locale: 'en_US', images: [OG_IMAGE] },
    twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGE.url] },
  };
}

// ---------- JSON-LD ----------

export interface Crumb {
  name: string;
  href?: string;
}

/** BreadcrumbList. The last crumb gets the current page URL when `currentPath` is given. */
export function breadcrumbJsonLd(items: Crumb[], currentPath?: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((c, i) => {
      const href = c.href ?? (i === items.length - 1 ? currentPath : undefined);
      return {
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        ...(href ? { item: absUrl(href) } : {}),
      };
    }),
  };
}

export function itemListJsonLd(name: string, items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      url: absUrl(it.path),
    })),
  };
}

export interface Faq {
  q: string;
  a: string;
}

export function faqJsonLd(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

/** Safe inside a script tag: no early closing tag. */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
