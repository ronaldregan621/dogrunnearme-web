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
  allLowCostVets,
  detailLowCostVets,
  formatLowCostVetDate,
  getLowCostVet,
  googleMapsDirectionsUrl,
  hasMapPin,
  lowCostVetDetailDescription,
  lowCostVetDetailTitle,
  lowCostVetHubPath,
  lowCostVetPath,
  needsAddressByPhone,
  serviceKindLabel,
  serviceStatusLabel,
  SERVICE_FILTER_LABELS,
  toDirectoryPlace,
  telHref,
} from '@/lib/lowCostVets';

type PageParams = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): PageParams[] {
  return detailLowCostVets().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getLowCostVet(slug);
  if (!p) return {};

  return pageMeta({
    title: lowCostVetDetailTitle(p),
    description: lowCostVetDetailDescription(p),
    path: lowCostVetPath(p),
  });
}

function localBusinessJsonLd(p: NonNullable<ReturnType<typeof getLowCostVet>>) {
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'VeterinaryCare',
    name: p.name,
    url: absUrl(lowCostVetPath(p)),
    description: p.summary,
  };
  if (p.phone) data.telephone = p.phone;
  if (p.address && !p.office_mailing_only) {
    data.address = {
      '@type': 'PostalAddress',
      streetAddress: p.address.split(',')[0]?.trim(),
      addressLocality: p.town,
      addressRegion: p.state,
      addressCountry: 'US',
    };
  }
  if (hasMapPin(p)) {
    data.geo = {
      '@type': 'GeoCoordinates',
      latitude: p.latitude,
      longitude: p.longitude,
    };
  }
  if (p.hours_text) {
    data.openingHours = p.hours_text;
  }
  return data;
}

export default async function LowCostVetDetailPage({ params }: { params: Promise<PageParams> }) {
  const { slug } = await params;
  const p = getLowCostVet(slug);
  if (!p) return notFound();

  const primaryMarket = p.markets.includes('westchester')
    ? 'westchester'
    : p.markets.includes('fairfield')
      ? 'fairfield'
      : 'westchester';
  const hub = lowCostVetHubPath(primaryMarket);
  const checked = formatLowCostVetDate(p.checked_date);
  const statusLabel = serviceStatusLabel(p);
  const kindLabel = serviceKindLabel(p);
  const directionsUrl = googleMapsDirectionsUrl(p);
  const phoneDigits = p.phone_digits;

  const nearestByDistance = allLowCostVets
    .filter((other) => other.slug !== p.slug && hasMapPin(other) && hasMapPin(p))
    .map((other) => ({
      other,
      miles: haversineMiles(
        p.latitude as number,
        p.longitude as number,
        other.latitude as number,
        other.longitude as number,
      ),
    }))
    .sort((a, c) => a.miles - c.miles)
    .slice(0, 3);

  return (
    <div className="bg-cream py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <JsonLd data={localBusinessJsonLd(p)} />
        <Breadcrumbs
          path={lowCostVetPath(p)}
          className="mb-6"
          items={[
            { name: 'Home', href: '/' },
            { name: 'Low cost vet care', href: '/low-cost-vets' },
            {
              name: primaryMarket === 'westchester' ? 'Westchester' : 'Fairfield County',
              href: hub,
            },
            { name: p.name },
          ]}
        />

        <div>
          <span className="inline-flex max-w-full rounded-md bg-cream px-2.5 py-1 text-xs font-semibold text-ink-800 ring-1 ring-inset ring-line">
            {statusLabel}
          </span>
        </div>

        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-pine-950">{p.name}</h1>
        <p className="mt-2 text-lg text-ink-700">
          {p.office_mailing_only
            ? p.outside_market_label || kindLabel
            : `${kindLabel} in ${p.town}, ${p.state}`}
        </p>

        {p.phone && phoneDigits ? (
          <div className="mt-8">
            <PhoneFirstActions
              phone={p.phone_ext ? `${p.phone} ext. ${p.phone_ext}` : p.phone}
              phoneDigits={phoneDigits}
              directionsUrl={directionsUrl}
            />
            {p.phone_ext ? (
              <p className="mt-2 text-sm text-ink-600">
                Ask for extension {p.phone_ext}, or use{' '}
                <a href={telHref(phoneDigits, p.phone_ext)} className="font-semibold text-pine-800 hover:underline">
                  this call link
                </a>
                .
              </p>
            ) : null}
          </div>
        ) : directionsUrl ? (
          <div className="mt-8">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-pine-800 px-5 text-sm font-semibold text-white hover:bg-pine-900"
            >
              Get directions
            </a>
          </div>
        ) : null}

        <dl className="mt-10 space-y-6">
          {p.address ? (
            <div>
              <dt className="text-sm font-semibold uppercase tracking-wide text-ink-500">
                {p.office_mailing_only ? 'Office mailing address' : 'Address'}
              </dt>
              <dd className="mt-1 text-ink-900">{p.address}</dd>
            </div>
          ) : needsAddressByPhone(p) ? (
            <div>
              <dt className="text-sm font-semibold uppercase tracking-wide text-ink-500">Address</dt>
              <dd className="mt-1 text-ink-900">
                {p.town}, {p.state}. Call for the address.
              </dd>
            </div>
          ) : null}
          {p.phone && phoneDigits ? (
            <div>
              <dt className="text-sm font-semibold uppercase tracking-wide text-ink-500">Phone</dt>
              <dd className="mt-1 text-ink-900">
                <a href={telHref(phoneDigits, p.phone_ext)} className="font-semibold text-pine-800 hover:underline">
                  {p.phone}
                  {p.phone_ext ? ` ext. ${p.phone_ext}` : ''}
                </a>
              </dd>
            </div>
          ) : null}
          {p.hours_text ? (
            <div>
              <dt className="text-sm font-semibold uppercase tracking-wide text-ink-500">Hours</dt>
              <dd className="mt-1 text-ink-900">{p.hours_text}</dd>
            </div>
          ) : null}
          {p.services.length ? (
            <div>
              <dt className="text-sm font-semibold uppercase tracking-wide text-ink-500">Services</dt>
              <dd className="mt-1 text-ink-900">
                {p.services.map((s) => SERVICE_FILTER_LABELS[s]).join(', ')}
              </dd>
            </div>
          ) : null}
          {p.eligibility_stated ? (
            <div>
              <dt className="text-sm font-semibold uppercase tracking-wide text-ink-500">Eligibility</dt>
              <dd className="mt-1 text-ink-900">{p.eligibility_stated}</dd>
            </div>
          ) : null}
          {p.price_notes ? (
            <div>
              <dt className="text-sm font-semibold uppercase tracking-wide text-ink-500">Prices</dt>
              <dd className="mt-1 text-ink-900">{p.price_notes}</dd>
            </div>
          ) : null}
          {p.services_stated.length ? (
            <div>
              <dt className="text-sm font-semibold uppercase tracking-wide text-ink-500">Services listed</dt>
              <dd className="mt-1 text-ink-900">
                <ul className="list-disc space-y-1 pl-5">
                  {p.services_stated.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ) : null}
        </dl>

        <p className="mt-8 text-ink-700">{p.summary}</p>

        {hasMapPin(p) ? (
          <div className="mt-8">
            <SimplePlaceMap lat={p.latitude as number} lng={p.longitude as number} label={`Map of ${p.name}`} />
          </div>
        ) : (
          <p className="mt-8 rounded-md bg-cream px-4 py-3 text-sm text-ink-700 ring-1 ring-inset ring-line">
            {p.office_mailing_only
              ? 'People do not visit this office for care. There is no map pin on this page.'
              : p.address
                ? 'There is no map pin on this page.'
                : `${p.town}, ${p.state}. Call for the address before you visit. There is no map pin on this page.`}
          </p>
        )}

        <p className="mt-6 text-sm text-ink-600">
          Source:{' '}
          <a
            href={p.official_source_url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-pine-800 hover:underline"
          >
            {p.source_name}
          </a>
          {checked ? ` · Checked ${checked}` : ''}
        </p>

        <p className="mt-4 text-sm text-ink-700">
          This page is not medical advice. For emergencies see{' '}
          <Link href="/emergency-vets" className="font-semibold text-pine-800 hover:underline">
            emergency vets
          </Link>
          .
        </p>

        {nearestByDistance.length ? (
          <div className="mt-12">
            <h2 className="font-display text-2xl font-bold text-pine-950">Nearby low cost options</h2>
            <ul className="mt-4 space-y-4">
              {nearestByDistance.map(({ other, miles }) => (
                <li key={other.id}>
                  <GroomerListingCard
                    place={toDirectoryPlace(other)}
                    hoursLabel={serviceStatusLabel(other)}
                    milesLabel={formatMiles(miles)}
                    hasDetailPage={other.has_detail_page}
                    officialUrl={other.website_url || other.official_source_url}
                    callForAddress={!other.address && !other.office_mailing_only}
                    websiteLabel="Official page"
                  />
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-12">
          <SponsorBlock
            townSlug={p.town.toLowerCase().replace(/\s+/g, '-')}
            townName={p.town}
            category="vet"
            audience="local"
          />
        </div>

        <p className="mt-12 text-sm text-ink-700">
          Back to{' '}
          <Link href={hub} className="font-semibold text-pine-800 hover:underline">
            {primaryMarket === 'westchester'
              ? 'Westchester low cost vet care'
              : 'Fairfield County low cost vet care'}
          </Link>{' '}
          or the{' '}
          <Link href="/low-cost-vets" className="font-semibold text-pine-800 hover:underline">
            full low cost vet care directory
          </Link>
          . For rabies proof and licensing see{' '}
          <Link href="/dog-licenses" className="font-semibold text-pine-800 hover:underline">
            dog licenses by town
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
