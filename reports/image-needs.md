# Image needs (SEO local pass)

Do not generate these images in this pass. Drop owner approved AI lifestyle scenes at the paths below. Until a file exists, the code falls back to an existing Westchester scene so nothing breaks.

Rules for every scene: realistic dogs with correct anatomy, natural park or trail setting, no fences, no balls, no city skylines. Captions stay in the "Illustrative photo, not this park" style. Never name a specific park in alt text.

| Priority | Slot | File path | Aspect | Scene description |
| --- | --- | --- | --- | --- |
| 1 | Homepage hero (primary) | `public/images/westchester/hero-1.jpg` | 4:3 (replace in place) | Two dogs on a sunlit meadow path, soft morning haze, no fence |
| 1 | Homepage hero (secondary) | `public/images/westchester/hero-2.jpg` | 4:3 (replace in place) | One dog walking a wooded edge trail in late afternoon light |
| 1 | Rules guide hero | `public/images/guides/rules-hero.jpg` | 16:9 | Two dogs resting beside a wooded trail, quiet morning |
| 1 | Seasonal guide hero | `public/images/guides/seasonal-hero.jpg` | 16:9 | A dog on a sandy shore under a cool autumn sky |
| 1 | Fairfield guide hero | `public/images/guides/fairfield-hero.jpg` | 16:9 | Dogs on a grassy lawn near calm water, overcast day |
| 2 | Town page fallback | `public/images/westchester/card-village-green.jpg` | 4:3 (replace in place) | Quiet village green lawn with one dog and soft trees |
| 2 | Run card variety | `public/images/westchester/card-meadow.jpg` | 4:3 (replace in place) | Open meadow with two dogs at a comfortable distance |
| 2 | Run card variety | `public/images/westchester/card-wooded.jpg` | 4:3 (replace in place) | Dappled woods path with one medium dog looking aside |
| 3 | Winter / mud season mood | `public/images/westchester/card-winter.jpg` | 4:3 (replace in place) | Bare trees, damp ground, one dog in a coat free natural stance |
| 3 | Sound shore mood | `public/images/westchester/card-sound-shore.jpg` | 4:3 (replace in place) | Grassy edge near water, distant soft horizon, no skyline |

## Wiring

- Guide pages call `guideHero('rules-hero' | 'seasonal-hero' | 'fairfield-hero')` in `src/lib/guideImages.ts`. If the file is present under `public/images/guides/`, it is used; otherwise the page keeps `hero-1.jpg` or `hero-2.jpg`.
- Homepage and run cards already read `public/images/westchester/*` through `photo-assignments.json`. Replacing those files in place updates every page that references them.
- Keep NYC photos under `public/images/parks/<slug>/` only on matching NYC park pages.

## Do not

- Do not add Google Street View or `maps.googleapis.com` images.
- Do not put a Westchester scene on an NYC page or the reverse.
- Do not caption any scene as a photo of a named park.
