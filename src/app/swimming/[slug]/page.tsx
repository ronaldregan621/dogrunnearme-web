import { dogSwimmingSpots } from '@/data/dogSwimmingSpots';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { SWIM_SEO } from '@/lib/nycSeo';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import SimplePlaceMap from '@/components/westchester/SimplePlaceMap';

type PageParams = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): PageParams[] {
  return dogSwimmingSpots.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const { slug } = await params;
  const spot = dogSwimmingSpots.find((s) => s.slug === slug);
  if (!spot) return {};
  const seo = SWIM_SEO[spot.slug] ?? { title: spot.seo.title, description: spot.seo.description };
  return pageMeta({ ...seo, path: `/swimming/${spot.slug}` });
}

export default async function SwimmingSpotDetailsPage({ params }: { params: Promise<PageParams> }) {
  const { slug } = await params;
  const spot = dogSwimmingSpots.find((s) => s.slug === slug);
  if (!spot) return notFound();

  const { lat, lng } = spot.location.coordinates;

  return (
    <div className="bg-gray-50 py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          path={`/swimming/${spot.slug}`}
          className="mb-6"
          items={[{ name: 'Home', href: '/' }, { name: 'Swimming', href: '/swimming' }, { name: spot.name }]}
        />
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">{spot.name}</h1>
          <p className="mt-2 text-lg text-gray-600">{spot.location.area}</p>
        </div>

        {Number.isFinite(lat) && Number.isFinite(lng) ? (
          <SimplePlaceMap lat={lat} lng={lng} label={`Map of ${spot.name}`} className="mb-8" />
        ) : null}

        <div className="rounded-lg bg-white p-8 shadow-md">
          <div className="mb-8 grid grid-cols-1 gap-8 text-center md:grid-cols-3">
            <div>
              <div className="text-sm font-semibold uppercase text-gray-500">Spot Type</div>
              <div className="text-2xl font-bold text-gray-900">{spot.type}</div>
            </div>
            <div>
              <div className="text-sm font-semibold uppercase text-gray-500">Water Quality</div>
              <div className="text-2xl font-bold text-gray-900">{spot.water_quality}</div>
            </div>
            <div>
              <div className="text-sm font-semibold uppercase text-gray-500">Primary Rule</div>
              <div className="text-lg text-gray-900">{spot.rules}</div>
            </div>
          </div>

          <div className="prose prose-lg max-w-none text-gray-700">
            <h2 className="text-2xl font-semibold text-gray-900">About this Spot</h2>
            <p>{spot.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
