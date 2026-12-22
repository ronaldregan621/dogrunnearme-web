import type { MetadataRoute } from 'next';
import { dogParks } from '@/data/dogParks';
import { dogParkQuestions } from '@/data/dogParkQuestions';
import { allRuns, marketVerifiedDate, townPath, towns } from '@/lib/westchester';
import { BOROUGHS } from '@/lib/nycSeo';
import { absUrl } from '@/lib/seo';
import { allTrails, trailsVerifiedDate } from '@/lib/trails';
import { allSwimSpots, swimmingVerifiedDate } from '@/lib/swimming';
import { allLicenseTowns, licensesVerifiedDate } from '@/lib/dogLicenses';
import { fairfieldParks, fairfieldVerifiedDate } from '@/lib/fairfield';
import { allEmergencyVets, emergencyVetsVerifiedDate } from '@/lib/emergencyVets';
import { detailDogGroomers, dogGroomersVerifiedDate, selfServeWashes } from '@/lib/dogGroomers';
import { detailDogDaycare, dogDaycareVerifiedDate } from '@/lib/dogDaycare';
import {
  detailDogFriendlyRestaurants,
  dogFriendlyRestaurantsVerifiedDate,
} from '@/lib/dogFriendlyRestaurants';
import { detailLowCostVets, lowCostVetsVerifiedDate } from '@/lib/lowCostVets';

// Every prerendered page, and nothing else. scripts/verify-m4.mjs checks this list against the build output,
// so a page that is added without a sitemap entry (or an entry that would 404) fails the done tests.
type Entry = MetadataRoute.Sitemap[number];
const page = (path: string, priority: number, changeFrequency: Entry['changeFrequency'], lastModified?: string): Entry => ({
  url: absUrl(path),
  changeFrequency,
  priority,
  ...(lastModified ? { lastModified } : {}),
});

export default function sitemap(): MetadataRoute.Sitemap {
  const westchester: MetadataRoute.Sitemap = [
    page('/westchester', 0.9, 'weekly', marketVerifiedDate),
    page('/westchester/best-dog-runs', 0.9, 'weekly', marketVerifiedDate),
    page('/westchester/dog-park-rules', 0.8, 'weekly', marketVerifiedDate),
    page('/westchester/seasonal-conditions', 0.8, 'weekly', marketVerifiedDate),
    ...towns.map((t) => page(townPath(t.slug), 0.7, 'weekly', marketVerifiedDate)),
    ...allRuns.map((r) => page(r.path, 0.8, 'weekly', r.verified_date)),
  ];

  const trails: MetadataRoute.Sitemap = [
    page('/trails', 0.7, 'monthly', trailsVerifiedDate),
    page('/trails/westchester', 0.7, 'monthly', trailsVerifiedDate),
    page('/trails/fairfield-county', 0.7, 'monthly', trailsVerifiedDate),
    ...allTrails.map((t) => page(`/trails/${t.slug}`, 0.5, 'monthly', t.checked_date ?? trailsVerifiedDate)),
  ];

  const swimming: MetadataRoute.Sitemap = [
    page('/swimming', 0.7, 'monthly', swimmingVerifiedDate),
    page('/swimming/westchester', 0.6, 'monthly', swimmingVerifiedDate),
    page('/swimming/fairfield-county', 0.7, 'monthly', swimmingVerifiedDate),
    ...allSwimSpots.map((s) =>
      page(`/swimming/${s.slug}`, 0.5, 'monthly', s.checked_date ?? swimmingVerifiedDate),
    ),
  ];

  const licenses: MetadataRoute.Sitemap = [
    page('/dog-licenses', 0.7, 'monthly', licensesVerifiedDate),
    page('/dog-licenses/westchester', 0.6, 'monthly', licensesVerifiedDate),
    page('/dog-licenses/fairfield-county', 0.6, 'monthly', licensesVerifiedDate),
    ...allLicenseTowns.map((t) => page(`/dog-licenses/${t.slug}`, 0.5, 'monthly', t.checked_date)),
  ];

  const emergencyVets: MetadataRoute.Sitemap = [
    page('/emergency-vets', 0.8, 'weekly', emergencyVetsVerifiedDate),
    page('/emergency-vets/westchester', 0.8, 'weekly', emergencyVetsVerifiedDate),
    page('/emergency-vets/fairfield-county', 0.8, 'weekly', emergencyVetsVerifiedDate),
    ...allEmergencyVets.map((h) => page(`/emergency-vets/${h.slug}`, 0.7, 'weekly', h.checked_date)),
  ];

  const dogGroomers: MetadataRoute.Sitemap = [
    page('/dog-groomers', 0.8, 'weekly', dogGroomersVerifiedDate),
    page('/dog-groomers/westchester', 0.8, 'weekly', dogGroomersVerifiedDate),
    page('/dog-groomers/fairfield-county', 0.8, 'weekly', dogGroomersVerifiedDate),
    ...(selfServeWashes().length >= 4
      ? [page('/self-serve-dog-wash', 0.7, 'weekly', dogGroomersVerifiedDate)]
      : []),
    ...detailDogGroomers().map((b) => page(`/dog-groomers/${b.slug}`, 0.6, 'weekly', b.checked_date)),
  ];

  const dogDaycare: MetadataRoute.Sitemap = [
    page('/dog-daycare', 0.8, 'weekly', dogDaycareVerifiedDate),
    page('/dog-daycare/westchester', 0.8, 'weekly', dogDaycareVerifiedDate),
    page('/dog-daycare/fairfield-county', 0.8, 'weekly', dogDaycareVerifiedDate),
    page('/dog-boarding', 0.7, 'weekly', dogDaycareVerifiedDate),
    page('/dog-training', 0.7, 'weekly', dogDaycareVerifiedDate),
    ...detailDogDaycare().map((b) => page(`/dog-daycare/${b.slug}`, 0.6, 'weekly', b.checked_date)),
  ];

  const dogFriendlyRestaurants: MetadataRoute.Sitemap = [
    page('/dog-friendly-restaurants', 0.8, 'weekly', dogFriendlyRestaurantsVerifiedDate),
    page('/dog-friendly-restaurants/westchester', 0.8, 'weekly', dogFriendlyRestaurantsVerifiedDate),
    page('/dog-friendly-restaurants/fairfield-county', 0.8, 'weekly', dogFriendlyRestaurantsVerifiedDate),
    ...detailDogFriendlyRestaurants().map((b) =>
      page(`/dog-friendly-restaurants/${b.slug}`, 0.6, 'weekly', b.checked_date),
    ),
  ];

  const lowCostVets: MetadataRoute.Sitemap = [
    page('/low-cost-vets', 0.8, 'weekly', lowCostVetsVerifiedDate),
    page('/low-cost-vets/westchester', 0.8, 'weekly', lowCostVetsVerifiedDate),
    page('/low-cost-vets/fairfield-county', 0.8, 'weekly', lowCostVetsVerifiedDate),
    ...detailLowCostVets().map((p) => page(`/low-cost-vets/${p.slug}`, 0.6, 'weekly', p.checked_date)),
  ];

  const nyc: MetadataRoute.Sitemap = [
    page('/nyc', 0.8, 'weekly'),
    page('/parks', 0.9, 'weekly', fairfieldVerifiedDate),
    ...dogParks.map((p) => page(`/park/${p.slug}`, 0.7, 'monthly')),
    page('/park/prospect-park-dog-run/dog-beach', 0.5, 'monthly'),
    ...BOROUGHS.map((b) => page(`/nyc/${b.slug}`, 0.6, 'monthly')),
    page('/dog-rules', 0.5, 'monthly'),
  ];

  const fairfield: MetadataRoute.Sitemap = [
    page('/fairfield-county', 0.8, 'weekly', fairfieldVerifiedDate),
    ...fairfieldParks.map((p) => page(p.path, 0.7, 'weekly', p.checked_date)),
  ];

  const guides: MetadataRoute.Sitemap = [
    page('/questions', 0.5, 'monthly'),
    ...dogParkQuestions.map((q) => page(`/questions/${q.slug}`, 0.4, 'monthly')),
    page('/faq', 0.4, 'monthly'),
    page('/advertise', 0.4, 'monthly'),
    page('/privacy', 0.3, 'yearly', '2026-12-21'),
  ];

  return [
    page('/', 1, 'weekly', marketVerifiedDate),
    ...westchester,
    ...trails,
    ...swimming,
    ...licenses,
    ...emergencyVets,
    ...dogGroomers,
    ...dogDaycare,
    ...dogFriendlyRestaurants,
    ...lowCostVets,
    ...nyc,
    ...fairfield,
    ...guides,
  ];
}
