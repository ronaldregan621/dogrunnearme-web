// Thin SEO adapter for the existing NYC pages. The NYC data files in src/data stay as they are;
// this file only supplies titles (50 to 60 characters) and descriptions (150 to 160 characters)
// written to the house rules (no dashes, plain wording, facts taken from the NYC data only).

import type { DogPark } from '@/types/dogPark';
import { SITE_URL, fitDescriptionVariants, fitTitle, type Optional } from './seo';

/** Hours line for NYC listings. Avoids "X to " when close is blank. */
export function formatNycHours(park: Pick<DogPark, 'hours'>): string {
  const open = (park.hours.open || '').trim();
  const close = (park.hours.close || '').trim();
  if (!open) return 'Hours not listed';
  if (!close) return open;
  if (/during/i.test(open) || /until/i.test(open)) return open;
  return `${open} to ${close}`;
}

export interface SeoText {
  title: string;
  description: string;
}

export const BOROUGHS: { slug: string; name: string }[] = [
  { slug: 'manhattan', name: 'Manhattan' },
  { slug: 'brooklyn', name: 'Brooklyn' },
  { slug: 'queens', name: 'Queens' },
  { slug: 'bronx', name: 'Bronx' },
  { slug: 'staten-island', name: 'Staten Island' },
];

export function boroughSlug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

const runName = (p: DogPark) => (/dog (run|park)/i.test(p.name) ? p.name : `${p.name} Dog Run`);

/** "the Bronx" in running text; the other boroughs as named. */
export const boroughPhrase = (name: string) => (name === 'Bronx' ? 'the Bronx' : name);

// The NYC park pages show features, accessibility, directions and (for some parks) photos, not hours,
// so titles and descriptions promise only amenities and directions.
export function nycParkTitle(p: DogPark): string {
  const n = runName(p);
  const b = p.location.borough;
  return fitTitle([
    `${n}, ${b}: Amenities and Directions`,
    `${n}, ${b} NYC: Amenities and Directions`,
    `${n} in ${b}, NYC: Amenities`,
    `${n}, ${b}: Amenities`,
    `${n}, ${b} NYC`,
    `${n}`,
  ]);
}

const FEATURE_WORDS: [keyof DogPark['features'], string][] = [
  ['separateAreas', 'separate areas for small and large dogs'],
  ['waterFountain', 'a water fountain'],
  ['shade', 'shade'],
  ['seating', 'seating'],
  ['doubleGates', 'double gates'],
  ['lighting', 'night lighting'],
];

function join(items: string[]): string {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

export function nycParkDescription(p: DogPark): string {
  const n = runName(p);
  const b = boroughPhrase(p.location.borough);
  const feats = FEATURE_WORDS.filter(([k]) => p.features[k]).map(([, w]) => w);
  const featSentence = (k: number) => (feats.length ? `It has ${join(feats.slice(0, k))}.` : '');
  const opt = (k: number): Optional[] => [
    featSentence(k),
    ['See amenities and directions.', 'With directions.'],
    'Part of our NYC dog park guide.',
  ];
  return fitDescriptionVariants(
    [6, 5, 4, 3, 2, 1].flatMap((k): [string[], Optional[]][] => [
      [[`${n} in ${b}, New York City.`], opt(k)],
      [[`${n} is a dog run in ${b}, New York City.`], opt(k)],
    ]),
  );
}

export function nycParkJsonLd(p: DogPark) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Park',
    additionalType: 'https://en.wikipedia.org/wiki/Dog_park',
    name: p.name,
    url: `${SITE_URL}/park/${p.slug}`,
    address: { '@type': 'PostalAddress', streetAddress: p.location.address, addressRegion: 'NY', addressCountry: 'US' },
    geo: { '@type': 'GeoCoordinates', latitude: p.location.coordinates.lat, longitude: p.location.coordinates.lng },
  };
}

export function boroughTitle(name: string): string {
  const place = boroughPhrase(name);
  return fitTitle([`Dog Parks in ${place}, NYC: Dog Runs Near You`, `Dog Parks ${name}: NYC Dog Runs Near You`, `Dog Parks in ${place}: NYC Dog Runs`]);
}

export function boroughDescription(name: string, parkNames: string[]): string {
  const place = boroughPhrase(name);
  const base = `Dog parks in ${place}, New York City`;
  const opt: Optional[] = [
    ['See the features and directions for each dog run.', 'See features and directions.', 'Directions included.'],
    'Part of our NYC dog park guide.',
    'Plus links to every other borough.',
    'Also see our Westchester dog runs.',
  ];
  return fitDescriptionVariants([
    [[`${base}: ${join(parkNames)}.`], opt],
    [[`${base}: ${join(parkNames.slice(0, 3))} and more.`], opt],
    [[`${base}.`, `We list the dog runs in ${place} with their features and directions.`], opt],
  ]);
}

export const NYC_STATIC: Record<string, SeoText> = {
  '/parks': {
    title: 'Dog Park Near Me: Westchester, Fairfield, NYC',
    description:
      'Find a dog park near you in Westchester County, Fairfield County CT, and New York City. Filter by area, sort near me, and open sourced hours and permit notes.',
  },
  '/trails': {
    title: 'Dog Friendly Trails in and Around NYC | DogRunNearMe',
    description:
      'Dog friendly hiking trails in and around New York City, from the Prospect Park Bridle Path to Inwood Hill Park, with length, difficulty and leash rules.',
  },
  '/swimming': {
    title: 'Where Dogs Can Swim in and Around NYC | DogRunNearMe',
    description:
      'Spots where dogs can swim in and around New York City, from Prospect Park Dog Beach to Plumb Beach and Montauk, with the posted rules and seasons for each spot.',
  },
  '/questions': {
    title: 'Dog Park Questions and Answers for Owners | DogRunNearMe',
    description:
      'Plain answers to common dog park questions: whether dog parks are a good idea, how long to stay, how to socialize your dog without one, and what trainers say.',
  },
  '/faq': {
    title: 'Dog Park FAQ: Finding a Dog Run Near You | DogRunNearMe',
    description:
      'Answers about finding a dog park near you, the difference between a dog park and a dog run, indoor dog parks in NYC, and what makes a park good for dogs.',
  },
  '/dog-rules': {
    title: 'NYC Dog Rules: Leash Hours and Park Rules | DogRunNearMe',
    description:
      'New York City dog rules in one place: city wide park regulations, Central Park off leash hours, and the Central Park areas where dogs must stay on a leash.',
  },
  '/park/prospect-park-dog-run/dog-beach': {
    title: 'Prospect Park Dog Beach in Brooklyn: Rules and Tips',
    description:
      'Prospect Park Dog Beach in Brooklyn is a popular spot for dogs to cool off. See what to know before you go, the nearby Prospect Park Dog Run and directions.',
  },
};

export const QUESTION_SEO: Record<string, SeoText> = {
  'why-say-no-to-dog-parks': {
    title: 'Why Say No to Dog Parks? The Main Concerns Explained',
    description:
      'Why some dog owners avoid dog parks: worries about aggressive dogs, disease, and little supervision, plus how a busy park can affect puppies and anxious dogs.',
  },
  'where-to-bring-dogs-to-play': {
    title: 'Where to Bring Dogs to Play: Options Beyond Dog Parks',
    description:
      'Places to bring your dog to play besides a dog park, including daycares, playgroups, beaches, trails, rentable private yards and dog friendly cafes and shops.',
  },
  'is-dog-park-good-idea': {
    title: 'Is a Dog Park a Good Idea for Your Dog? | DogRunNearMe',
    description:
      'Whether a dog park is a good idea depends on your dog. See which dogs do well, the benefits of exercise and play, and why a quiet first visit helps you decide.',
  },
  'where-dogs-play-with-others': {
    title: 'Where Can My Dog Play With Other Dogs? | DogRunNearMe',
    description:
      'Safe places for your dog to play with other dogs: supervised daycares, playdates in fenced yards, training classes with play time, meetup groups and dog gyms.',
  },
  'why-people-say-dog-parks-bad': {
    title: 'Why Do People Say Dog Parks Are Bad? | DogRunNearMe',
    description:
      'The common criticisms of dog parks explained: dog fights, disease, bad habits learned from other dogs and owners who do not watch closely, and how to judge it.',
  },
  'why-trainers-dont-recommend-parks': {
    title: 'Why Trainers Do Not Recommend Dog Parks | DogRunNearMe',
    description:
      'Why many dog trainers steer owners away from dog parks: dogs can pick up bad habits, play gets rough, and a crowded park makes training hard to keep up with.',
  },
  'are-dog-parks-okay': {
    title: 'Are Dog Parks Okay for Dogs? How to Decide | DogRunNearMe',
    description:
      'Dog parks suit confident, well socialized dogs with good recall and a friendly play style. Learn the signs that a dog park is or is not right for your dog.',
  },
  'socialize-without-dog-park': {
    title: 'How to Socialize Your Dog Without a Dog Park | DogRunNearMe',
    description:
      'Ways to socialize your dog without a dog park, from puppy classes and structured training groups to calm one on one playdates with dogs you already know well.',
  },
  'dog-friendly-public-places': {
    title: 'Can You Take Your Dog to Public Places? | DogRunNearMe',
    description:
      'Many public places welcome dogs, including pet stores, restaurant patios and farmers markets. Learn what to check before you bring your dog somewhere new.',
  },
  'where-to-socialize-with-people': {
    title: 'Where Can I Take My Dog to Meet People? | DogRunNearMe',
    description:
      'Good places to help your dog meet people in a calm and positive way, including pet stores, outdoor cafes and farmers markets, with tips for a relaxed visit.',
  },
  'dog-park-downsides': {
    title: 'What Are the Downsides of Dog Parks? | DogRunNearMe',
    description:
      'The main downsides of dog parks: exposure to disease, the risk of dog fights, and bad behaviors learned from other dogs. Learn how to lower the risk if you go.',
  },
  'is-it-good-for-dogs-to-go-to-parks': {
    title: 'Is It Good for Dogs to Go to Dog Parks? | DogRunNearMe',
    description:
      'Dog parks are good for confident, social dogs that need off leash exercise and enjoy other dogs. See which dogs do well there and which ones should skip it.',
  },
  'how-long-at-dog-park': {
    title: 'How Long Should a Dog Spend at the Dog Park? | DogRunNearMe',
    description:
      'Most dogs do well with a visit of 30 to 45 minutes at the dog park. Learn how age and energy level change that, and the signs that your dog has had enough.',
  },
  'why-vets-not-recommend-dog-parks': {
    title: 'Why Do Vets Not Recommend Dog Parks? | DogRunNearMe',
    description:
      'Why some veterinarians are wary of dog parks: the spread of disease and parasites, and injuries from fights and rough play. Learn how to keep your dog safer.',
  },
  'what-is-3-3-3-rule': {
    title: 'What Is the 3 3 3 Rule for Adopted Dogs? | DogRunNearMe',
    description:
      'The 3 3 3 rule describes how a newly adopted dog settles in: the first 3 days, the first 3 weeks and the first 3 months. Learn what to expect at each stage.',
  },
  'can-my-dog-play-with-others': {
    title: 'Can My Dog Play With Other Dogs? What to Check First',
    description:
      'Most dogs can play with other dogs when they are socialized, vaccinated and matched with the right playmates. Learn the signs of good play and when to stop.',
  },
  'what-is-7-7-7-rule': {
    title: 'What Is the 7 7 7 Rule for Puppies? | DogRunNearMe',
    description:
      'The 7 7 7 rule suggests a puppy meets 7 new surfaces, 7 new places and 7 kinds of people early on. Learn how this kind of variety helps a puppy grow confident.',
  },
  'play-with-shelter-dogs': {
    title: 'Can You Go to Shelters to Play With Dogs? | DogRunNearMe',
    description:
      'Many animal shelters welcome volunteers who walk, play with and help train dogs. Learn how shelter volunteering works and what to expect on your first visit.',
  },
};

export const TRAIL_SEO: Record<string, SeoText> = {
  'prospect-park-bridle-path': {
    title: 'Prospect Park Bridle Path With Dogs, Brooklyn | DogRunNearMe',
    description:
      'The Prospect Park Bridle Path is a 3.5 mile easy loop in Brooklyn, mostly flat with paved and unpaved sections. Dogs must stay on a leash at all times.',
  },
  'van-cortlandt-park-john-muir-trail': {
    title: 'John Muir Trail in Van Cortlandt Park With Your Dog',
    description:
      'The John Muir Trail in Van Cortlandt Park is a 1.5 mile moderate loop in the Bronx with hills and rocky paths. Dogs must be on a leash no longer than 6 feet.',
  },
  'inwood-hill-park-hiking-trail': {
    title: 'Inwood Hill Park Hiking Trail With Dogs, Manhattan',
    description:
      'A 2 mile moderate loop through the last natural forest in Manhattan, with views of the Hudson River. Leash required, with off leash hours in designated areas.',
  },
};

export const SWIM_SEO: Record<string, SeoText> = {
  'prospect-park-dog-beach': {
    title: 'Prospect Park Dog Beach: Where Dogs Swim in Brooklyn',
    description:
      'Prospect Park Dog Beach is a swimming area for dogs by the Long Meadow in Brooklyn. Dogs can be off leash in the Long Meadow before 9 a.m. and after 9 p.m.',
  },
  'plumb-beach': {
    title: 'Plumb Beach With Dogs: Brooklyn Beach Rules | DogRunNearMe',
    description:
      'Plumb Beach in Brooklyn is a calm, shallow shoreline on the Rockaway Inlet. Dogs are allowed on the sand and in the water from October 1 to May 1, on a leash.',
  },
  'montauk-beaches': {
    title: 'Montauk Beaches With Dogs: Off Season Rules | DogRunNearMe',
    description:
      'Montauk beaches are well known for welcoming dogs. Rules vary by beach, and dogs are generally allowed off leash on ocean beaches from October 1 to May 1.',
  },
};
