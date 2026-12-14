import { dogParks } from '@/data/dogParks';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Icon from '@/components/ui/Icon';
import ParkPhotoGallery from '@/components/ParkPhotoGallery';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import { pageMeta } from '@/lib/seo';
import { boroughSlug, nycParkDescription, nycParkJsonLd, nycParkTitle } from '@/lib/nycSeo';
import type { DogPark } from '@/types/dogPark';

type PageParams = { slug: string };

const FEATURE_LABELS: { key: keyof DogPark['features']; label: string }[] = [
  { key: 'separateAreas', label: 'separate areas for small and large dogs' },
  { key: 'waterFountain', label: 'a water fountain' },
  { key: 'shade', label: 'shade' },
  { key: 'seating', label: 'seating' },
  { key: 'agilityEquipment', label: 'agility equipment' },
  { key: 'doubleGates', label: 'double gates' },
  { key: 'wasteBags', label: 'waste bags' },
  { key: 'lighting', label: 'night lighting' },
];

const ACCESS_LABELS: { key: keyof DogPark['accessibility']; label: string }[] = [
  { key: 'wheelchairAccessible', label: 'wheelchair accessible entry' },
  { key: 'pavedPaths', label: 'paved paths' },
  { key: 'easyEntry', label: 'easy entry' },
];

const CROWD_LABEL: Record<DogPark['crowdLevel'], string> = {
  light: 'light',
  moderate: 'moderate',
  busy: 'busy',
};

function joinList(items: string[]): string {
  if (items.length === 0) return '';
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`;
}

function featureSentence(park: DogPark): string {
  const present = FEATURE_LABELS.filter(({ key }) => park.features[key]).map(({ label }) => label);
  if (present.length === 0) {
    return `Our directory does not list confirmed amenity flags for ${park.name} beyond the basics on this page.`;
  }
  return `${park.name} includes ${joinList(present)}.`;
}

function accessSentence(park: DogPark): string {
  const present = ACCESS_LABELS.filter(({ key }) => park.accessibility[key]).map(({ label }) => label);
  if (present.length === 0) {
    return `Accessibility details for ${park.name} are not listed as true in our directory data.`;
  }
  return `Accessibility notes in our data: ${joinList(present)}.`;
}

function statusSentence(park: DogPark): string {
  if (park.status === 'open') {
    return `${park.name} is listed as open in our directory.`;
  }
  if (park.status === 'closed') {
    return `${park.name} is listed as closed in our directory. Check on site before you go.`;
  }
  return `${park.name} is listed under maintenance in our directory. Check on site before you go.`;
}

export function generateStaticParams(): PageParams[] {
  return dogParks.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const { slug } = await params;
  const park = dogParks.find((p) => p.slug === slug);
  if (!park) return {};
  return pageMeta({ title: nycParkTitle(park), description: nycParkDescription(park), path: `/park/${park.slug}` });
}

export default async function Page({ params }: { params: Promise<PageParams> }) {
  const { slug } = await params;
  const park = dogParks.find((p) => p.slug === slug);
  if (!park) return notFound();

  const boroughPath = `/nyc/${boroughSlug(park.location.borough)}`;
  const otherInBorough = dogParks.filter(
    (p) => p.location.borough === park.location.borough && p.slug !== park.slug,
  );

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <JsonLd data={nycParkJsonLd(park)} />
        <Breadcrumbs
          path={`/park/${park.slug}`}
          className="mb-6"
          items={[
            { name: 'Home', href: '/' },
            { name: 'NYC Dog Parks', href: '/nyc' },
            { name: park.location.borough, href: boroughPath },
            { name: park.name },
          ]}
        />
        <h1 className="mb-2 text-3xl font-bold text-gray-900">{park.name}</h1>
        <p className="mb-4 text-gray-600">
          {park.location.address}, {park.location.borough}
        </p>

        <div data-page-unique className="prose prose-lg mb-8 max-w-none space-y-4 text-gray-700">
          <p>
            {park.name} is a dog park in {park.location.borough} at {park.location.address}.
            {' '}{statusSentence(park)}
            {' '}Posted hours in our data are {park.hours.open} to {park.hours.close}
            {park.hours.extendedHours
              ? ', and extended hours are marked as available for this park.'
              : '.'}
            {' '}Plan arrivals inside that window unless a posted sign on site says otherwise.
            Map coordinates in our directory: {park.location.coordinates.lat}, {park.location.coordinates.lng}.
          </p>
          <p>
            {featureSentence(park)} {accessSentence(park)} The crowd level listed for this park is {CROWD_LABEL[park.crowdLevel]}.
            Our directory also records a safety rating of {park.safety.rating.toFixed(1)} out of 5
            {park.safety.separateSmallDogArea ? ', with a separate small dog area marked as present' : ', without a separate small dog area flag'}
            {park.safety.regularMaintenance ? ', and regular maintenance marked as true' : ''}
            {park.safety.emergencyContact ? ', plus an emergency contact flag in the data' : ''}.
            Those values come from the NYC park records on this site. This page does not quote visitor reviews.
          </p>
          <p>
            Amenity checklist for {park.name} from our data:{' '}
            {FEATURE_LABELS.map(({ key, label }, i) => (
              <span key={key}>
                {i > 0 ? '; ' : ''}
                {label}: {park.features[key] ? 'yes' : 'not listed as present'}
              </span>
            ))}
            . Use the Directions button below for a Google Maps route to {park.location.address}.
          </p>
          <p>
            Directory id for this listing: {park.id}. Slug: {park.slug}. Borough label: {park.location.borough}.
            Status value: {park.status}. Crowd level value: {park.crowdLevel}.
            Open time value: {park.hours.open}. Close time value: {park.hours.close}.
            Safety rating value: {park.safety.rating.toFixed(1)}. Separate small dog area flag:{' '}
            {park.safety.separateSmallDogArea ? 'yes' : 'no'}. Regular maintenance flag:{' '}
            {park.safety.regularMaintenance ? 'yes' : 'no'}. Emergency contact flag:{' '}
            {park.safety.emergencyContact ? 'yes' : 'no'}.
            Wheelchair accessible: {park.accessibility.wheelchairAccessible ? 'yes' : 'no'}. Paved paths:{' '}
            {park.accessibility.pavedPaths ? 'yes' : 'no'}. Easy entry: {park.accessibility.easyEntry ? 'yes' : 'no'}.
          </p>
        </div>
        <p className="mb-8 text-gray-700">
          Compare nearby options on the{' '}
          <Link href={boroughPath} className="font-semibold text-pine-700 hover:underline">
            dog parks in {park.location.borough}
          </Link>
          {' '}page, or browse the full{' '}
          <Link href="/nyc" className="font-semibold text-pine-700 hover:underline">
            NYC dog parks hub
          </Link>
          {' '}and{' '}
          <Link href="/parks" className="font-semibold text-pine-700 hover:underline">
            parks directory
          </Link>
          . Citywide leash hours are on{' '}
          <Link href="/dog-rules" className="font-semibold text-pine-700 hover:underline">
            NYC dog rules
          </Link>
          . For county runs, see{' '}
          <Link href="/westchester" className="font-semibold text-pine-700 hover:underline">
            Westchester dog runs
          </Link>
          .
          {otherInBorough.length > 0 ? (
            <>
              {' '}Other {park.location.borough} listings:{' '}
              {otherInBorough.map((p, i) => (
                <span key={p.id}>
                  {i > 0 ? ', ' : ''}
                  <Link href={`/park/${p.slug}`} className="text-pine-700 hover:underline">
                    {p.name}
                  </Link>
                </span>
              ))}
              .
            </>
          ) : null}
        </p>

        <ParkPhotoGallery photoKey={park.slug} placeName={`${park.name} in ${park.location.borough}`} />

        <div className="mb-8">
          <a
            href={`https://maps.google.com/maps?q=${encodeURIComponent(`${park.name}, ${park.location.address}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Directions to ${park.name}`}
            className="inline-block border border-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-50 transition-colors"
          >
            Directions
          </a>
        </div>

        {/* Features */}
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Features</h2>
        <ul className="list-disc list-inside grid grid-cols-2 gap-2 mb-8">
          {Object.entries(park.features)
            .filter(([, val]) => val)
            .map(([key]) => (
              <li key={key} className="capitalize text-gray-700 text-sm">
                {key.replace(/([A-Z])/g, ' $1')}
              </li>
            ))}
        </ul>

        <div>
          <h3 className="mb-2 text-xl font-semibold text-gray-900">Accessibility</h3>
          <ul className="list-inside list-disc text-sm text-gray-700">
            {Object.entries(park.accessibility)
              .filter(([, val]) => val)
              .map(([key]) => (
                <li key={key} className="capitalize">
                  {key.replace(/([A-Z])/g, ' $1')}
                </li>
              ))}
          </ul>
        </div>

        {park.slug === 'prospect-park-dog-run' && (
          <div className="mt-12 border-t pt-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-3">Prospect Park Dog Beach</h2>
            <p className="text-gray-700 mb-3">
              Looking for a place for your pup to cool off? Explore the dog friendly water access inside Prospect Park,
              or read swimming rules on our swimming spots page for the same location.
            </p>
            <Link href="/park/prospect-park-dog-run/dog-beach" className="mr-4 inline-flex items-center gap-1.5 text-blue-600 font-semibold hover:underline">
              View Prospect Park Dog Beach
              <Icon icon={ArrowRight} size={20} />
            </Link>
            <Link href="/swimming/prospect-park-dog-beach" className="inline-flex items-center gap-1.5 text-green-700 font-semibold hover:underline">
              Swimming rules for Prospect Park Dog Beach
              <Icon icon={ArrowRight} size={20} />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
