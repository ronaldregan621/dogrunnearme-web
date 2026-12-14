// Optional guide page hero images. Drop a file at the listed path to replace the fallback scene.
// Until then we reuse an existing Westchester lifestyle scene so pages never show a broken image.
// Server only: do not import this module from client components.
import fs from 'node:fs';
import path from 'node:path';
import { heroPhotos, plainAlt, type WestchesterPhoto } from './westchesterPhotos';

const PUBLIC = path.join(process.cwd(), 'public');

export interface GuideImageSlot {
  /** Public URL path, e.g. /images/guides/rules-hero.jpg */
  src: string;
  alt: string;
  aspect: '16/9' | '4/3' | '3/2';
  scene: string;
}

/** Slots listed in reports/image-needs.md. Code falls back until the file exists. */
export const GUIDE_IMAGE_SLOTS: Record<string, GuideImageSlot> = {
  'rules-hero': {
    src: '/images/guides/rules-hero.jpg',
    alt: plainAlt('Two dogs resting on a wooded trail with soft morning light'),
    aspect: '16/9',
    scene: 'Wooded trail, two realistic dogs resting, no fence, no ball, no skyline',
  },
  'seasonal-hero': {
    src: '/images/guides/seasonal-hero.jpg',
    alt: plainAlt('A dog walking a sandy shore under a cool autumn sky'),
    aspect: '16/9',
    scene: 'Cool season shore walk with one dog, natural light, no fence, no ball, no skyline',
  },
  'fairfield-hero': {
    src: '/images/guides/fairfield-hero.jpg',
    alt: plainAlt('Dogs on a grassy park lawn near calm water on an overcast day'),
    aspect: '16/9',
    scene: 'Grassy lawn near water, overcast day, realistic dogs, no fence, no ball, no skyline',
  },
  'homepage-hero-replacement': {
    src: '/images/westchester/hero-1.jpg',
    alt: heroPhotos.main.alt,
    aspect: '4/3',
    scene: 'Replace hero-1.jpg in place when a stronger sitewide hero is ready',
  },
};

function existsPublic(src: string): boolean {
  try {
    return fs.existsSync(path.join(PUBLIC, src.replace(/^\//, '')));
  } catch {
    return false;
  }
}

/** Prefer the dedicated guide file when present; otherwise use a known good Westchester scene. */
export function guideHero(slot: keyof typeof GUIDE_IMAGE_SLOTS): WestchesterPhoto {
  const s = GUIDE_IMAGE_SLOTS[slot];
  if (existsPublic(s.src)) return { src: s.src, alt: s.alt };
  if (slot === 'seasonal-hero') return heroPhotos.secondary;
  return heroPhotos.main;
}
