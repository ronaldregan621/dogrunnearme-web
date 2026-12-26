import { formatDate, listedRuns, marketVerifiedDate, recommendableRuns, statusLabel, townPath, towns } from '@/lib/westchester';
import { SITE_URL } from '@/lib/seo';
import { bestRuns } from '@/lib/westchesterSeo';
import { dogParks } from '@/data/dogParks';
import { trailsByRegion } from '@/lib/trails';
import { swimByRegion } from '@/lib/swimming';
import { allLicenseTowns } from '@/lib/dogLicenses';
import { allEmergencyVets, emergencyVetsByRegion } from '@/lib/emergencyVets';
import { allDogGroomers, dogGroomersByRegion, selfServeWashes } from '@/lib/dogGroomers';
import { allDogDaycare, boardingBusinesses, dogDaycareByRegion, trainingBusinesses } from '@/lib/dogDaycare';
import {
  allDogFriendlyRestaurants,
  dogFriendlyRestaurantsByRegion,
} from '@/lib/dogFriendlyRestaurants';
import { allLowCostVets, lowCostVetsByRegion } from '@/lib/lowCostVets';

// /llms.txt: a plain words summary of the site for AI assistants and search crawlers (llmstxt.org format).
// Built at build time from the same data as the pages, so every number here traces to data/westchester.
export const dynamic = 'force-static';

const url = (path: string) => `${SITE_URL}${path}`;

function body(): string {
  const openTowns = new Set(recommendableRuns.map((r) => r.town)).size;
  const top = bestRuns().slice(0, 5);
  const lines = [
    '# DogRunNearMe',
    '',
    `> A free directory of public dog runs and dog parks in Westchester County, New York, plus a smaller guide to dog runs in New York City. Each Westchester listing shows hours, who can use the run, permit costs, amenities, directions and a link to the official source. Last verified ${formatDate(marketVerifiedDate)}.`,
    '',
    'How the data works:',
    '',
    `- We list ${listedRuns.length} Westchester dog runs. ${recommendableRuns.length} are open now in ${openTowns} towns. Closed runs are marked closed and are never recommended.`,
    '- Facts come from official town, village and county pages where they exist, and every run page names its sources. When a field says not listed, no source we checked said. We do not guess hours, fees or amenities.',
    '- Distances are straight line from a town center or from your location, labeled "about X miles". They are not driving distances.',
    '- Google ratings are shown only when we found a rating for the dog park itself, with its review count and the date we checked it.',
    '- One place some guides call the Larchmont dog beach is not listed as a dog run, because official Larchmont Manor Park rules say dogs must be leashed.',
    '- Featured local sponsors are labeled as sponsors and never change the order of any list.',
    '',
    '## Main pages',
    '',
    `- [Dog runs in Westchester County, NY](${url('/westchester')}): every run on a map with filters for free, small dog area, water, shade and fenced`,
    `- [Best dog runs in Westchester](${url('/westchester/best-dog-runs')}): open runs with a Google rating for the dog park itself, most reviewed first`,
    `- [Westchester dog park rules by town](${url('/westchester/dog-park-rules')}): permits, access, and posted rules from town and county sources`,
    `- [Seasonal conditions](${url('/westchester/seasonal-conditions')}): Playland Dog Beach dates, closed runs, dawn to dusk hours`,
    `- [Fairfield County, CT dog parks](${url('/fairfield-county')}): guide to parks verified from official Stamford, Greenwich, and Norwalk pages`,
    `- [Dog friendly trails](${url('/trails')}): Westchester, Fairfield County, and NYC walks with leash rules and official sources`,
    `- [Dog friendly trails in Westchester](${url('/trails/westchester')}): ${trailsByRegion('westchester').length} county parks and trailways`,
    `- [Dog friendly trails in Fairfield County](${url('/trails/fairfield-county')}): ${trailsByRegion('fairfield').length} state, town, and land trust places`,
    `- [Dog beaches and swimming](${url('/swimming')}): seasonal dog beaches in Westchester and Fairfield, plus NYC spots`,
    `- [Dog friendly beaches in Fairfield County](${url('/swimming/fairfield-county')}): ${swimByRegion('fairfield').length} town beaches with seasonal windows`,
    `- [Dog licenses by town](${url('/dog-licenses')}): fees and clerk links for ${allLicenseTowns.length} Westchester and Fairfield towns`,
    `- [Emergency vets](${url('/emergency-vets')}): ${allEmergencyVets.length} emergency veterinary hospitals in Westchester and Fairfield County`,
    `- [Emergency vets in Westchester](${url('/emergency-vets/westchester')}): emergency hospitals for Westchester County dog owners`,
    `- [Emergency vets in Fairfield County](${url('/emergency-vets/fairfield-county')}): ${emergencyVetsByRegion('fairfield').length} hospitals including Norwalk and Stamford`,
    `- [Dog groomers](${url('/dog-groomers')}): ${allDogGroomers.length} groomers, self serve washes, and mobile vans in Westchester and Fairfield County`,
    `- [Dog groomers in Westchester](${url('/dog-groomers/westchester')}): ${dogGroomersByRegion('westchester').length} listings`,
    `- [Dog groomers in Fairfield County](${url('/dog-groomers/fairfield-county')}): ${dogGroomersByRegion('fairfield').length} listings`,
    `- [Self serve dog wash](${url('/self-serve-dog-wash')}): ${selfServeWashes().length} places where you can wash your dog yourself`,
    `- [Dog daycare](${url('/dog-daycare')}): ${allDogDaycare.length} daycare, boarding, and training businesses in Westchester and Fairfield County`,
    `- [Dog daycare in Westchester](${url('/dog-daycare/westchester')}): ${dogDaycareByRegion('westchester').length} listings`,
    `- [Dog daycare in Fairfield County](${url('/dog-daycare/fairfield-county')}): ${dogDaycareByRegion('fairfield').length} listings`,
    `- [Dog boarding](${url('/dog-boarding')}): ${boardingBusinesses().length} overnight boarding listings`,
    `- [Dog training](${url('/dog-training')}): ${trainingBusinesses().length} trainers and training facilities`,
    `- [Dog friendly restaurants](${url('/dog-friendly-restaurants')}): ${allDogFriendlyRestaurants.length} restaurants, cafes, and brewery patios in Westchester and Fairfield County`,
    `- [Dog friendly restaurants in Westchester](${url('/dog-friendly-restaurants/westchester')}): ${dogFriendlyRestaurantsByRegion('westchester').length} listings`,
    `- [Dog friendly restaurants in Fairfield County](${url('/dog-friendly-restaurants/fairfield-county')}): ${dogFriendlyRestaurantsByRegion('fairfield').length} listings`,
    `- [Low cost vet care](${url('/low-cost-vets')}): ${allLowCostVets.length} nonprofit clinics, county rabies clinics, vaccine clinics, and funds in Westchester and Fairfield County`,
    `- [Low cost vet care in Westchester](${url('/low-cost-vets/westchester')}): ${lowCostVetsByRegion('westchester').length} listings`,
    `- [Low cost vet care in Fairfield County](${url('/low-cost-vets/fairfield-county')}): ${lowCostVetsByRegion('fairfield').length} listings`,
    `- [NYC dog parks](${url('/parks')}): ${dogParks.length} dog runs in Manhattan, Brooklyn, Queens, the Bronx and Staten Island`,
    `- [Advertise](${url('/advertise')}): featured local sponsor spots for Westchester businesses`,
    '',
    '## Most reviewed open dog runs in Westchester',
    '',
    ...top.map((i) => `- [${i.run.name}, ${i.run.town}](${url(i.run.path)}): ${i.rating.rating.toFixed(1)} stars from ${i.rating.count} Google reviews`),
    '',
    '## Westchester dog runs',
    '',
    ...listedRuns.map((r) => `- [${r.name}, ${r.town}](${url(r.path)}): ${statusLabel(r.status)}`),
    '',
    '## Westchester towns',
    '',
    ...towns.map((t) => `- [${t.name}](${url(townPath(t.slug))})${t.has_runs ? '' : ': no run of its own, lists the nearest open runs'}`),
    '',
    '## Optional',
    '',
    `- [Dog park questions and answers](${url('/questions')})`,
    `- [Dog friendly trails](${url('/trails')})`,
    `- [Dog beaches and swimming](${url('/swimming')})`,
    `- [Dog licenses by town](${url('/dog-licenses')})`,
    `- [Emergency vets](${url('/emergency-vets')})`,
    `- [Dog groomers](${url('/dog-groomers')})`,
    `- [Self serve dog wash](${url('/self-serve-dog-wash')})`,
    `- [Dog daycare](${url('/dog-daycare')})`,
    `- [Dog boarding](${url('/dog-boarding')})`,
    `- [Dog training](${url('/dog-training')})`,
    `- [Dog friendly restaurants](${url('/dog-friendly-restaurants')})`,
    `- [Low cost vet care](${url('/low-cost-vets')})`,
    `- [NYC dog rules](${url('/dog-rules')})`,
    `- [Privacy policy](${url('/privacy')})`,
    `- [Sitemap](${url('/sitemap.xml')})`,
    '',
  ];
  return lines.join('\n');
}

export function GET() {
  return new Response(body(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
