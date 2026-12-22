import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import SponsorBlock from '@/components/westchester/SponsorBlock';
import SimplePlaceMap from '@/components/westchester/SimplePlaceMap';
import PhoneFirstActions from '@/components/directory/PhoneFirstActions';
import DirectoryPlaceCard from '@/components/directory/DirectoryPlaceCard';
import { absUrl, fitDescriptionVariants, fitTitle, pageMeta } from '@/lib/seo';
import { haversineMiles, formatMiles } from '@/lib/geo';
import {
  allEmergencyVets,
  callBeforeDrivingNotice,
  emergencyVetHubPath,
  emergencyVetPath,
  formatEmergencyDate,
  getEmergencyVet,
  googleMapsDirectionsUrl,
  hoursStatusLabel,
  toDirectoryPlace,
} from '@/lib/emergencyVets';

type PageParams = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): PageParams[] {
  return allEmergencyVets.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const { slug } = await params;
  const h = getEmergencyVet(slug);
  if (!h) return {};

  const townKeyword =
    h.town === 'White Plains'
      ? 'Emergency Vet White Plains'
      : h.town === 'Norwalk'
        ? 'Emergency Vet Norwalk'
        : h.town === 'Stamford'
          ? 'Emergency Vet Stamford CT'
          : h.town === 'Greenwich'
            ? 'Emergency Vet Greenwich CT'
            : `Emergency Vet ${h.town}`;

  return pageMeta({
    title: fitTitle([townKeyword, `${h.name} Hours Phone`]),
    description: fitDescriptionVariants([
      [
        [
          `${h.name} in ${h.town}, ${h.state}. Phone, emergency hours, address, and directions. Call before you drive.`,
        ],
        [h.open_24_hours ? 'Listed as open 24 hours on the hospital site.' : h.hours_text.slice(0, 60)],
      ],
    ]),
    path: emergencyVetPath(h.slug),
  });
}

function veterinaryCareJsonLd(h: NonNullable<ReturnType<typeof getEmergencyVet>>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VeterinaryCare',
    name: h.name,
    url: absUrl(emergencyVetPath(h.slug)),
    telephone: h.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: h.address.split(',')[0]?.trim(),
      addressLocality: h.town,
      addressRegion: h.state,
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: h.latitude,
      longitude: h.longitude,
    },
    ...(h.open_24_hours ? { openingHours: 'Mo-Su 00:00-23:59' } : {}),
  };
}

export default async function EmergencyVetDetailPage({ params }: { params: Promise<PageParams> }) {
  const { slug } = await params;
  const h = getEmergencyVet(slug);
  if (!h) return notFound();

  const hub = emergencyVetHubPath(h.region);
  const checked = formatEmergencyDate(h.checked_date);
  const hoursLabel = hoursStatusLabel(h);
  const nearestByDistance = allEmergencyVets
    .filter((other) => other.slug !== h.slug)
    .map((other) => ({
      other,
      miles: haversineMiles(h.latitude, h.longitude, other.latitude, other.longitude),
    }))
    .sort((a, b) => a.miles - b.miles)
    .slice(0, 3);

  return (
    <div className="bg-cream py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <JsonLd data={veterinaryCareJsonLd(h)} />
        <Breadcrumbs
          path={emergencyVetPath(h.slug)}
          className="mb-6"
          items={[
            { name: 'Home', href: '/' },
            { name: 'Emergency vets', href: '/emergency-vets' },
            { name: h.region === 'westchester' ? 'Westchester' : 'Fairfield County', href: hub },
            { name: h.name },
          ]}
        />

        <p className="rounded-md border border-sun-300 bg-sun-100 px-4 py-3 text-sm font-semibold text-pine-950">
          {callBeforeDrivingNotice}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span
            className={
              h.open_24_hours
                ? 'inline-flex rounded-md bg-pine-100 px-2.5 py-1 text-xs font-semibold text-pine-900 ring-1 ring-inset ring-pine-200'
                : 'inline-flex rounded-md bg-cream px-2.5 py-1 text-xs font-semibold text-ink-800 ring-1 ring-inset ring-line'
            }
          >
            {hoursLabel}
          </span>
          {h.outside_market_label ? (
            <span className="inline-flex rounded-md bg-cream px-2.5 py-1 text-xs font-semibold text-ink-800 ring-1 ring-inset ring-line">
              {h.outside_market_label}
            </span>
          ) : null}
        </div>

        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-pine-950">{h.name}</h1>
        <p className="mt-2 text-lg text-ink-700">
          Emergency veterinary hospital in {h.town}, {h.state}
        </p>

        <div className="mt-8">
          <PhoneFirstActions
            phone={h.phone}
            phoneDigits={h.phone_digits}
            directionsUrl={googleMapsDirectionsUrl(h)}
          />
        </div>

        <dl className="mt-10 space-y-6">
          <div>
            <dt className="text-sm font-semibold uppercase tracking-wide text-ink-500">Address</dt>
            <dd className="mt-1 text-ink-900">{h.address}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold uppercase tracking-wide text-ink-500">Phone</dt>
            <dd className="mt-1 text-ink-900">
              <a href={`tel:+1${h.phone_digits}`} className="font-semibold text-pine-800 hover:underline">
                {h.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-sm font-semibold uppercase tracking-wide text-ink-500">Emergency hours</dt>
            <dd className="mt-1 text-ink-900">{h.hours_text}</dd>
            {!h.open_24_hours ? (
              <dd className="mt-1 text-sm text-ink-600">This listing is not labeled open 24 hours.</dd>
            ) : null}
          </div>
          <div>
            <dt className="text-sm font-semibold uppercase tracking-wide text-ink-500">Call ahead</dt>
            <dd className="mt-1 text-ink-900">{h.call_ahead}</dd>
          </div>
          {h.services_stated.length ? (
            <div>
              <dt className="text-sm font-semibold uppercase tracking-wide text-ink-500">Services stated by the hospital</dt>
              <dd className="mt-1 text-ink-900">
                <ul className="list-disc space-y-1 pl-5">
                  {h.services_stated.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ) : null}
          {h.accepts && h.accepts !== 'Not listed in detail on the source page checked' ? (
            <div>
              <dt className="text-sm font-semibold uppercase tracking-wide text-ink-500">Animals accepted</dt>
              <dd className="mt-1 text-ink-900">{h.accepts}</dd>
            </div>
          ) : null}
          {h.parking_notes && h.parking_notes !== 'Not listed on the source page checked' ? (
            <div>
              <dt className="text-sm font-semibold uppercase tracking-wide text-ink-500">Parking</dt>
              <dd className="mt-1 text-ink-900">{h.parking_notes}</dd>
            </div>
          ) : null}
          {h.notes ? (
            <div>
              <dt className="text-sm font-semibold uppercase tracking-wide text-ink-500">Note</dt>
              <dd className="mt-1 text-ink-900">{h.notes}</dd>
            </div>
          ) : null}
        </dl>

        <p className="mt-8 text-ink-700">{h.summary}</p>

        <div className="mt-8">
          <SimplePlaceMap lat={h.latitude} lng={h.longitude} label={`Map of ${h.name}`} />
        </div>

        <p className="mt-6 text-sm text-ink-600">
          Source:{' '}
          <a
            href={h.official_source_url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-pine-800 hover:underline"
          >
            {h.source_name}
          </a>
          {checked ? ` · Last verified ${checked}` : ''}
        </p>

        <div className="mt-12">
          <h2 className="font-display text-2xl font-bold text-pine-950">Nearby hospitals in this directory</h2>
          <ul className="mt-4 space-y-4">
            {nearestByDistance.map(({ other, miles }) => (
              <li key={other.id}>
                <DirectoryPlaceCard
                  place={toDirectoryPlace(other)}
                  hoursLabel={hoursStatusLabel(other)}
                  milesLabel={formatMiles(miles)}
                />
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12">
          <SponsorBlock townSlug={h.town.toLowerCase().replace(/\s+/g, '-')} townName={h.town} category="vet" />
          <p className="mt-3 text-xs text-ink-600">
            Sponsors are labeled and never change hospital order or emergency details.
          </p>
        </div>

        <p className="mt-12 text-sm text-ink-700">
          Back to{' '}
          <Link href={hub} className="font-semibold text-pine-800 hover:underline">
            {h.region === 'westchester' ? 'Westchester emergency vets' : 'Fairfield County emergency vets'}
          </Link>
          {' '}or the{' '}
          <Link href="/emergency-vets" className="font-semibold text-pine-800 hover:underline">
            full emergency vet directory
          </Link>
          . For dog runs near {h.town}, see{' '}
          <Link
            href={h.region === 'westchester' ? '/westchester' : '/fairfield-county'}
            className="font-semibold text-pine-800 hover:underline"
          >
            {h.region === 'westchester' ? 'Westchester dog runs' : 'Fairfield County dog parks'}
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
