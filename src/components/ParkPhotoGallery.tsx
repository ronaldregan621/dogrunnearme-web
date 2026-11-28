import Image from 'next/image';
import { photosFor } from '@/lib/parkPhotos';

/**
 * Photo grid for one NYC park. `photoKey` must be the MANIFEST.json folder for this exact park,
 * so photos never appear on another park's page. Renders nothing when the park has no photos.
 */
export default function ParkPhotoGallery({ photoKey, placeName }: { photoKey: string; placeName: string }) {
  const photos = photosFor(photoKey);
  if (photos.length === 0) return null;
  return (
    <section aria-label={`Photos of ${placeName}`} className="mb-8">
      <ul className={`grid gap-3 ${photos.length === 1 ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}`}>
        {photos.map((p, i) => (
          <li key={p.src} className="relative aspect-[4/3] overflow-hidden rounded-lg bg-gray-100">
            <Image
              src={p.src}
              alt={`${placeName}, photo ${i + 1} of ${photos.length}`}
              fill
              sizes="(min-width: 1024px) 480px, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
              priority={i === 0}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
