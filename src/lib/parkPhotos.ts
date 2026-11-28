// Reads public/images/parks/MANIFEST.json. Each folder holds photos of that one park only,
// so a photo is returned only for the exact key it is filed under.
import manifest from '../../public/images/parks/MANIFEST.json';

export interface ParkPhoto {
  src: string;
  alt: string;
}

const parks = (manifest as unknown as { parks: Record<string, ParkPhoto[]> }).parks;

export function photosFor(key: string): ParkPhoto[] {
  return parks[key] ?? [];
}
