// Westchester lifestyle photos (owner approved, AI generated). They are illustrative scenes, not photos of
// the named parks, so every run page hero labels them "Illustrative photo" (CLAUDE.md rule 7).
// Source of truth: data/westchester/photo-assignments.json. NYC photos never come from here.
import assignments from '../../data/westchester/photo-assignments.json';

export interface WestchesterPhoto {
  src: string;
  alt: string;
}

interface ImageEntry {
  file: string;
  role: 'hero' | 'card';
  alt: string;
}

const file = assignments as unknown as {
  images: ImageEntry[];
  assignments: Record<string, { file: string; alt: string }>;
};

const DIR = '/images/westchester/';

/**
 * Alt text, as provided, with hyphenated compounds written as separate words (house rule 6 applies to
 * alt text: "liver-and-white" reads "liver and white"). Nothing else is changed.
 */
export function plainAlt(alt: string): string {
  return alt.replace(/(\w)-(\w)/g, '$1 $2').replace(/(\w)-(\w)/g, '$1 $2');
}

function photo(fileName: string, alt: string): WestchesterPhoto {
  return { src: `${DIR}${fileName}`, alt: plainAlt(alt) };
}

/** The card photo assigned to a run id, or null when the run has no assignment. */
export function runPhoto(runId: string): WestchesterPhoto | null {
  const a = file.assignments[runId];
  return a ? photo(a.file, a.alt) : null;
}

function byFile(name: string): WestchesterPhoto {
  const e = file.images.find((i) => i.file === name);
  if (!e) throw new Error(`photo-assignments.json has no image ${name}`);
  return photo(e.file, e.alt);
}

/** Site wide hero scenes, not tied to any run. hero-1 is the main one, hero-2 the secondary. */
export const heroPhotos = { main: byFile('hero-1.jpg'), secondary: byFile('hero-2.jpg') };

/** A generic card scene for the homepage collage (not tied to a run on that page). */
export const collagePhoto = byFile('card-small-dogs.jpg');
