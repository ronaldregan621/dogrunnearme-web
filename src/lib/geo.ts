// Pure distance helpers. No data imports, so client components and node test scripts can use them.

const EARTH_RADIUS_MILES = 3958.8;

/** Straight line (great circle) distance in miles. */
export function haversineMiles(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_MILES * Math.asin(Math.sqrt(a));
}

export function formatMiles(miles: number): string {
  if (miles < 0.1) return 'less than 0.1 miles';
  const rounded = Math.round(miles * 10) / 10;
  return rounded === 1 ? 'about 1 mile' : `about ${rounded.toFixed(1)} miles`;
}

/** Rank points by straight line distance from a location. */
export function rankByDistance<T extends { lat: number; lng: number }>(
  points: T[],
  lat: number,
  lng: number,
  limit = 5,
): { item: T; miles: number }[] {
  return points
    .map((item) => ({ item, miles: haversineMiles(lat, lng, item.lat, item.lng) }))
    .sort((a, b) => a.miles - b.miles)
    .slice(0, limit);
}

// ---------- Geolocation errors ----------

export type GeoFailure = 'denied' | 'unavailable' | 'timeout' | 'unsupported';

/** GeolocationPositionError codes: 1 permission denied, 2 position unavailable, 3 timeout. */
export function geoFailureFromCode(code: number): GeoFailure {
  if (code === 1) return 'denied';
  if (code === 3) return 'timeout';
  return 'unavailable';
}

/** Friendly message for each failure. Every message points to the town or ZIP search. */
export function geoFailureMessage(failure: GeoFailure): string {
  switch (failure) {
    case 'denied':
      return 'Location access is turned off for this site, so we cannot find runs near you automatically. Type your town or ZIP code above instead, or browse every Westchester run.';
    case 'timeout':
      return 'Finding your location took too long. Try again, or type your town or ZIP code above.';
    case 'unsupported':
      return 'This browser does not share location. Type your town or ZIP code above instead.';
    case 'unavailable':
    default:
      return 'We could not get your location right now. Type your town or ZIP code above instead, or browse every Westchester run.';
  }
}
