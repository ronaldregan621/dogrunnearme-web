import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import SimplePlaceMap from '@/components/westchester/SimplePlaceMap';
import { fitDescriptionVariants, fitTitle, pageMeta } from '@/lib/seo';
import { SWIM_SEO } from '@/lib/nycSeo';
import {
  allSwimSpots,
  formatSwimCheckedDate,
  getSwimSpot,
  swimHubPath,
  swimPath,
} from '@/lib/swimming';

type PageParams = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): PageParams[] {
  return allSwimSpots.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const { slug } = await params;
  const spot = getSwimSpot(slug);
  if (!spot) return {};
  const nycSeo = SWIM_SEO[spot.slug];
  if (nycSeo) return pageMeta({ ...nycSeo, path: swimPath(spot.slug) });
  const place =
    spot.region === 'fairfield'
      ? `${spot.town} CT`
      : spot.region === 'westchester'
        ? `${spot.town} NY`
        : spot.town;
  return pageMeta({
    title: fitTitle([`${spot.name}: Dog Beach Guide`, `Dogs at ${spot.name}`]),
    description: fitDescriptionVariants([
      [
        [
          `${spot.name} in ${place}. ${spot.seasonal_dates ?? spot.type}. Leash and access rules from official sources.`,
        ],
        [spot.summary.slice(0, 90), 'Confirm current dates before you go.'],
      ],
    ]),
    path: swimPath(spot.slug),
  });
}

function Fact({ label, value }: { label: string; value: string | null | undefined }) {
  if (!value) return null;
  return (
    <div>
      <dt className="text-sm font-semibold uppercase tracking-wide text-ink-500">{label}</dt>
      <dd className="mt-1 text-ink-900">{value}</dd>
    </div>
  );
}

export default async function SwimmingSpotDetailsPage({ params }: { params: Promise<PageParams> }) {
  const { slug } = await params;
  const spot = getSwimSpot(slug);
  if (!spot) return notFound();

  const isProspectBeach = spot.slug === 'prospect-park-dog-beach';
  const h1 = isProspectBeach ? 'Swim at Prospect Park Dog Beach' : spot.name;

  const hub =
    spot.region === 'westchester'
      ? { href: swimHubPath('westchester'), label: 'Westchester dog beaches' }
      : spot.region === 'fairfield'
        ? { href: swimHubPath('fairfield'), label: 'Fairfield County dog beaches' }
        : { href: '/swimming', label: 'Swimming spots' };

  const related = allSwimSpots
    .filter((s) => s.slug !== spot.slug && s.region === spot.region)
    .slice(0, 4);

  const checked = formatSwimCheckedDate(spot.checked_date);

  return (
    <div className="bg-cream py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          path={swimPath(spot.slug)}
          className="mb-6"
          items={[
            { name: 'Home', href: '/' },
            { name: 'Swimming', href: '/swimming' },
            { name: hub.label, href: hub.href },
            { name: spot.name },
          ]}
        />

        <h1 className="font-display text-4xl font-bold tracking-tight text-pine-950">{h1}</h1>
        <p className="mt-2 text-lg text-ink-700">
          {spot.town}
          {spot.state ? `, ${spot.state}` : ''}
        </p>

        {spot.region !== 'nyc' ? (
          <p className="mt-6 rounded-md border border-sun-300 bg-sun-50 px-4 py-3 text-ink-800">
            Sand access only. Official pages do not confirm that dogs can swim here.
          </p>
        ) : null}

        {spot.latitude != null && spot.longitude != null ? (
          <SimplePlaceMap
            lat={spot.latitude}
            lng={spot.longitude}
            label={`Map of ${spot.name}`}
            className="mt-8"
          />
        ) : null}

        <p className="mt-8 text-ink-800 leading-relaxed">{spot.summary}</p>

        <dl className="mt-8 grid gap-6 sm:grid-cols-2">
          <Fact label="Type" value={spot.type} />
          <Fact label="Seasonal dates" value={spot.seasonal_dates} />
          <Fact label="Leash rules" value={spot.leash_rules} />
          <Fact label="Resident or permit" value={spot.resident_or_permit} />
          <Fact label="Parking" value={spot.parking} />
          <Fact label="Water access" value={spot.water_access} />
          <Fact label="Water quality" value={spot.water_quality} />
          <Fact label="Rules" value={spot.rules} />
          <Fact label="Address" value={spot.address || null} />
        </dl>

        {spot.notes ? <p className="mt-6 text-sm text-ink-700">{spot.notes}</p> : null}

        <div className="mt-8 border-t border-ink-100 pt-6 text-sm text-ink-700 space-y-2">
          {spot.official_source_url ? (
            <p>
              Official source
              {spot.source_name ? ` (${spot.source_name})` : ''}:{' '}
              <a
                href={spot.official_source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-pine-800 hover:underline"
              >
                {spot.official_source_url.replace(/^https?:\/\//, '')}
              </a>
            </p>
          ) : null}
          {checked ? <p>Last checked {checked}.</p> : null}
        </div>

        <div className="mt-10 space-y-3 text-ink-800">
          <p>
            Back to{' '}
            <Link href={hub.href} className="font-semibold text-pine-800 hover:underline">
              {hub.label}
            </Link>{' '}
            or the{' '}
            <Link href="/swimming" className="font-semibold text-pine-800 hover:underline">
              swimming hub
            </Link>
            .
          </p>
          {related.length > 0 ? (
            <p>
              Other listings nearby:{' '}
              {related.map((s, i) => (
                <span key={s.id}>
                  {i > 0 ? '; ' : ''}
                  <Link href={swimPath(s.slug)} className="font-semibold text-pine-800 hover:underline">
                    {s.name}
                  </Link>
                </span>
              ))}
              .
            </p>
          ) : null}
          {isProspectBeach ? (
            <p>
              Prospect Park also has a fenced run at{' '}
              <Link href="/park/prospect-park-dog-run" className="font-semibold text-pine-800 hover:underline">
                Prospect Park dog run
              </Link>
              .
            </p>
          ) : (
            <p>
              Pair a beach day with{' '}
              <Link href="/trails" className="font-semibold text-pine-800 hover:underline">
                dog friendly trails
              </Link>{' '}
              or a{' '}
              <Link href="/westchester" className="font-semibold text-pine-800 hover:underline">
                Westchester dog run
              </Link>
              .
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
