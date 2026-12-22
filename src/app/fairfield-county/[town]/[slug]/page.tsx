import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ExternalLink } from 'lucide-react';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import SimplePlaceMap from '@/components/westchester/SimplePlaceMap';
import JsonLd from '@/components/seo/JsonLd';
import Icon from '@/components/ui/Icon';
import Container from '@/components/ui/Container';
import { buttonClass } from '@/components/ui/Button';
import {
  fairfieldOpenParks,
  fairfieldParks,
  fairfieldStatusLabel,
  fairfieldTypeLabel,
  getFairfieldPark,
  type FairfieldPark,
} from '@/lib/fairfield';
import { fitDescriptionVariants, fitTitle, pageMeta } from '@/lib/seo';
import { displayHours, formatDate } from '@/lib/westchester';
import { OutboundTrackedLink } from '@/components/analytics/TrackedLinks';

type Params = { town: string; slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return fairfieldParks.map((p) => ({ town: p.townSlug, slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { town, slug } = await params;
  const park = getFairfieldPark(town, slug);
  if (!park) return {};
  const townInName = park.name.toLowerCase().includes(park.town.toLowerCase());
  return pageMeta({
    title: fitTitle(
      townInName
        ? [
            `${park.name}, Fairfield County CT`,
            `${park.name} in CT`,
            park.name,
          ]
        : [
            `${park.name} in ${park.town}, CT`,
            `${park.name} in ${park.town}`,
            park.name,
          ],
    ),
    description: fitDescriptionVariants([
      [
        [`${park.name} in ${park.town}, Fairfield County, CT. ${park.summary}`],
        [
          park.hours ? `Hours: ${park.hours}.` : 'Confirm hours on the official page.',
          `Checked ${formatDate(park.checked_date)}.`,
        ],
      ],
    ]),
    path: park.path,
  });
}

function Fact({ label, value }: { label: string; value: string }) {
  if (!value.trim()) return null;
  return (
    <div className="grid gap-1 border-b border-line py-4 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6">
      <dt className="font-semibold text-ink-900">{label}</dt>
      <dd className="text-ink-700">{value}</dd>
    </div>
  );
}

function parkJsonLd(park: FairfieldPark) {
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Park',
    name: park.name,
    description: park.summary,
    url: `https://www.dogrunnearme.com${park.path}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: park.address,
      addressLocality: park.town,
      addressRegion: 'CT',
      addressCountry: 'US',
    },
  };
  if (park.latitude != null && park.longitude != null) {
    data.geo = {
      '@type': 'GeoCoordinates',
      latitude: park.latitude,
      longitude: park.longitude,
    };
  }
  if (park.hours) data.openingHours = park.hours;
  return data;
}

export default async function FairfieldParkPage({ params }: { params: Promise<Params> }) {
  const { town, slug } = await params;
  const park = getFairfieldPark(town, slug);
  if (!park) return notFound();

  const nearby = fairfieldOpenParks
    .filter((p) => p.id !== park.id)
    .filter((p) => p.town === park.town || (park.latitude != null && p.latitude != null))
    .slice(0, 3);

  const otherTown = fairfieldOpenParks.filter((p) => p.id !== park.id && p.town !== park.town).slice(0, 3);
  const related = nearby.length >= 2 ? nearby : [...nearby, ...otherTown].slice(0, 3);

  return (
    <div className="bg-cream pb-16 pt-8">
      <Container>
        <JsonLd data={parkJsonLd(park)} />
        <Breadcrumbs
          path={park.path}
          className="mb-6"
          items={[
            { name: 'Home', href: '/' },
            { name: 'Dog parks', href: '/parks' },
            { name: 'Fairfield County', href: '/fairfield-county' },
            { name: park.name },
          ]}
        />

        <p className="eyebrow">{park.town}, CT · {fairfieldStatusLabel(park.status)}</p>
        <h1 className="mt-2 max-w-[20ch] text-h1 text-pine-900">{park.name}</h1>
        <p className="mt-4 max-w-2xl text-body-lg text-ink-700">{park.summary}</p>
        <p className="mt-2 text-sm text-ink-500">
          {fairfieldTypeLabel(park.type)}. Last checked {formatDate(park.checked_date)}.
        </p>

        {park.status === 'uncertain' ? (
          <div role="note" className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5 text-ink-800">
            <p className="font-semibold">Status not confirmed</p>
            <p className="mt-2">Call the city to confirm it is open before you go.</p>
          </div>
        ) : null}

        <div className="mt-8 flex flex-wrap gap-3">
          <OutboundTrackedLink
            href={park.official_source_url}
            destination={park.official_source_url}
            placement="fairfield_source"
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass('primary', 'md')}
          >
            Official source
            <Icon icon={ExternalLink} size={16} />
          </OutboundTrackedLink>
          <Link href="/parks" className={buttonClass('outline', 'md')}>
            All parks directory
          </Link>
        </div>

        <dl className="mt-10 rounded-xl border border-line bg-white px-5 shadow-1 md:px-8">
          <Fact label="Address" value={park.address} />
          <Fact label="Hours" value={displayHours(park.hours) || park.hours} />
          <Fact label="Access" value={park.access} />
          <Fact label="Permit or fee" value={park.permit_cost} />
          <Fact label="Resident rules" value={park.resident_rules} />
          <Fact label="Size" value={park.size} />
          <Fact label="Small dog area" value={park.small_dog_section} />
          <Fact label="Water" value={park.water} />
          <Fact label="Shade" value={park.shade} />
          <Fact label="Parking" value={park.parking} />
          <Fact label="Fenced" value={park.fenced} />
          <Fact label="Rules" value={park.status === 'uncertain' ? '' : park.rules_summary} />
          <Fact label="Notes" value={park.notes} />
        </dl>

        {park.latitude != null && park.longitude != null ? (
          <div className="mt-8 h-72">
            <SimplePlaceMap
              lat={park.latitude}
              lng={park.longitude}
              label={`${park.name} map`}
              className="h-full w-full"
            />
          </div>
        ) : null}

        <p className="mt-4 text-sm text-ink-500">
          Source:{' '}
          <a
            href={park.official_source_url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-pine-800 underline underline-offset-2"
          >
            {park.source_name}
          </a>
          . Checked {formatDate(park.checked_date)}.
        </p>

        {related.length > 0 ? (
          <section className="mt-12" aria-labelledby="nearby-ff">
            <h2 id="nearby-ff" className="text-h2 text-[1.5rem]">
              Other Fairfield County parks
            </h2>
            <ul className="mt-4 space-y-2">
              {related.map((p) => (
                <li key={p.id}>
                  <Link href={p.path} className="font-semibold text-pine-800 underline underline-offset-4">
                    {p.name}
                  </Link>
                  <span className="text-ink-600"> in {p.town}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <p className="mt-10 text-ink-700">
          Compare Westchester runs on{' '}
          <Link href="/westchester" className="font-semibold text-pine-800 underline underline-offset-4">
            /westchester
          </Link>
          , or browse every area on{' '}
          <Link href="/parks" className="font-semibold text-pine-800 underline underline-offset-4">
            /parks
          </Link>
          .
        </p>
      </Container>
    </div>
  );
}
