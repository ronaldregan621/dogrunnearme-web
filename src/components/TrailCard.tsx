'use client';

import Link from 'next/link';
import Image from 'next/image';
import { DogFriendlyTrail } from '@/types/dogFriendlyTrail';
import Icon from '@/components/ui/Icon';
import { ICONS } from '@/components/ui/icons';

interface TrailCardProps {
  trail: DogFriendlyTrail;
}

export default function TrailCard({ trail }: TrailCardProps) {
  const streetViewUrl = `https://maps.googleapis.com/maps/api/streetview?size=800x400&location=${trail.location.coordinates.lat},${trail.location.coordinates.lng}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}`;

  return (
    <div id={trail.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="h-40 w-full bg-gray-200 relative">
        <Image
          src={streetViewUrl}
          alt={`Street View of ${trail.name} near ${trail.location.address}`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="text-sm font-semibold text-blue-600 uppercase tracking-wide">
            {trail.location.area} · {trail.difficulty}
          </div>
        </div>

        <h3 className="text-lg font-semibold text-gray-900 line-clamp-2 mb-1">
          {trail.name}
        </h3>

        <p className="text-gray-600 text-sm mb-3">
          {trail.location.address}
        </p>

        <div className="flex flex-wrap gap-3 text-sm text-gray-700 mb-4">
          <span>Length: {trail.length}</span>
          <span className="text-gray-400">|</span>
          <span>{trail.leash_rules}</span>
        </div>

        <div className="flex gap-2">
          <Link
            href={`/trails/${trail.slug}`}
            className="flex-1 bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700 transition-colors"
          >
            View Details
          </Link>
          <a
            href={`https://maps.google.com/maps?q=${encodeURIComponent(`${trail.name}, ${trail.location.address}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Directions to ${trail.name}`}
            className="flex flex-1 items-center justify-center gap-1.5 border border-gray-300 text-gray-800 text-center py-2 rounded hover:bg-gray-50 transition-colors"
          >
            <Icon icon={ICONS.directions} size={16} />
            Directions
          </a>
        </div>
      </div>
    </div>
  );
} 