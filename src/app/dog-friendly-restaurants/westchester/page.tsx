import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import SponsorBlock from '@/components/westchester/SponsorBlock';
import PatioRulesGuidance from '@/components/directory/PatioRulesGuidance';
import RestaurantExplorer from '@/components/directory/RestaurantExplorer';
import { fitDescriptionVariants, fitTitle, itemListJsonLd, pageMeta } from '@/lib/seo';
import {
  dogFriendlyRestaurantItemPath,
  dogFriendlyRestaurantsByRegion,
  dogFriendlyRestaurantsVerifiedDate,
  formatRestaurantDate,
  restaurantSearchCenters,
  toExplorerPlace,
} from '@/lib/dogFriendlyRestaurants';

const businesses = dogFriendlyRestaurantsByRegion('westchester');
const places = businesses.map(toExplorerPlace);
const centers = restaurantSearchCenters.filter((c) => c.state === 'NY');

export const metadata: Metadata = pageMeta({
  title: fitTitle(['Dog Friendly Restaurants in Westchester NY', 'Westchester Dog Friendly Restaurants']),
  description: fitDescriptionVariants([
    [
      ['Dog friendly restaurants, cafes, and brewery patios in Westchester County NY.'],
      [
        'Search by town or ZIP and call ahead for patio rules.',
        'Find dog friendly brunch and outdoor dining near you.',
        'Map and filters for Westchester dog friendly dining.',
      ],
    ],
  ]),
  path: '/dog-friendly-restaurants/westchester',
});

export default function WestchesterDogFriendlyRestaurantsPage() {
  const checked = formatRestaurantDate(dogFriendlyRestaurantsVerifiedDate);

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <JsonLd
          data={itemListJsonLd(
            'Dog friendly restaurants in Westchester County NY',
            businesses.map((b) => ({ name: b.name, path: dogFriendlyRestaurantItemPath(b) })),
          )}
        />
        <Breadcrumbs
          path="/dog-friendly-restaurants/westchester"
          className="mb-6"
          items={[
            { name: 'Home', href: '/' },
            { name: 'Dog friendly restaurants', href: '/dog-friendly-restaurants' },
            { name: 'Westchester' },
          ]}
        />

        <h1 className="font-display text-4xl font-bold tracking-tight text-pine-950 sm:text-5xl">
          Dog friendly restaurants in Westchester NY
        </h1>
        <p className="mt-4 text-lg text-ink-700">
          {businesses.length} restaurants, cafes, and brewery patios that welcome dogs in Westchester County towns.
          Checked {checked}.
        </p>

        <div className="mt-10">
          <RestaurantExplorer
            places={places}
            centers={centers}
            mapLabel="Dog friendly restaurants in Westchester County"
            nearMeTitle="Find Westchester dog friendly restaurants near me"
          />
        </div>

        <div className="mt-14">
          <PatioRulesGuidance />
        </div>

        <div className="mt-14">
          <SponsorBlock layout="wide" audience="local" category="restaurant" />
        </div>

        <p className="mt-12 text-sm text-ink-700">
          Also see{' '}
          <Link
            href="/dog-friendly-restaurants/fairfield-county"
            className="font-semibold text-pine-800 hover:underline"
          >
            dog friendly restaurants in Fairfield County
          </Link>
          ,{' '}
          <Link href="/westchester" className="font-semibold text-pine-800 hover:underline">
            Westchester dog runs
          </Link>
          , and{' '}
          <Link href="/dog-daycare/westchester" className="font-semibold text-pine-800 hover:underline">
            Westchester dog daycare
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
