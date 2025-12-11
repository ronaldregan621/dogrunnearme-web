import { dogFriendlyTrails } from '@/data/dogFriendlyTrails';
import type { Metadata } from 'next';
import TrailCard from '@/components/TrailCard';

export const metadata: Metadata = {
  title: 'Paws on the Path: NYC\'s Top Dog-Friendly Trails',
  description: 'Discover the best dog-friendly hiking and walking trails in and around NYC. Find trails by difficulty, length, and location.',
};

export default function TrailsPage() {
  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Paws on the Path
          </h1>
          <p className="mt-4 text-xl text-gray-600">
            Explore the best dog-friendly hiking and walking trails in and around NYC.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dogFriendlyTrails.map((trail) => (
            <TrailCard key={trail.id} trail={trail} />
          ))}
        </div>
      </div>
    </div>
  );
} 