import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import SponsorBlock from '@/components/westchester/SponsorBlock';
import PatioRulesGuidance from '@/components/directory/PatioRulesGuidance';
import RestaurantExplorer from '@/components/directory/RestaurantExplorer';
import { fitDescriptionVariants, fitTitle, itemListJsonLd, pageMeta } from '@/lib/seo';
import {
  allDogFriendlyRestaurants,
  dogFriendlyRestaurantHubPath,
  dogFriendlyRestaurantItemPath,
  dogFriendlyRestaurantsByType,
  dogFriendlyRestaurantsByRegion,
  dogFriendlyRestaurantsVerifiedDate,
  formatRestaurantDate,
  restaurantExplorerPlaces,
  restaurantSearchCenters,
  sortDogFriendlyRestaurants,
} from '@/lib/dogFriendlyRestaurants';

const listed = sortDogFriendlyRestaurants(allDogFriendlyRestaurants);
const westchester = dogFriendlyRestaurantsByRegion('westchester');
const fairfield = dogFriendlyRestaurantsByRegion('fairfield');
const restaurants = dogFriendlyRestaurantsByType('restaurant');
const cafes = dogFriendlyRestaurantsByType('cafe');
const breweries = dogFriendlyRestaurantsByType('brewery_bar');
const brunch = dogFriendlyRestaurantsByType('brunch');

export const metadata: Metadata = pageMeta({
  title: fitTitle([
    'Dog Friendly Restaurants Near Me',
    'Dog Friendly Restaurants Westchester and Fairfield',
  ]),
  description: fitDescriptionVariants([
    [
      [
        'Find dog friendly restaurants, cafes, and brewery patios in Westchester County NY and Fairfield County CT.',
      ],
      [
        'Search by town or ZIP and call ahead for patio rules.',
        'Map, filters, and near me search for local dining with dogs.',
        'Phone numbers and patio notes for nearby dog friendly spots.',
      ],
    ],
  ]),
  path: '/dog-friendly-restaurants',
});

export default function DogFriendlyRestaurantsHubPage() {
  const checked = formatRestaurantDate(dogFriendlyRestaurantsVerifiedDate);

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <JsonLd
          data={itemListJsonLd(
            'Dog friendly restaurants in Westchester and Fairfield County',
            listed.map((b) => ({ name: b.name, path: dogFriendlyRestaurantItemPath(b) })),
          )}
        />
        <Breadcrumbs
          path="/dog-friendly-restaurants"
          className="mb-6"
          items={[{ name: 'Home', href: '/' }, { name: 'Dog friendly restaurants' }]}
        />

        <h1 className="font-display text-4xl font-bold tracking-tight text-pine-950 sm:text-5xl">
          Dog friendly restaurants near me
        </h1>
        <p className="mt-4 text-lg text-ink-700">
          Restaurants, cafes, and brewery patios in Westchester County, NY and Fairfield County, CT that welcome dogs.{' '}
          {listed.length} listings. Checked {checked}.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Link
            href={dogFriendlyRestaurantHubPath('westchester')}
            className="rounded-xl border border-pine-200 bg-white p-5 shadow-1 transition-colors hover:border-pine-400"
          >
            <h2 className="font-semibold text-pine-950">Westchester County, NY</h2>
            <p className="mt-2 text-sm text-ink-700">
              {westchester.length} dog friendly restaurants, cafes, and brewery patios.
            </p>
          </Link>
          <Link
            href={dogFriendlyRestaurantHubPath('fairfield')}
            className="rounded-xl border border-pine-200 bg-white p-5 shadow-1 transition-colors hover:border-pine-400"
          >
            <h2 className="font-semibold text-pine-950">Fairfield County, CT</h2>
            <p className="mt-2 text-sm text-ink-700">
              {fairfield.length} listings in Stamford, Norwalk, Westport, and nearby towns.
            </p>
          </Link>
        </div>

        <ul className="mt-6 flex flex-wrap gap-3 text-sm text-ink-700">
          <li>
            {restaurants.length} restaurant{restaurants.length === 1 ? '' : 's'}
          </li>
          <li aria-hidden="true">·</li>
          <li>
            {cafes.length} cafe{cafes.length === 1 ? '' : 's'}
          </li>
          <li aria-hidden="true">·</li>
          <li>
            {breweries.length} brewer{breweries.length === 1 ? 'y' : 'ies'} and bar{breweries.length === 1 ? '' : 's'}
          </li>
          <li aria-hidden="true">·</li>
          <li>
            {brunch.length} brunch spot{brunch.length === 1 ? '' : 's'}
          </li>
        </ul>

        <div className="mt-12">
          <RestaurantExplorer
            places={restaurantExplorerPlaces}
            centers={restaurantSearchCenters}
            mapLabel="Dog friendly restaurants in Westchester and Fairfield County"
          />
        </div>

        <div className="mt-14">
          <PatioRulesGuidance />
        </div>

        <div className="mt-14">
          <SponsorBlock layout="wide" audience="local" category="restaurant" />
        </div>

        <p className="mt-12 text-sm text-ink-700">
          Looking for a place to play before lunch? See{' '}
          <Link href="/westchester" className="font-semibold text-pine-800 hover:underline">
            Westchester dog runs
          </Link>
          ,{' '}
          <Link href="/fairfield-county" className="font-semibold text-pine-800 hover:underline">
            Fairfield County dog parks
          </Link>
          ,{' '}
          <Link href="/dog-daycare" className="font-semibold text-pine-800 hover:underline">
            dog daycare
          </Link>
          , or{' '}
          <Link href="/dog-groomers" className="font-semibold text-pine-800 hover:underline">
            dog groomers
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
