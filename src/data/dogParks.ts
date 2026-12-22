import { DogPark } from '@/types/dogPark';
import parkPhotos from './park-photos.json';

type ParkPhotos = {
  [key: string]: string[];
};

const allParkPhotos: ParkPhotos = parkPhotos;

/**
 * NYC listings audited against NYC Parks, Hudson River Park, and NYS Parks pages (2026-12-21).
 * Amenity booleans are true only when an official page supports them. Unsupported claims were cleared.
 * Hours use operator wording when known; otherwise "During posted park hours".
 */
const dogParksData: DogPark[] = [
  {
    id: 'central-park-dog-run',
    name: 'Central Park off leash areas',
    legacyNames: ['Central Park', 'Central Park Dog Run'],
    slug: 'central-park-dog-run',
    listingKind: 'off_leash_area',
    officialSourceUrl: 'https://www.nycgovparks.org/parks/centralpark/facilities/dogareas',
    location: {
      address: 'Central Park, New York, NY (23 dog friendly areas; no enclosed dog run)',
      borough: 'Manhattan',
      coordinates: { lat: 40.7829, lng: -73.9654 },
    },
    status: 'open',
    features: {
      separateAreas: false,
      waterFountain: false,
      shade: false,
      seating: false,
      agilityEquipment: false,
      doubleGates: false,
      wasteBags: false,
      lighting: false,
    },
    accessibility: {
      wheelchairAccessible: false,
      pavedPaths: false,
      easyEntry: false,
    },
    safety: {
      separateSmallDogArea: false,
      regularMaintenance: false,
      emergencyContact: false,
    },
    hours: {
      open: 'Park open until 9:00 AM and from 9:00 PM until park close (designated off leash hours)',
      close: '',
      extendedHours: false,
    },
    reviews: [],
    photos: [],
    seo: {
      title: 'Central Park Off Leash Areas, Manhattan',
      description:
        'NYC Parks states Central Park has no enclosed dog runs. Dogs may use designated off leash areas in the morning and evening. See the Conservancy dog friendly areas guide.',
      keywords: ['central park off leash', 'manhattan dog park', 'nyc dog park', 'off-leash-area'],
    },
  },
  {
    id: 'washington-square-dog-run',
    name: 'Washington Square Park Dog Run',
    legacyNames: ['Washington Square Park'],
    slug: 'washington-square-dog-run',
    listingKind: 'dog_run',
    officialSourceUrl: 'https://www.nycgovparks.org/parks/washington-square-park/facilities/dogareas',
    location: {
      address: '5th Avenue, Waverly Place, West 4th Street, between McDougal and Thompson streets, south side of the park (behind building), Manhattan',
      borough: 'Manhattan',
      coordinates: { lat: 40.7308, lng: -73.9973 },
    },
    status: 'open',
    features: {
      separateAreas: false,
      waterFountain: false,
      shade: false,
      seating: false,
      agilityEquipment: false,
      doubleGates: false,
      wasteBags: false,
      lighting: false,
    },
    accessibility: {
      wheelchairAccessible: false,
      pavedPaths: false,
      easyEntry: false,
    },
    safety: {
      separateSmallDogArea: false,
      regularMaintenance: false,
      emergencyContact: false,
    },
    hours: {
      open: 'During posted park hours',
      close: '',
      extendedHours: false,
    },
    reviews: [],
    photos: [],
    seo: {
      title: 'Washington Square Park Dog Run, Manhattan',
      description:
        'NYC Parks lists the Washington Square Park Dog Run on the south side of the park behind the building. Dogs may be off leash inside the run during park hours.',
      keywords: ['washington square dog run', 'greenwich village dog park', 'nyc dog park'],
    },
  },
  {
    id: 'chelsea-waterside-dog-park',
    name: 'Chelsea Waterside Dog Park',
    legacyNames: ['Chelsea Waterside Park', 'Chelsea Waterside Dog Park'],
    slug: 'chelsea-waterside-dog-park',
    listingKind: 'dog_run',
    officialSourceUrl: 'https://hudsonriverpark.org/activities/chelsea-waterside-dog-park/',
    location: {
      address: 'West 23rd Street and 11th Avenue, Chelsea Waterside Park, Manhattan',
      borough: 'Manhattan',
      coordinates: { lat: 40.7484, lng: -74.0097 },
    },
    status: 'open',
    features: {
      separateAreas: true,
      waterFountain: true,
      shade: true,
      seating: true,
      agilityEquipment: false,
      doubleGates: false,
      wasteBags: false,
      lighting: false,
    },
    accessibility: {
      wheelchairAccessible: false,
      pavedPaths: false,
      easyEntry: false,
    },
    safety: {
      separateSmallDogArea: true,
      regularMaintenance: false,
      emergencyContact: false,
    },
    hours: {
      open: '6:00 AM',
      close: '1:00 AM',
      extendedHours: true,
    },
    reviews: [],
    photos: [],
    seo: {
      title: 'Chelsea Waterside Dog Park, Hudson River Park',
      description:
        'Hudson River Park dog run at West 23rd Street with separate large and small dog areas. Open 6:00 AM to 1:00 AM. Fresh running water is generally available mid April to early November.',
      keywords: ['chelsea waterside dog park', 'chelsea dog park', 'hudson river park dog run', 'nyc dog park'],
    },
  },
  {
    id: 'carl-schurz-dog-run',
    name: 'Carl Schurz Park Dog Run',
    legacyNames: ['Carl Schurz Park', 'Carl Schurz Dog Run'],
    slug: 'carl-schurz-dog-run',
    listingKind: 'dog_run',
    officialSourceUrl: 'https://www.nycgovparks.org/parks/carl-schurz-park/facilities/dogareas',
    location: {
      address: 'East End Avenue to East River from Gracie Square (East 84th Street) to 89th Street, Manhattan (2 runs)',
      borough: 'Manhattan',
      coordinates: { lat: 40.7769, lng: -73.9457 },
    },
    status: 'open',
    features: {
      separateAreas: true,
      waterFountain: false,
      shade: false,
      seating: false,
      agilityEquipment: false,
      doubleGates: false,
      wasteBags: false,
      lighting: false,
    },
    accessibility: {
      wheelchairAccessible: false,
      pavedPaths: false,
      easyEntry: false,
    },
    safety: {
      separateSmallDogArea: true,
      regularMaintenance: false,
      emergencyContact: false,
    },
    hours: {
      open: 'During posted park hours',
      close: '',
      extendedHours: false,
    },
    reviews: [],
    photos: [],
    seo: {
      title: 'Carl Schurz Park Dog Run, Upper East Side',
      description:
        'NYC Parks lists two dog runs at Carl Schurz Park along the East River from East 84th to 89th Street. Dogs may be off leash inside the runs during park hours.',
      keywords: ['carl schurz dog run', 'upper east side dog park', 'nyc dog park'],
    },
  },
  {
    id: 'corlears-hook-dog-run',
    name: 'Corlears Hook Park Dog Run',
    legacyNames: ['Corlears Hook Park', 'Corlears Hook Park Dog Run'],
    slug: 'corlears-hook-dog-run',
    listingKind: 'dog_run',
    officialSourceUrl: 'https://www.nycgovparks.org/parks/corlears-hook-park/facilities/dogareas',
    location: {
      address: 'Cherry Street and Jackson Street (north side of the park building), Manhattan',
      borough: 'Manhattan',
      coordinates: { lat: 40.7115, lng: -73.9795 },
    },
    status: 'open',
    features: {
      separateAreas: false,
      waterFountain: false,
      shade: false,
      seating: false,
      agilityEquipment: false,
      doubleGates: false,
      wasteBags: false,
      lighting: false,
    },
    accessibility: {
      wheelchairAccessible: false,
      pavedPaths: false,
      easyEntry: false,
    },
    safety: {
      separateSmallDogArea: false,
      regularMaintenance: false,
      emergencyContact: false,
    },
    hours: {
      open: 'During posted park hours',
      close: '',
      extendedHours: false,
    },
    reviews: [],
    photos: [],
    seo: {
      title: 'Corlears Hook Park Dog Run, Manhattan',
      description:
        'NYC Parks lists the Corlears Hook Park Dog Run at Cherry Street and Jackson Street. Check park notices for East Side Coastal Resiliency construction access.',
      keywords: ['corlears hook dog run', 'manhattan dog park', 'nyc dog park'],
    },
  },
  {
    id: 'prospect-park-dog-run',
    name: 'Prospect Park off leash areas',
    legacyNames: ['Prospect Park', 'Prospect Park Dog Run'],
    slug: 'prospect-park-dog-run',
    listingKind: 'off_leash_area',
    officialSourceUrl: 'https://www.nycgovparks.org/parks/prospect-park/facilities/dogareas',
    location: {
      address: 'Middle and Upper Long Meadow, Nethermead, and Peninsula, Prospect Park, Brooklyn',
      borough: 'Brooklyn',
      coordinates: { lat: 40.6602, lng: -73.969 },
    },
    status: 'open',
    features: {
      separateAreas: false,
      waterFountain: false,
      shade: false,
      seating: false,
      agilityEquipment: false,
      doubleGates: false,
      wasteBags: false,
      lighting: false,
    },
    accessibility: {
      wheelchairAccessible: false,
      pavedPaths: false,
      easyEntry: false,
    },
    safety: {
      separateSmallDogArea: false,
      regularMaintenance: false,
      emergencyContact: false,
    },
    hours: {
      open: 'Park open until 9:00 AM and from 9:00 PM until park close (designated off leash hours)',
      close: '',
      extendedHours: false,
    },
    reviews: [],
    photos: [],
    seo: {
      title: 'Prospect Park Off Leash Areas, Brooklyn',
      description:
        'NYC Parks lists designated off leash areas in Prospect Park, not an enclosed dog run on that facilities page. Off leash hours follow the city morning and evening window.',
      keywords: ['prospect park off leash', 'brooklyn dog park', 'nyc dog park', 'off-leash-area'],
    },
  },
  {
    id: 'pelham-bay-dog-run',
    name: 'Pelham Bay Park Dog Run',
    legacyNames: ['Pelham Bay Park', 'Pelham Bay Dog Run'],
    slug: 'pelham-bay-dog-run',
    listingKind: 'dog_run',
    officialSourceUrl: 'https://www.nycgovparks.org/parks/pelham-bay-park/facilities/dogareas',
    location: {
      address: 'Middletown Road Parking Lot (off Stadium Avenue), Pelham Bay Park, Bronx',
      borough: 'Bronx',
      coordinates: { lat: 40.8565, lng: -73.826 },
    },
    status: 'open',
    features: {
      separateAreas: false,
      waterFountain: false,
      shade: false,
      seating: false,
      agilityEquipment: false,
      doubleGates: false,
      wasteBags: false,
      lighting: false,
    },
    accessibility: {
      wheelchairAccessible: false,
      pavedPaths: false,
      easyEntry: false,
    },
    safety: {
      separateSmallDogArea: false,
      regularMaintenance: false,
      emergencyContact: false,
    },
    hours: {
      open: 'During posted park hours',
      close: '',
      extendedHours: false,
    },
    reviews: [],
    photos: [],
    seo: {
      title: 'Pelham Bay Park Dog Run, Bronx',
      description:
        'NYC Parks lists a dog run at the Middletown Road parking lot in Pelham Bay Park, plus a nearby designated off leash area. Confirm posted park hours before you go.',
      keywords: ['pelham bay dog run', 'bronx dog park', 'nyc dog park'],
    },
  },
  {
    id: 'bull-moose-dog-run',
    name: 'Theodore Roosevelt Park Dog Run',
    legacyNames: ['Bull Moose Dog Run', 'Bull Moose Dog Run (Central Park)'],
    slug: 'bull-moose-dog-run',
    listingKind: 'dog_run',
    officialSourceUrl: 'https://www.nycgovparks.org/parks/theodore-roosevelt-park/facilities/dogareas',
    location: {
      address: 'Central Park West at West 81st Street, Theodore Roosevelt Park, Manhattan',
      borough: 'Manhattan',
      coordinates: { lat: 40.7814, lng: -73.9732 },
    },
    status: 'open',
    features: {
      separateAreas: false,
      waterFountain: false,
      shade: false,
      seating: false,
      agilityEquipment: false,
      doubleGates: false,
      wasteBags: false,
      lighting: false,
    },
    accessibility: {
      wheelchairAccessible: false,
      pavedPaths: false,
      easyEntry: false,
    },
    safety: {
      separateSmallDogArea: false,
      regularMaintenance: false,
      emergencyContact: false,
    },
    hours: {
      open: 'During posted park hours',
      close: '',
      extendedHours: false,
    },
    reviews: [],
    photos: [],
    seo: {
      title: 'Theodore Roosevelt Park Dog Run, Manhattan',
      description:
        'NYC Parks lists the Theodore Roosevelt Park Dog Run at Central Park West and West 81st Street. Often called Bull Moose by neighbors. Dogs may be off leash inside the run during park hours.',
      keywords: ['theodore roosevelt park dog run', 'bull moose dog run', 'manhattan dog park', 'nyc dog park'],
    },
  },
  {
    id: 'gantry-state-dog-run',
    name: 'Gantry Plaza State Park Dog Runs',
    legacyNames: ['Gantry Plaza State Park Dog Run', 'Gantry State Dog Run'],
    slug: 'gantry-plaza-state-park-dog-run',
    listingKind: 'dog_run',
    officialSourceUrl: 'https://parks.ny.gov/parks/gantryplaza',
    location: {
      address: 'Two dog runs: 48th Avenue and Vernon Boulevard, and Center Boulevard between 46th and 47th Avenues, Long Island City, Queens',
      borough: 'Queens',
      coordinates: { lat: 40.7455, lng: -73.9585 },
    },
    status: 'open',
    features: {
      separateAreas: false,
      waterFountain: false,
      shade: false,
      seating: false,
      agilityEquipment: false,
      doubleGates: false,
      wasteBags: true,
      lighting: false,
    },
    accessibility: {
      wheelchairAccessible: false,
      pavedPaths: false,
      easyEntry: false,
    },
    safety: {
      separateSmallDogArea: false,
      regularMaintenance: false,
      emergencyContact: false,
    },
    hours: {
      open: '8:00 AM',
      close: '10:00 PM',
      extendedHours: false,
    },
    reviews: [],
    photos: [],
    seo: {
      title: 'Gantry Plaza State Park Dog Runs, Queens',
      description:
        'New York State Parks lists two dog runs at Gantry Plaza State Park in Long Island City. Park hours are 8:00 AM to 10:00 PM. Waste bag dispensers are provided along pathways.',
      keywords: ['gantry plaza state park dog run', 'queens dog park', 'nyc dog park', 'long island city dog run'],
    },
  },
  {
    id: 'clove-lakes-dog-run',
    name: 'Clove Lakes Park off leash areas',
    legacyNames: ['Clove Lakes Dog Run', 'Clove Lakes Park'],
    slug: 'clove-lakes-dog-run',
    listingKind: 'off_leash_area',
    officialSourceUrl: 'https://www.nycgovparks.org/parks/clove-lakes-park/facilities/dogareas',
    location: {
      address: 'Open field near Royal Oak Road and Rice Avenue, and Brookside Avenue between Alpine Court and Kingsley Avenue, Staten Island',
      borough: 'Staten Island',
      coordinates: { lat: 40.6189, lng: -74.1087 },
    },
    status: 'open',
    features: {
      separateAreas: false,
      waterFountain: false,
      shade: false,
      seating: false,
      agilityEquipment: false,
      doubleGates: false,
      wasteBags: false,
      lighting: false,
    },
    accessibility: {
      wheelchairAccessible: false,
      pavedPaths: false,
      easyEntry: false,
    },
    safety: {
      separateSmallDogArea: false,
      regularMaintenance: false,
      emergencyContact: false,
    },
    hours: {
      open: 'Park open until 9:00 AM and from 9:00 PM until park close (designated off leash hours)',
      close: '',
      extendedHours: false,
    },
    reviews: [],
    photos: [],
    seo: {
      title: 'Clove Lakes Park Off Leash Areas, Staten Island',
      description:
        'NYC Parks lists designated off leash areas at Clove Lakes Park, not an enclosed dog run. Off leash hours follow the city morning and evening window.',
      keywords: ['clove lakes off leash', 'staten island dog park', 'nyc dog park', 'off-leash-area'],
    },
  },
];

export const dogParks: DogPark[] = dogParksData.map((park) => {
  const photos = allParkPhotos[park.id] || [];
  return { ...park, photos };
});
