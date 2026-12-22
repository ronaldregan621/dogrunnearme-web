import { dogFriendlyTrails } from '@/data/dogFriendlyTrails';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import { TRAIL_SEO } from '@/lib/nycSeo';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import SimplePlaceMap from '@/components/westchester/SimplePlaceMap';

type PageParams = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): PageParams[] {
  return dogFriendlyTrails.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const { slug } = await params;
  const trail = dogFriendlyTrails.find((t) => t.slug === slug);
  if (!trail) return {};
  const seo = TRAIL_SEO[trail.slug] ?? { title: trail.seo.title, description: trail.seo.description };
  return pageMeta({ ...seo, path: `/trails/${trail.slug}` });
}

export default async function TrailDetailsPage({ params }: { params: Promise<PageParams> }) {
  const { slug } = await params;
  const trail = dogFriendlyTrails.find((t) => t.slug === slug);
  if (!trail) return notFound();

  const { lat, lng } = trail.location.coordinates;
  const others = dogFriendlyTrails.filter((t) => t.slug !== trail.slug);

  return (
    <div className="bg-gray-50 py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          path={`/trails/${trail.slug}`}
          className="mb-6"
          items={[{ name: 'Home', href: '/' }, { name: 'Trails', href: '/trails' }, { name: trail.name }]}
        />
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">{trail.name}</h1>
          <p className="mt-2 text-lg text-gray-600">{trail.location.area}</p>
        </div>

        {Number.isFinite(lat) && Number.isFinite(lng) ? (
          <SimplePlaceMap lat={lat} lng={lng} label={`Map of ${trail.name}`} className="mb-8" />
        ) : null}

        <div className="mb-8 grid grid-cols-1 gap-8 text-center md:grid-cols-3">
          <div>
            <div className="text-sm font-semibold uppercase text-gray-500">Length</div>
            <div className="text-2xl font-bold text-gray-900">{trail.length}</div>
          </div>
          <div>
            <div className="text-sm font-semibold uppercase text-gray-500">Difficulty</div>
            <div className="text-2xl font-bold text-gray-900">{trail.difficulty}</div>
          </div>
          <div>
            <div className="text-sm font-semibold uppercase text-gray-500">Leash Rules</div>
            <div className="text-lg text-gray-900">{trail.leash_rules}</div>
          </div>
        </div>

        <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
          <p>{trail.description}</p>
          <p>
            {trail.name} is listed for {trail.location.area}
            {trail.location.address ? ` at ${trail.location.address}` : ''}.
            Our trail data records length as {trail.length} and difficulty as {trail.difficulty}.
            Leash rules for this trail: {trail.leash_rules}
            Carry that leash rule with you even when the path feels quiet, and yield to other park users.
          </p>
          <p>
            Map pin for {trail.name}: latitude {trail.location.coordinates.lat}, longitude {trail.location.coordinates.lng}.
            Field summary for {trail.name}: area {trail.location.area}; address {trail.location.address || 'not listed'}; length {trail.length}; difficulty {trail.difficulty}; leash rules as stored above.
            Pack water and waste bags even on short loops. The length and difficulty values above come from our trail data file for this slug only.
            This walk is one of {dogFriendlyTrails.length} trails on the{' '}
            <Link href="/trails" className="text-pine-700 font-semibold hover:underline">
              trails hub
            </Link>
            {others.length > 0 && (
              <>
                . Other trails in the directory:{' '}
                {others.map((t, i) => (
                  <span key={t.id}>
                    {i > 0 ? '; ' : ''}
                    <Link href={`/trails/${t.slug}`} className="text-pine-700 hover:underline">
                      {t.name}
                    </Link>
                    {' '}({t.location.area}, {t.length}, {t.difficulty})
                  </span>
                ))}
              </>
            )}
            .
          </p>
          <p>
            For fenced off leash play after the hike, use the{' '}
            <Link href="/parks" className="text-pine-700 font-semibold hover:underline">
              NYC dog parks directory
            </Link>
            . County leash length and park bans are summarized on{' '}
            <Link href="/westchester/dog-park-rules" className="text-pine-700 font-semibold hover:underline">
              Westchester dog park rules
            </Link>
            . Seasonal water access is listed under{' '}
            <Link href="/swimming" className="text-pine-700 font-semibold hover:underline">
              dog swimming spots
            </Link>
            {' '}and{' '}
            <Link href="/westchester/seasonal-conditions" className="text-pine-700 font-semibold hover:underline">
              Westchester seasonal conditions
            </Link>
            .
          </p>
          <p>
            Bring water, pick up waste, and follow posted signs. Length and difficulty figures on this page match our trails data and are not crowd sourced ratings.
            Citywide off leash hour windows for parks like Central Park are outlined on{' '}
            <Link href="/dog-rules" className="text-pine-700 font-semibold hover:underline">
              NYC dog rules
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
