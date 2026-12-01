import { dogParks } from '@/data/dogParks';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { itemListJsonLd, pageMeta } from '@/lib/seo';
import { BOROUGHS, boroughDescription, boroughTitle } from '@/lib/nycSeo';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';

export const dynamicParams = false;

export async function generateStaticParams() {
  return BOROUGHS.map((b) => ({ borough: b.slug }));
}

function parksIn(label: string) {
  return dogParks.filter((p) => p.location.borough.toLowerCase() === label.toLowerCase());
}

export async function generateMetadata({ params }: { params: Promise<{ borough: string }> }): Promise<Metadata> {
  const { borough } = await params;
  const b = BOROUGHS.find((x) => x.slug === borough);
  if (!b) return {};
  return pageMeta({
    title: boroughTitle(b.name),
    description: boroughDescription(b.name, parksIn(b.name).map((p) => p.name)),
    path: `/nyc/${b.slug}`,
  });
}

export default async function BoroughParksPage({ params }: { params: Promise<{ borough: string }> }) {
  const { borough } = await params;
  const b = BOROUGHS.find((x) => x.slug === borough);
  if (!b) return notFound();
  const label = b.name;
  const parks = parksIn(label);
  const path = `/nyc/${b.slug}`;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <JsonLd data={itemListJsonLd(`Dog parks in ${label}`, parks.map((p) => ({ name: p.name, path: `/park/${p.slug}` })))} />
      <Breadcrumbs
        path={path}
        className="mb-6"
        items={[
          { name: 'Home', href: '/' },
          { name: 'NYC Dog Parks', href: '/parks' },
          { name: label },
        ]}
      />
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Dog Parks in {label}</h1>
      <p className="text-gray-600 mb-6">Find the top dog parks in {label}. Click any park for details, directions, and amenities.</p>
      <h2 className="sr-only">Dog parks and dog runs in {label}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {parks.map((park) => (
          <Link key={park.id} href={`/park/${park.slug}`} className="block p-4 bg-white rounded shadow hover:shadow-md transition">
            <div className="text-sm text-gray-500">{park.location.address}</div>
            <div className="text-lg font-semibold text-gray-900">{park.name}</div>
            <div className="text-sm text-gray-600 mt-1">Safety {park.safety.rating}/5 · {park.features.separateAreas ? 'Separate areas' : 'Single area'}</div>
          </Link>
        ))}
      </div>
      {parks.length === 0 && (
        <p className="text-gray-600">No parks found in {label} yet.</p>
      )}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-gray-900 mb-3">Other boroughs</h2>
        <ul className="flex flex-wrap gap-3">
          {BOROUGHS.filter((x) => x.slug !== b.slug).map((x) => (
            <li key={x.slug}>
              <Link href={`/nyc/${x.slug}`} className="text-pine-700 font-semibold hover:underline">
                Dog parks in {x.name}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/westchester" className="text-pine-700 font-semibold hover:underline">
              Westchester dog runs
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
