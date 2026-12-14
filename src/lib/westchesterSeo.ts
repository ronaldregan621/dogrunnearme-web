// Page specific SEO text for the Westchester pages: titles, descriptions, JSON-LD, town FAQs and the
// Best Dog Runs ranking. Every fact here comes from data/westchester. Nothing is invented: when a field
// is blank the sentence or question that needs it is left out.

import {
  amenityState,
  cleanBody,
  displayHours,
  firstSentence,
  formatDate,
  formatMiles,
  hostOf,
  isRecommendable,
  isUrl,
  listedRuns,
  nearestRuns,
  recommendableRuns,
  runsInTown,
  showableRating,
  type RunWithSlugs,
  type Town,
} from './westchester';
import { classifyAll, type FilterKey } from './filters';
import { SITE_URL, fitDescriptionVariants, fitTitle, fitWords, type Faq } from './seo';

// ---------- Small text helpers ----------

export function joinNames(names: string[]): string {
  if (names.length <= 1) return names.join('');
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

const stripDot = (s: string) => s.replace(/[.\s]+$/, '');
const lowerFirst = (s: string) => (/^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const plural = (n: number, one: string, many: string) => (n === 1 ? one : many);

/** Run name for titles and meta text: the "(unverified)" research marker is dropped. */
export const displayName = (r: RunWithSlugs) => cleanBody(r.name.replace(/\s*\(unverified\)\s*/i, ' ')).trim();
export const operatorName = (r: RunWithSlugs) => cleanBody(r.operator.replace(/\s*\([^)]*\)/g, '')).trim();

/**
 * A short "Open ..." sentence, only when the first hours sentence is short and states opening hours plainly
 * (it starts with dawn, sunrise, a clock time, a day or "open"). Anything hedged is left out.
 */
function hoursSentence(run: RunWithSlugs): string {
  if (!run.hours) return '';
  const h = stripDot(displayHours(run.hours) || firstSentence(run.hours));
  if (h.length > 40 || /listed as|not confirmed|not found|not separately|secondary|closed/i.test(h)) return '';
  if (/^open\b/i.test(h)) return `${h}.`;
  if (/^(dawn|sunrise|\d|daily|every day|monday|seven days)/i.test(h)) return `Open ${lowerFirst(h)}.`;
  return '';
}

const AMENITY_WORDS: [FilterKey, string][] = [
  ['fenced', 'fenced'],
  ['small', 'a small dog area'],
  ['water', 'water'],
  ['shade', 'shade'],
];

/** Amenities the data confirms (yes only), as words. */
export function confirmedAmenities(run: RunWithSlugs): string[] {
  const f = classifyAll(run);
  return AMENITY_WORDS.filter(([k]) => f[k] === 'yes').map(([, w]) => w);
}

function amenitySentence(run: RunWithSlugs): string {
  const a = confirmedAmenities(run);
  if (a.length === 0) return '';
  if (a[0] === 'fenced') return a.length === 1 ? 'Fenced.' : `Fenced, with ${joinNames(a.slice(1))}.`;
  return `Has ${joinNames(a)}.`;
}

/** Uses the same free rule as the map filter, so a $0.00 permit is never described as a fee. */
function costSentence(run: RunWithSlugs): string {
  const free = classifyAll(run).free;
  if (free === 'yes') return 'No permit fee listed.';
  if (free === 'no') return 'Permit fees listed.';
  return '';
}

// ---------- Run pages ----------

export function runTitle(run: RunWithSlugs): string {
  const n = displayName(run);
  const t = run.town;
  if (run.status === 'closed') {
    return fitTitle([`${n}, ${t} NY: Closed, Nearest Open Runs`, `${n} in ${t} Is Closed: Nearest Open Runs`, `${n} (Closed): Nearest Open Dog Runs`]);
  }
  if (run.status === 'uncertain') {
    return fitTitle([`${n}, ${t} NY: Leash Rules`, `${n}, ${t} NY: Leash Rules and Nearby Runs`, `${n}: Leash Rules and Nearby Dog Runs`]);
  }
  if (run.status === 'seasonal_currently_open') {
    return fitTitle([`${n}, ${t} NY: Season and Hours`, `${n}, ${t} NY: Season, Hours and Rules`, `${n} in ${t}: Season, Hours and Rules`]);
  }
  return fitTitle([
    `${n}, ${t} NY: Hours and Permits`,
    `${n}, ${t} NY: Hours, Permits and Rules`,
    `${n} in ${t}, NY: Hours, Permits and Rules`,
    `${n} in ${t}, NY: Hours and Permits`,
    `${n}, ${t} NY: Hours and Rules`,
    `${n}, ${t} NY: Permits and Rules`,
    `${n}, ${t} NY`,
    `${n} in ${t}, NY`,
    `${n}, ${t}`,
  ]);
}

export function runDescription(run: RunWithSlugs, nearestOpen: RunWithSlugs | undefined): string {
  const n = displayName(run);
  const t = run.town;
  const verified = `Last verified ${formatDate(run.verified_date)}.`;
  const near = nearestOpen ? `The nearest open run is ${nearestOpen.name} in ${nearestOpen.town}.` : '';
  if (run.status === 'closed') {
    const access = firstSentence(run.access);
    const opt = [near, ['See the nearest open dog runs with distances.', 'See the nearest open dog runs.'], verified, 'Official source linked.'];
    return fitDescriptionVariants([
      [[`${n} in ${t}, NY is closed.`, access], opt],
      [[`${n} in ${t}, NY is closed.`], [access, ...opt]],
    ]);
  }
  if (run.status === 'uncertain') {
    return fitDescriptionVariants([
      [
        [`Official Larchmont Manor Park rules say dogs must be leashed, so we do not list ${n} as an off leash run.`],
        [['See the nearest open dog runs.', 'Nearest open runs listed.'], near, verified],
      ],
    ]);
  }
  const opt = [
    run.status === 'seasonal_currently_open' ? 'Seasonal dog beach, open now.' : '',
    hoursSentence(run),
    amenitySentence(run),
    costSentence(run),
    run.operator ? `Run by ${operatorName(run)}.` : '',
    run.address && cleanBody(run.address).length <= 40 ? `At ${cleanBody(run.address)}.` : '',
    ['Hours, permits, rules and directions.', 'Permit rules, amenities and directions.', 'Rules, amenities and a map.', 'Directions and map.'],
    verified,
    'Plus the three nearest runs.',
  ];
  return fitDescriptionVariants([
    [[`${n} in ${t}, NY.`], opt],
    [[`${n} is a dog run in ${t}, NY.`], opt],
    [[`${n}, ${t}, NY.`], opt],
  ]);
}

function parseCityStateZip(s: string): { locality?: string; region?: string; postalCode?: string } {
  const m = s.match(/^(.+?),\s*([A-Z]{2})\s+(\d{5})/);
  if (!m) return {};
  return { locality: m[1], region: m[2], postalCode: m[3] };
}

/** "DogPark" is not a schema.org type, so the dog park meaning goes in additionalType on a Park. */
export const DOG_PARK_TYPE = 'https://en.wikipedia.org/wiki/Dog_park';

/**
 * schema.org JSON-LD for a run page. Park for dog parks and off leash areas, Beach for the seasonal dog beach,
 * plain Place for the unconfirmed listing (never typed as a dog park). openingHours is left out: no run has
 * clock hours from an official source in a form that maps cleanly to the openingHours syntax.
 * aggregateRating only when a real, dog park specific Google rating is shown on the page.
 */
export function runJsonLd(run: RunWithSlugs) {
  const csz = parseCityStateZip(run.city_state_zip);
  const free = classifyAll(run).free;
  const type = run.status === 'uncertain' ? 'Place' : run.type === 'seasonal_dog_beach' ? 'Beach' : 'Park';
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': type,
    name: cleanBody(run.name),
    url: `${SITE_URL}${run.path}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: cleanBody(run.address),
      ...(csz.locality ? { addressLocality: csz.locality } : {}),
      ...(csz.region ? { addressRegion: csz.region } : {}),
      ...(csz.postalCode ? { postalCode: csz.postalCode } : {}),
      addressCountry: 'US',
    },
    geo: { '@type': 'GeoCoordinates', latitude: run.latitude, longitude: run.longitude },
  };
  if (run.type === 'fenced_dog_park' || run.type === 'unfenced_off_leash_area') data.additionalType = DOG_PARK_TYPE;
  if (run.status === 'closed') data.description = `${cleanBody(run.name)} is closed. ${firstSentence(run.access)}`.trim();
  else if (run.status === 'uncertain')
    data.description = 'Official Larchmont Manor Park rules say dogs must be leashed. Not a confirmed off leash area.';
  else data.description = `${cleanBody(run.name)} in ${run.town}, NY. ${run.access ? firstSentence(run.access) : ''}`.trim();
  if (run.status !== 'uncertain') {
    if (free === 'yes') data.isAccessibleForFree = true;
    if (free === 'no') data.isAccessibleForFree = false;
  }
  if (isUrl(run.official_source_url)) data.sameAs = run.official_source_url;
  // No AggregateRating: Google's review snippet rules forbid marking up ratings collected on other sites (Google reviews).
  // The Google rating stays visible on the page as plain text.
  return data;
}

// ---------- Town pages ----------

export function townRuns(town: Town) {
  const all = runsInTown(town.name);
  const usable = all.filter(isRecommendable);
  return { all, usable, others: all.filter((r) => !usable.includes(r)) };
}

export function townTitle(town: Town): string {
  const t = town.name;
  if (townRuns(town).usable.length > 0) {
    return fitTitle([
      `Dog Runs in ${t}, NY: Hours, Permits and Map`,
      `Dog Runs in ${t}, NY: Hours and Permits`,
      `Dog Runs in ${t}, NY: Hours, Permits and Directions`,
      `Dog Runs in ${t}, NY: Permits and Map`,
      `Dog Runs in ${t}, NY: Dog Parks Near You`,
      `Dog Runs in ${t}, NY`,
    ]);
  }
  return fitTitle([
    `Nearest Dog Runs to ${t}, NY: Closest Dog Parks`,
    `Nearest Dog Runs to ${t}, NY: Distances`,
    `Nearest Dog Runs to ${t}, NY: Closest Runs`,
    `Nearest Dog Runs to ${t}, NY`,
    `Dog Runs Near ${t}, NY`,
  ]);
}

export function townDescription(town: Town): string {
  const t = town.name;
  const { usable, all } = townRuns(town);
  if (usable.length > 0) {
    const names = usable.map(displayName);
    const official = usable.every((r) => isUrl(r.official_source_url));
    const opt = [
      ['Hours, permit costs, small dog areas and directions.', 'Hours, permits and directions.'],
      official ? 'With links to official sources.' : '',
      'Plus the closest runs in nearby towns.',
      `Last verified ${formatDate(usable[0].verified_date)}.`,
    ];
    return fitDescriptionVariants([
      [[`Dog runs in ${t}, NY: ${joinNames(names)}.`], opt],
      [[`${t}, NY has ${usable.length} dog ${plural(usable.length, 'run', 'runs')} we list: ${joinNames(names)}.`], opt],
      [[`The ${t} dog run guide: ${joinNames(names)}.`], opt],
      [[`Dog runs in ${t}, NY.`, `We list ${usable.length} open runs here.`], opt],
    ]);
  }
  const near = nearestRuns(town.lat, town.lng, { limit: 3, excludeIds: all.map((r) => r.id) });
  const list = (k: number) => near.slice(0, k).map((x) => `${displayName(x.run)} (${formatMiles(x.miles)})`);
  const lead = all.length > 0 ? `${t} has no open dog run right now.` : `${t} has no public fenced dog run we can list.`;
  const opt = [
    ['Distances are straight line.', 'Straight line distances.'],
    ['See hours and permits.', 'With permit rules.'],
    'See the five closest runs.',
    near[0] ? `Last verified ${formatDate(near[0].run.verified_date)}.` : '',
  ];
  return fitDescriptionVariants([
    [[lead, `The closest open runs are ${joinNames(list(3))}.`], opt],
    [[lead, `The closest open runs are ${joinNames(list(2))}.`], opt],
    [[lead, `The closest open run is ${list(1)[0]}.`], opt],
  ]);
}

/** First sentence of a field, without a trailing period, with its first letter upper case. */
const lead = (s: string) => {
  const x = stripDot(firstSentence(s));
  return x.charAt(0).toUpperCase() + x.slice(1);
};

/** Hours are answered only when the first sentence is a plain statement, not a hedge or a secondary listing. */
const hoursKnown = (r: RunWithSlugs) =>
  Boolean(r.hours) && !/listed as|secondary|not found|not confirmed|not separately|magazine|unverified/i.test(firstSentence(r.hours));

/**
 * Facts that pad a short FAQ answer, as slots for fitWords. Every one is true for the runs and comes from the data.
 * Shared facts (one operator, one source and date) are said once for the group instead of once per run.
 * `rotate` changes which fact leads, so the answers on one page do not all pad with the same sentences.
 */
function groupFacts(runs: RunWithSlugs[], rotate = 0): string[] {
  if (runs.length === 0) return [];
  const names = runs.map(displayName);
  const ops = Array.from(new Set(runs.map((r) => (r.operator ? operatorName(r) : '')).filter(Boolean)));
  const operator =
    ops.length === 1 && runs.length > 1
      ? [`${joinNames(names)} are ${runs.length === 2 ? 'both' : 'all'} run by ${ops[0]}.`]
      : runs.filter((r) => r.operator).map((r) => `${displayName(r)} is run by ${operatorName(r)}.`);
  const address = runs.map((r) => `${displayName(r)} is at ${cleanBody(r.address)}, ${r.city_state_zip}.`);
  const hosts = Array.from(new Set(runs.map((r) => (isUrl(r.official_source_url) ? hostOf(r.official_source_url) : ''))));
  const dates = Array.from(new Set(runs.map((r) => r.verified_date)));
  const checked =
    hosts.length === 1 && dates.length === 1
      ? [`We last checked ${joinNames(names)} on ${formatDate(dates[0])}${hosts[0] ? ` against ${hosts[0]}` : ''}.`]
      : runs.map(
          (r) =>
            `We last checked ${displayName(r)} on ${formatDate(r.verified_date)}${isUrl(r.official_source_url) ? ` against ${hostOf(r.official_source_url)}` : ''}.`,
        );
  const change = [
    runs.length === 1
      ? `Rules can change, so check the official source linked on the ${names[0]} page before you go.`
      : 'Rules can change, so check the official source linked on each run page before you go.',
  ];
  const groups = [checked, operator, address, change];
  const n = rotate % groups.length;
  return [...groups.slice(n), ...groups.slice(0, n)].flat();
}

/**
 * Page specific FAQs for a town page, answered only from verified data. A question is asked only when the data
 * answers it for at least one run; runs the data says nothing about are named as not listed or left out.
 * Answers name the place, and fitWords keeps them at 40 to 80 words.
 */
export function townFaqs(town: Town): Faq[] {
  const t = town.name;
  const { usable, others, all } = townRuns(town);
  const faqs: Faq[] = [];
  const push = (q: string, required: string[], optional: string[]) => {
    const a = fitWords(required, optional);
    if (a) faqs.push({ q, a });
  };

  if (usable.length > 0) {
    // Access rules that only secondary sites report are not verified data, so they do not answer the question.
    const withAccess = usable.filter((r) => r.access && !/secondary/i.test(firstSentence(r.access)));
    if (withAccess.length > 0) {
      push(
        `Do I need a permit for the dog runs in ${t}?`,
        withAccess.map((r) => `${displayName(r)}: ${lead(r.access)}.`),
        groupFacts(withAccess, 0),
      );
    }

    const withCost = usable.filter((r) => r.permit_cost && !/secondary/i.test(firstSentence(r.permit_cost)));
    if (withCost.length > 0) {
      const missing = usable.filter((r) => !r.permit_cost).map(displayName);
      push(
        `How much does a dog run permit cost in ${t}?`,
        [
          ...withCost.map((r) => `${displayName(r)}: ${lead(r.permit_cost)}.`),
          // The data flags some fees as not current. Say so instead of quoting them as settled.
          ...withCost
            .filter((r) => /confirm/i.test(r.permit_cost))
            .map((r) => `Confirm the current ${displayName(r)} fee with ${operatorName(r)} before you pay.`),
          missing.length ? `${joinNames(missing)} ${plural(missing.length, 'does', 'do')} not list a permit cost.` : '',
        ],
        groupFacts(withCost, 1),
      );
    }

    const smallKnown = usable.filter((r) => amenityState(r.small_dog_section) === 'yes' || amenityState(r.small_dog_section) === 'no');
    if (smallKnown.length > 0) {
      const yes = smallKnown.filter((r) => amenityState(r.small_dog_section) === 'yes').map(displayName);
      const no = smallKnown.filter((r) => amenityState(r.small_dog_section) === 'no').map(displayName);
      push(
        `Is there a small dog area at the ${t} dog runs?`,
        [
          yes.length ? `${joinNames(yes)} ${plural(yes.length, 'has', 'have')} a separate small dog area.` : '',
          no.length ? `${joinNames(no)} ${plural(no.length, 'does', 'do')} not have a separate small dog area.` : '',
        ],
        groupFacts(smallKnown, 2),
      );
    }

    const withHours = usable.filter(hoursKnown);
    if (withHours.length > 0) {
      push(
        `What are the hours of the dog runs in ${t}?`,
        withHours.map((r) => `${displayName(r)} hours: ${lead(r.hours)}.`),
        groupFacts(withHours, 3),
      );
    }
    return faqs;
  }

  // No open run in this town: say so plainly and point to the closest open ones.
  const near = nearestRuns(town.lat, town.lng, { limit: 3, excludeIds: all.map((r) => r.id) });
  if (near.length === 0) return faqs;
  const first = near[0].run;
  const firstName = displayName(first);
  const nearText = near.map((n) => `${displayName(n.run)} in ${n.run.town} (${formatMiles(n.miles)})`);
  const other = others[0];
  const opening = other
    ? other.status === 'closed'
      ? `${displayName(other)} in ${t} is closed. ${firstSentence(other.access)}`
      : `Official Larchmont Manor Park rules say dogs must be leashed, so we do not list an off leash dog run in ${t}.`
    : `We have not found a public fenced dog run in ${t}, NY.`;
  push(
    `Is there a dog run in ${t}, NY?`,
    [opening, `The nearest open run we list is ${firstName} in ${first.town}, ${formatMiles(near[0].miles)} from the center of ${t} in a straight line.`],
    [`The ${t} page lists the five closest open runs with their permit rules.`, ...groupFacts([first], 0)],
  );
  push(
    `What is the nearest dog run to ${t}?`,
    [`The three closest open dog runs to ${t} are ${joinNames(nearText)}.`, `Distances are measured in a straight line from the center of ${t}, so driving distance will be longer.`],
    groupFacts([first], 2),
  );
  if (first.access && !/secondary/i.test(firstSentence(first.access))) {
    push(
      `Can people from ${t} use ${firstName}?`,
      [`${firstName}: ${lead(first.access)}.`],
      [first.permit_cost ? `Cost at ${firstName}: ${lead(first.permit_cost)}.` : '', ...groupFacts([first], 1)],
    );
  }
  return faqs;
}

// ---------- Best Dog Runs guide ----------

export interface RankedRun {
  run: RunWithSlugs;
  rating: { rating: number; count: number };
}

/**
 * The ranking: only open runs (status open) with a dog park specific Google rating, most reviewed first.
 * Ties go to the higher rating, then the name. Closed, seasonal and unconfirmed listings never rank.
 */
export function bestRuns(): RankedRun[] {
  return recommendableRuns
    .filter((r) => r.status === 'open')
    .map((run) => ({ run, rating: showableRating(run) }))
    .filter((i): i is RankedRun => i.rating !== null)
    .sort((a, b) => b.rating.count - a.rating.count || b.rating.rating - a.rating.rating || a.run.name.localeCompare(b.run.name));
}

/** Open runs with no usable rating, alphabetical. Listed on the guide as links, never ranked. */
export function unratedOpenRuns(): RunWithSlugs[] {
  const ranked = new Set(bestRuns().map((i) => i.run.id));
  return listedRuns.filter((r) => isRecommendable(r) && !ranked.has(r.id)).sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * Visible FAQ for a single run page. Only asks questions the run's own fields can answer.
 * Answers stay in the 40 to 80 word band and name the run (not "it").
 */
export function runFaqs(run: RunWithSlugs): Faq[] {
  const n = displayName(run);
  const t = run.town;
  const faqs: Faq[] = [];
  const push = (q: string, required: string[], optional: string[]) => {
    const a = fitWords(required, optional);
    if (a) faqs.push({ q, a });
  };

  if (run.status === 'closed') {
    push(
      `Is ${n} in ${t} open?`,
      [`${n} in ${t} is closed.`, firstSentence(run.access) || 'See the nearest open runs listed on this page.'],
      groupFacts([run], 0),
    );
    return faqs;
  }

  if (run.status === 'uncertain') {
    push(
      `Is ${n} in ${t} an off leash dog run?`,
      [
        `Official Larchmont Manor Park rules say dogs must be leashed, so we do not list ${n} as an off leash dog run.`,
        'Keep your dog on a leash and pick up waste.',
      ],
      groupFacts([run], 1),
    );
    return faqs;
  }

  if (run.access && !/secondary/i.test(firstSentence(run.access))) {
    push(`Do I need a permit for ${n} in ${t}?`, [`${n}: ${lead(run.access)}.`], [
      run.permit_cost && !/secondary/i.test(firstSentence(run.permit_cost)) ? `Cost: ${lead(run.permit_cost)}.` : '',
      ...groupFacts([run], 0),
    ]);
  }

  if (hoursKnown(run)) {
    push(`What are the hours at ${n}?`, [`${n} hours: ${lead(run.hours)}.`], groupFacts([run], 3));
  }

  if (run.rules_summary) {
    push(
      `What are the rules at ${n} in ${t}?`,
      [`Posted rules for ${n}: ${lead(run.rules_summary)}.`],
      [
        'Read the full list on this page and confirm on the official source before you go.',
        ...groupFacts([run], 2),
      ],
    );
  }

  const small = amenityState(run.small_dog_section);
  if (small === 'yes' || small === 'no') {
    push(
      `Does ${n} have a small dog area?`,
      [
        small === 'yes'
          ? `${n} has a separate small dog area.`
          : `${n} does not list a separate small dog area.`,
        run.small_dog_section_notes ? lead(run.small_dog_section_notes) + '.' : '',
      ],
      groupFacts([run], 1),
    );
  }

  return faqs;
}

export function bestFaqs(): Faq[] {
  const ranked = bestRuns();
  const faqs: Faq[] = [];
  const top = ranked.slice(0, 3);
  if (top.length > 0) {
    faqs.push({
      q: 'What are the best dog parks in Westchester?',
      a: fitWords(
        [
          `By the numbers we can check, the most reviewed open dog runs in Westchester are ${joinNames(
            top.map((i) => `${displayName(i.run)} in ${i.run.town} (${i.rating.rating.toFixed(1)} stars from ${i.rating.count} Google reviews)`),
          )}.`,
        ],
        [
          'We rank only open Westchester dog runs that have a Google rating for the dog park itself, most reviewed first.',
          `Ratings are as listed on ${formatDate(top[0].run.verified_date)}.`,
          'Sponsors never change this order.',
        ],
      ),
    });
  }

  const free = recommendableRuns.filter((r) => classifyAll(r).free === 'yes');
  if (free.length > 0) {
    faqs.push({
      q: 'Are there free dog parks in Westchester?',
      a: fitWords(
        [`The open Westchester dog runs where the data shows no permit fee are ${joinNames(free.map((r) => `${displayName(r)} in ${r.town}`))}.`],
        [
          'Free is not the same as open to everyone, so read the access line on each Westchester run page before you go.',
          'Many other Westchester runs charge an annual permit, often with a higher fee for non residents.',
          'Fees change, so check the official source linked on each run page.',
        ],
      ),
    });
  }

  const small = recommendableRuns.filter((r) => classifyAll(r).small === 'yes');
  if (small.length > 0) {
    const rankedSmall = ranked.filter((i) => classifyAll(i.run).small === 'yes').slice(0, 3);
    faqs.push({
      q: 'Which Westchester dog parks have a small dog area?',
      a: fitWords(
        [
          `${small.length} open Westchester dog runs list a separate small dog area.`,
          rankedSmall.length
            ? `The most reviewed of them are ${joinNames(rankedSmall.map((i) => `${displayName(i.run)} in ${i.run.town}`))}.`
            : '',
        ],
        [
          'Use the small dog area filter on the Westchester dog runs map to see all of them.',
          'A blank field in our Westchester data means unknown, not no, so a run without the label may still have one.',
        ],
      ),
    });
  }
  return faqs;
}
