'use client';

import Link from 'next/link';
import { DogFriendlyTrail } from '@/types/dogFriendlyTrail';
import Icon from '@/components/ui/Icon';
import { ICONS } from '@/components/ui/icons';
import { DirectionsTrackedLink } from '@/components/analytics/TrackedLinks';

interface TrailCardProps {
  trail: DogFriendlyTrail;
}

export default function TrailCard({ trail }: TrailCardProps) {
  return (
    <div id={trail.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="p-4">
        <div className="mb-2 flex items-center justify-between">
          <div className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            {trail.location.area} · {trail.difficulty}
          </div>
        </div>

        <h3 className="mb-1 line-clamp-2 text-lg font-semibold text-gray-900">{trail.name}</h3>

        <p className="mb-3 text-sm text-gray-600">{trail.location.address}</p>

        <div className="mb-4 flex flex-wrap gap-3 text-sm text-gray-700">
          <span>Length: {trail.length}</span>
          <span className="text-gray-400">|</span>
          <span>{trail.leash_rules}</span>
        </div>

        <div className="flex gap-2">
          <Link
            href={`/trails/${trail.slug}`}
            className="flex-1 rounded bg-blue-600 py-2 text-center text-white transition-colors hover:bg-blue-700"
          >
            View Details
          </Link>
          <DirectionsTrackedLink
            href={`https://maps.google.com/maps?q=${encodeURIComponent(`${trail.name}, ${trail.location.address}`)}`}
            placeName={trail.name}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Directions to ${trail.name}`}
            className="flex flex-1 items-center justify-center gap-1.5 rounded border border-gray-300 py-2 text-center text-gray-800 transition-colors hover:bg-gray-50"
          >
            <Icon icon={ICONS.directions} size={16} />
            Directions
          </DirectionsTrackedLink>
        </div>
      </div>
    </div>
  );
}
