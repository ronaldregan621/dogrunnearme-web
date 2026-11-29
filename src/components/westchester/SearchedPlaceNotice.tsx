'use client';

import { useSearchParams } from 'next/navigation';
import type { NearestPlace } from '@/lib/search';

// Shown on a town page when the visitor searched for a place with no page of its own (?from=<ZIP or place>).
// Only places listed in zips.json for this town can show, so the URL cannot put arbitrary text on the page.
export default function SearchedPlaceNotice({ townName, places }: { townName: string; places: NearestPlace[] }) {
  const params = useSearchParams();
  const from = params.get('from');
  const place = from ? places.find((p) => p.key === from) : undefined;
  if (!place) return null;
  return (
    <p role="status" className="mt-4 rounded-xl border border-[var(--wc-line)] bg-[var(--wc-green-soft)] px-4 py-3 text-[var(--wc-body)]">
      You searched for {place.place}
      {place.zip ? ` (${place.zip})` : ''}. {place.place} does not have its own page yet, so here is {townName}, the closest
      town page, about {place.miles.toFixed(1)} miles away in a straight line.
    </p>
  );
}
