import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import SimplePlaceMap from '@/components/westchester/SimplePlaceMap';
import { fitDescriptionVariants, fitTitle, pageMeta } from '@/lib/seo';
import { TRAIL_SEO } from '@/lib/nycSeo';
import {
  allTrails,
  formatCheckedDate,
  getTrail,
  trailHubPath,
  trailPath,
} from '@/lib/trails';

type PageParams = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): PageParams[] {
  return allTrails.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const { slug } = await params;
  const trail = getTrail(slug);
  if (!trail) return {};
  const nycSeo = TRAIL_SEO[trail.slug];
  if (nycSeo) return pageMeta({ ...nycSeo, path: trailPath(trail.slug) });
  const place =
    trail.region === 'fairfield'
      ? `${trail.town} CT`
      : trail.region === 'westchester'
        ? `${trail.town} NY`
        : trail.town;
  return pageMeta({
    title: fitTitle([`${trail.name}: Dog Friendly Trail`, `Dog Friendly Hike at ${trail.name}`]),
    description: fitDescriptionVariants([
      [
        [
          `${trail.name} in ${place}. ${trail.length}. ${trail.leash_rule.slice(0, 80)}${trail.leash_rule.length > 80 ? '.' : ''}`,
        ],
        [trail.summary.slice(0, 90), 'Confirm rules on the official source before you go.'],
      ],
    ]),
    path: trailPath(trail.slug),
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

export default async function TrailDetailsPage({ params }: { params: Promise<PageParams> }) {
  const { slug } = await params;
  const trail = getTrail(slug);
  if (!trail) return notFound();

  const hub =
    trail.region === 'westchester'
      ? { href: trailHubPath('westchester'), label: 'Westchester trails' }
      : trail.region === 'fairfield'
        ? { href: trailHubPath('fairfield'), label: 'Fairfield County trails' }
        : { href: '/trails', label: 'All trails' };

  const related = allTrails
    .filter((t) => t.slug !== trail.slug && t.region === trail.region)
    .slice(0, 4);

  const checked = formatCheckedDate(trail.checked_date);

  return (
    <div className="bg-cream py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          path={trailPath(trail.slug)}
          className="mb-6"
          items={[
            { name: 'Home', href: '/' },
            { name: 'Trails', href: '/trails' },
            { name: hub.label, href: hub.href },
            { name: trail.name },
          ]}
        />

        <h1 className="font-display text-4xl font-bold tracking-tight text-pine-950">{trail.name}</h1>
        <p className="mt-2 text-lg text-ink-700">
          {trail.town}
          {trail.state ? `, ${trail.state}` : ''}
        </p>

        {trail.latitude != null && trail.longitude != null ? (
          <SimplePlaceMap
            lat={trail.latitude}
            lng={trail.longitude}
            label={`Map of ${trail.name}`}
            className="mt-8"
          />
        ) : null}

        <p className="mt-8 text-ink-800 leading-relaxed">{trail.summary}</p>

        <dl className="mt-8 grid gap-6 sm:grid-cols-2">
          <Fact label="Length" value={trail.length} />
          <Fact label="Difficulty" value={trail.difficulty} />
          <Fact label="Surface" value={trail.surface} />
          <Fact label="Leash rule" value={trail.leash_rule} />
          <Fact label="Parking or pass" value={trail.parking} />
          <Fact label="Water" value={trail.water} />
          <Fact label="Shade" value={trail.shade} />
          <Fact label="Hours" value={trail.hours} />
          <Fact label="Address" value={trail.address || null} />
        </dl>

        {trail.notes ? <p className="mt-6 text-sm text-ink-700">{trail.notes}</p> : null}

        <div className="mt-8 border-t border-ink-100 pt-6 text-sm text-ink-700 space-y-2">
          {trail.official_source_url ? (
            <p>
              Official source
              {trail.source_name ? ` (${trail.source_name})` : ''}:{' '}
              <a
                href={trail.official_source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-pine-800 hover:underline"
              >
                {trail.official_source_url.replace(/^https?:\/\//, '')}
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
            <Link href="/trails" className="font-semibold text-pine-800 hover:underline">
              trails hub
            </Link>
            .
          </p>
          {related.length > 0 ? (
            <p>
              Nearby listings:{' '}
              {related.map((t, i) => (
                <span key={t.id}>
                  {i > 0 ? '; ' : ''}
                  <Link href={trailPath(t.slug)} className="font-semibold text-pine-800 hover:underline">
                    {t.name}
                  </Link>
                </span>
              ))}
              .
            </p>
          ) : null}
          <p>
            Prefer a fenced run? See{' '}
            <Link href="/westchester" className="font-semibold text-pine-800 hover:underline">
              Westchester dog runs
            </Link>{' '}
            or{' '}
            <Link href="/swimming" className="font-semibold text-pine-800 hover:underline">
              dog beaches and swimming
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
