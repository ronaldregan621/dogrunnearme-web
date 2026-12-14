import { dogFriendlyTrails } from '@/data/dogFriendlyTrails';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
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

        <div className="prose prose-lg max-w-none text-gray-700">
          <p>{trail.description}</p>
        </div>
      </div>
    </div>
  );
}
