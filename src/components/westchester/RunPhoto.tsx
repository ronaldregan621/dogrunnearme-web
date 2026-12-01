import Image from 'next/image';
import PhotoPlaceholder from '@/components/ui/PhotoPlaceholder';
import { runPhoto } from '@/lib/westchesterPhotos';
import { cn } from '@/lib/cn';

/**
 * The assigned illustrative photo for a run, filling its (relative, sized) parent.
 * Falls back to the drawn placeholder if a run has no photo assigned.
 * Lazy by default; pass `priority` only for the one above the fold image on a page.
 */
export default function RunPhoto({
  runId,
  runName,
  sizes,
  priority = false,
  decorative = false,
  className,
}: {
  runId: string;
  runName: string;
  sizes: string;
  priority?: boolean;
  /** Small thumbnails next to the run name: empty alt so screen readers do not hear the scene twice. */
  decorative?: boolean;
  className?: string;
}) {
  const photo = runPhoto(runId);
  if (!photo) {
    return <PhotoPlaceholder seed={runId} label={decorative ? '' : `Illustration of a dog run. We do not have a photo of ${runName} yet.`} />;
  }
  return (
    <Image
      src={photo.src}
      alt={decorative ? '' : photo.alt}
      fill
      sizes={sizes}
      priority={priority}
      quality={70}
      className={cn('object-cover', className)}
    />
  );
}
