import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import { NYC_STATIC } from '@/lib/nycSeo';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';

export const metadata: Metadata = pageMeta({ ...NYC_STATIC['/dog-rules'], path: '/dog-rules' });

export default function DogRulesPage() {
  const rules = [
    'Dogs must always be under control of their owner.',
    'Dogs must wear a NYC license tag and a valid rabies tag.',
    'Dogs may not dig, chase, or harm wildlife; damage Park property; or interfere with other Park users.',
    'Always clean up after your dog, including brushed off hair.',
    'Respect signs, fences, and red flags indicating temporary closures.',
    'Owners may be fined for any violation.'
  ];

  const leashHours = [
    { label: 'Off leash', time: '6:00 am to 9:00 am and 9:00 pm to 1:00 am' },
    { label: 'Leashed', time: '9:00 am to 9:00 pm' }
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <Breadcrumbs path="/dog-rules" className="mb-6" items={[{ name: 'Home', href: '/' }, { name: 'NYC Dog Parks', href: '/parks' }, { name: 'Dog Rules' }]} />
      <h1 className="text-3xl font-bold text-gray-900 mb-6">2025 Guide to NYC Dog Rules</h1>

      <p className="text-gray-700 mb-8">
        This page summarizes citywide NYC Parks dog rules and the Central Park leash hours we publish for visitors planning off leash walks.
        It is not a substitute for posted signs at each park. For fenced dog runs with amenity filters, use the{' '}
        <Link href="/parks" className="text-pine-700 font-semibold hover:underline">
          NYC dog parks directory
        </Link>
        . Longer Q and A topics are collected under{' '}
        <Link href="/questions" className="text-pine-700 font-semibold hover:underline">
          dog park questions
        </Link>
        .
      </p>

      <h2 className="text-xl font-semibold text-gray-800 mb-4">City-wide Regulations</h2>
      <ul className="list-disc list-inside space-y-2 mb-8 text-gray-700">
        {rules.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>

      <h2 className="text-xl font-semibold text-gray-800 mb-4">Central Park Leash Hours</h2>
      <table className="w-full mb-8 text-sm">
        <tbody>
          {leashHours.map((row) => (
            <tr key={row.label} className="border-b last:border-0">
              <td className="py-2 font-medium text-gray-900">{row.label}</td>
              <td className="py-2 text-gray-700">{row.time}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="text-gray-600 mb-8">
        These regulations are enforced by NYC Parks across all boroughs. Individual parks may have additional rules or restricted areas, so always read the signs on site.
      </p>

      <h2 className="text-xl font-semibold text-gray-800 mb-4">Always-Leash Zones in Central Park</h2>
      <p className="text-gray-700 mb-4">Even during off-leash hours, dogs must stay on leash in the following locations:</p>
      <ul className="list-disc list-inside grid grid-cols-1 sm:grid-cols-2 gap-1 text-gray-700 mb-10">
        {[
          'Arthur Ross Pinetum',
          'Bridle Path (loop around Reservoir)',
          "Children's Glade",
          'Conservatory Garden',
          'East Green',
          'East Meadow Oval',
          'Kerbs Boathouse Plaza',
          'North Woods',
          'The Ramble',
          'Shakespeare Garden',
          'Strawberry Fields',
          'Turtle Pond Lawn',
          'West 86-90th Street Lawn',
          'All Central Park Drives'
        ].map((zone) => (
          <li key={zone}>{zone}</li>
        ))}
      </ul>

      <h2 className="text-xl font-semibold text-gray-800 mb-4">Westchester County leash note</h2>
      <p className="text-gray-700 mb-4">
        In Westchester County parks, dogs must be on a leash no longer than 6 feet, with a limit of 3 dogs per person, and waste must be picked up right away.
        Dogs are barred from nature preserves, picnic areas, playgrounds, Muscoot Farm, Playland Amusement Park, and several other listed sites.
        Town and village fenced dog runs can follow different local rules. Full town by town notes are on our{' '}
        <Link href="/westchester/dog-park-rules" className="text-pine-700 font-semibold hover:underline">
          Westchester dog park rules
        </Link>
        {' '}guide, drawn from the same county guidance used there.
      </p>
      <p className="text-gray-700">
        Browse verified{' '}
        <Link href="/westchester" className="text-pine-700 font-semibold hover:underline">
          Westchester dog runs
        </Link>
        {' '}when you need a fenced option north of the city, and check{' '}
        <Link href="/westchester/seasonal-conditions" className="text-pine-700 font-semibold hover:underline">
          seasonal conditions
        </Link>
        {' '}before planning a beach visit.
      </p>
    </div>
  );
}
