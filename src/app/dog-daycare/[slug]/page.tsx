import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import SponsorBlock from '@/components/westchester/SponsorBlock';
import SimplePlaceMap from '@/components/westchester/SimplePlaceMap';
import PhoneFirstActions from '@/components/directory/PhoneFirstActions';
import GroomerListingCard from '@/components/directory/GroomerListingCard';
import { absUrl, pageMeta } from '@/lib/seo';
import { haversineMiles, formatMiles } from '@/lib/geo';
import {
  allDogDaycare,
  detailDogDaycare,
  dogDaycareDetailDescription,
  dogDaycareDetailTitle,
  dogDaycareHubPath,
  dogDaycarePath,
  formatDaycareDate,
  getDogDaycare,
  googleMapsDirectionsUrl,
  hasMapPin,
  needsAddressByPhone,
  relatedGroomerPath,
  typeStatusLabel,
  toDirectoryPlace,
} from '@/lib/dogDaycare';
import { buttonClass } from '@/components/ui/Button';

type PageParams = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): PageParams[] {
  return detailDogDaycare().map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const { slug } = await params;
  const b = getDogDaycare(slug);
  if (!b) return {};

  return pageMeta({
    title: dogDaycareDetailTitle(b),
    description: dogDaycareDetailDescription(b),
    path: dogDaycarePath(b),
  });
}

function localBusinessJsonLd(b: NonNullable<ReturnType<typeof getDogDaycare>>) {
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: b.name,
    url: absUrl(dogDaycarePath(b)),
    telephone: b.phone,
    description: b.summary,
  };
  if (b.address) {
    data.address = {
      '@type': 'PostalAddress',
      streetAddress: b.address.split(',')[0]?.trim(),
      addressLocality: b.town,
      addressRegion: b.state,
      addressCountry: 'US',
    };
  }
  if (hasMapPin(b)) {
    data.geo = {
      '@type': 'GeoCoordinates',
      latitude: b.latitude,
      longitude: b.longitude,
    };
  }
  if (b.hours_text) {
    data.openingHours = b.hours_text;
  }
  return data;
}

export default async function DogDaycareDetailPage({ params }: { params: Promise<PageParams> }) {
  const { slug } = await params;
  const b = getDogDaycare(slug);
  if (!b) return notFound();

  const hub = dogDaycareHubPath(b.region);
  const checked = formatDaycareDate(b.checked_date);
  const statusLabel = typeStatusLabel(b);
  const directionsUrl = googleMapsDirectionsUrl(b);
  const groomerPath = relatedGroomerPath(b);

  const nearestByDistance = allDogDaycare
    .filter((other) => other.slug !== b.slug && hasMapPin(other) && hasMapPin(b))
    .map((other) => ({
      other,
      miles: haversineMiles(b.latitude as number, b.longitude as number, other.latitude as number, other.longitude as number),
    }))
    .sort((a, c) => a.miles - c.miles)
    .slice(0, 3);

  return (
    <div className="bg-cream py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <JsonLd data={localBusinessJsonLd(b)} />
        <Breadcrumbs
          path={dogDaycarePath(b)}
          className="mb-6"
          items={[
            { name: 'Home', href: '/' },
            { name: 'Dog daycare', href: '/dog-daycare' },
            { name: b.region === 'westchester' ? 'Westchester' : 'Fairfield County', href: hub },
            { name: b.name },
          ]}
        />

        <div>
          <span className="inline-flex whitespace-nowrap rounded-md bg-cream px-2.5 py-1 text-xs font-semibold text-ink-800 ring-1 ring-inset ring-line">
            {statusLabel}
          </span>
        </div>

        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-pine-950">{b.name}</h1>
        <p className="mt-2 text-lg text-ink-700">
          {b.is_mobile
            ? `Dog training serving ${b.service_area?.slice(0, 6).join(', ') ?? b.town}${
                (b.service_area?.length ?? 0) > 6 ? ', and more' : ''
              }`
            : `${statusLabel} in ${b.town}, ${b.state}`}
        </p>

        <div className="mt-8">
          <PhoneFirstActions phone={b.phone} phoneDigits={b.phone_digits} directionsUrl={directionsUrl} />
          {b.booking_url ? (
            <a
              href={b.booking_url}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass('outline', 'lg', 'mt-3 w-full sm:w-auto')}
            >
              Book online
            </a>
          ) : null}
        </div>

        <dl className="mt-10 space-y-6">
          {b.address ? (
            <div>
              <dt className="text-sm font-semibold uppercase tracking-wide text-ink-500">Address</dt>
              <dd className="mt-1 text-ink-900">{b.address}</dd>
            </div>
          ) : needsAddressByPhone(b) ? (
            <div>
              <dt className="text-sm font-semibold uppercase tracking-wide text-ink-500">Address</dt>
              <dd className="mt-1 text-ink-900">
                {b.town}, {b.state}. Call for the address.
              </dd>
            </div>
          ) : null}
          {b.service_area?.length ? (
            <div>
              <dt className="text-sm font-semibold uppercase tracking-wide text-ink-500">Service area</dt>
              <dd className="mt-1 text-ink-900">{b.service_area.join(', ')}</dd>
            </div>
          ) : null}
          <div>
            <dt className="text-sm font-semibold uppercase tracking-wide text-ink-500">Phone</dt>
            <dd className="mt-1 text-ink-900">
              <a href={`tel:+1${b.phone_digits}`} className="font-semibold text-pine-800 hover:underline">
                {b.phone}
              </a>
            </dd>
          </div>
          {b.hours_text ? (
            <div>
              <dt className="text-sm font-semibold uppercase tracking-wide text-ink-500">Hours</dt>
              <dd className="mt-1 text-ink-900">{b.hours_text}</dd>
            </div>
          ) : null}
          {b.services_stated.length ? (
            <div>
              <dt className="text-sm font-semibold uppercase tracking-wide text-ink-500">Services</dt>
              <dd className="mt-1 text-ink-900">
                <ul className="list-disc space-y-1 pl-5">
                  {b.services_stated.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ) : null}
          {b.price_notes ? (
            <div>
              <dt className="text-sm font-semibold uppercase tracking-wide text-ink-500">Pricing</dt>
              <dd className="mt-1 text-ink-900">{b.price_notes}</dd>
            </div>
          ) : null}
          {b.requirements_stated ? (
            <div>
              <dt className="text-sm font-semibold uppercase tracking-wide text-ink-500">Vaccine and intake rules</dt>
              <dd className="mt-1 text-ink-900">{b.requirements_stated}</dd>
            </div>
          ) : null}
          {b.temperament_test_stated ? (
            <div>
              <dt className="text-sm font-semibold uppercase tracking-wide text-ink-500">Temperament evaluation</dt>
              <dd className="mt-1 text-ink-900">{b.temperament_test_stated}</dd>
            </div>
          ) : null}
        </dl>

        <p className="mt-8 text-ink-700">{b.summary}</p>

        {groomerPath ? (
          <p className="mt-6 text-sm text-ink-700">
            This location also has a{' '}
            <Link href={groomerPath} className="font-semibold text-pine-800 hover:underline">
              grooming page
            </Link>
            .
          </p>
        ) : null}

        {hasMapPin(b) ? (
          <div className="mt-8">
            <SimplePlaceMap lat={b.latitude as number} lng={b.longitude as number} label={`Map of ${b.name}`} />
          </div>
        ) : (
          <p className="mt-8 rounded-md bg-cream px-4 py-3 text-sm text-ink-700 ring-1 ring-inset ring-line">
            {b.is_mobile
              ? 'This trainer travels to you, so there is no shop map pin here.'
              : b.address
                ? 'A map pin is not available for this address.'
                : 'Call for the address before you visit. There is no map pin on this page.'}
          </p>
        )}

        <p className="mt-6 text-sm text-ink-600">
          Source:{' '}
          <a
            href={b.official_source_url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-pine-800 hover:underline"
          >
            {b.source_name}
          </a>
          {checked ? ` · Checked ${checked}` : ''}
        </p>

        {nearestByDistance.length ? (
          <div className="mt-12">
            <h2 className="font-display text-2xl font-bold text-pine-950">Nearby places</h2>
            <ul className="mt-4 space-y-4">
              {nearestByDistance.map(({ other, miles }) => (
                <li key={other.id}>
                  <GroomerListingCard
                    place={toDirectoryPlace(other)}
                    hoursLabel={typeStatusLabel(other)}
                    milesLabel={formatMiles(miles)}
                    hasDetailPage={other.has_detail_page}
                    officialUrl={other.official_source_url}
                    websiteLabel="Website"
                    callForAddress={!other.address && !other.is_mobile}
                  />
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-12">
          <SponsorBlock
            townSlug={b.town.toLowerCase().replace(/\s+/g, '-')}
            townName={b.town}
            category={b.types.includes('training') && !b.types.includes('daycare') ? 'trainer' : 'daycare'}
            audience="local"
          />
        </div>

        <p className="mt-12 text-sm text-ink-700">
          Back to{' '}
          <Link href={hub} className="font-semibold text-pine-800 hover:underline">
            {b.region === 'westchester' ? 'Westchester dog daycare' : 'Fairfield County dog daycare'}
          </Link>
          {' '}or the{' '}
          <Link href="/dog-daycare" className="font-semibold text-pine-800 hover:underline">
            full dog daycare directory
          </Link>
          . For dog runs near {b.town}, see{' '}
          <Link
            href={b.region === 'westchester' ? '/westchester' : '/fairfield-county'}
            className="font-semibold text-pine-800 hover:underline"
          >
            {b.region === 'westchester' ? 'Westchester dog runs' : 'Fairfield County dog parks'}
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
