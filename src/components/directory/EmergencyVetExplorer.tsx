'use client';

import { useMemo, useState } from 'react';
import DirectoryMap from '@/components/directory/DirectoryMap';
import DirectoryNearMe from '@/components/directory/DirectoryNearMe';
import DirectoryPlaceCard from '@/components/directory/DirectoryPlaceCard';
import type { DirectoryMapPlace } from '@/lib/directoryTypes';
import type { SearchCenter } from '@/lib/emergencyVets';
import { resolveEmergencySearchQuery } from '@/lib/emergencyVets';

export default function EmergencyVetExplorer({
  places,
  centers,
  mapLabel,
}: {
  places: DirectoryMapPlace[];
  centers: SearchCenter[];
  mapLabel: string;
}) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const hoursLabelFor = useMemo(
    () => (place: DirectoryMapPlace) => place.statusText,
    [],
  );

  return (
    <div className="space-y-10">
      <DirectoryNearMe
        places={places}
        centers={centers}
        resolveQuery={resolveEmergencySearchQuery}
        hoursLabelFor={hoursLabelFor}
      />

      <div>
        <h2 className="font-display text-2xl font-bold text-pine-950">Map of emergency hospitals</h2>
        <p className="mt-2 text-sm text-ink-700">Pins mark hospitals in this directory. Open a pin for the detail page.</p>
        <div className="mt-4">
          <DirectoryMap places={places} label={mapLabel} activeId={activeId} />
        </div>
      </div>

      <div>
        <h2 className="font-display text-2xl font-bold text-pine-950">All listed hospitals</h2>
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {places.map((place) => (
            <li
              key={place.id}
              onMouseEnter={() => setActiveId(place.id)}
              onMouseLeave={() => setActiveId(null)}
              onFocus={() => setActiveId(place.id)}
              onBlur={() => setActiveId(null)}
            >
              <DirectoryPlaceCard place={place} hoursLabel={place.statusText} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
