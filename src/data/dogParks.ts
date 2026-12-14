import { DogPark } from '@/types/dogPark';
import parkPhotos from './park-photos.json';

type ParkPhotos = {
  [key: string]: string[];
};

const allParkPhotos: ParkPhotos = parkPhotos;

const dogParksData: DogPark[] = [
  {
    id: 'central-park-dog-run',
    name: 'Central Park',
    legacyNames: ['Central Park Dog Run'],
    slug: 'central-park-dog-run',
    location: {
      address: 'Central Park, New York, NY',
      borough: 'Manhattan',
      coordinates: { lat: 40.7829, lng: -73.9654 }
    },
    status: 'open',
    features: {
      separateAreas: true,
      waterFountain: true,
      shade: true,
      seating: true,
      agilityEquipment: true,
      doubleGates: true,
      wasteBags: true,
      lighting: true
    },
    accessibility: {
      wheelchairAccessible: true,
      pavedPaths: true,
      easyEntry: true
    },
    safety: {
      separateSmallDogArea: true,
      regularMaintenance: true,
      emergencyContact: true
    },
    hours: {
      open: '6:00 AM',
      close: '10:00 PM',
      extendedHours: false
    },
    reviews: [],
    photos: [], // This will be replaced by the build script
    seo: {
      title: 'Central Park Dog Run, Best Dog Park in Manhattan',
      description: 'Central Park Dog Run features separate areas for small and large dogs, water fountains, shade, and agility equipment. Open 6 AM to 10 PM daily.',
      keywords: ['central park dog run', 'manhattan dog park', 'nyc dog park', 'separate dog areas']
    }
  },
  {
    id: 'washington-square-dog-run',
    name: 'Washington Square Park',
    legacyNames: ['Washington Square Park Dog Run'],
    slug: 'washington-square-dog-run',
    location: {
      address: 'Washington Square South & Thompson St, Manhattan',
      borough: 'Manhattan',
      coordinates: { lat: 40.7308, lng: -73.9973 }
    },
    status: 'open',
    features: {
      separateAreas: true,
      waterFountain: true,
      shade: false,
      seating: true,
      agilityEquipment: false,
      doubleGates: true,
      wasteBags: true,
      lighting: true
    },
    accessibility: {
      wheelchairAccessible: true,
      pavedPaths: true,
      easyEntry: true
    },
    safety: {
      separateSmallDogArea: true,
      regularMaintenance: true,
      emergencyContact: true
    },
    hours: {
      open: '6:00 AM',
      close: '12:00 AM',
      extendedHours: true
    },
    reviews: [],
    photos: [],
    seo: {
      title: 'Washington Square Park Dog Run, Greenwich Village',
      description: 'Washington Square Park Dog Run offers separate areas for small and large dogs. Open until midnight with extended hours.',
      keywords: ['washington square dog run', 'greenwich village dog park', 'nyc dog park', 'extended hours']
    }
  },
  {
    id: 'chelsea-waterside-dog-park',
    name: 'Chelsea Waterside Park',
    legacyNames: ['Chelsea Waterside Dog Park'],
    slug: 'chelsea-waterside-dog-park',
    location: {
      address: 'Chelsea Waterside Park, Manhattan',
      borough: 'Manhattan',
      coordinates: { lat: 40.7484, lng: -74.0097 }
    },
    status: 'open',
    features: {
      separateAreas: true,
      waterFountain: true,
      shade: true,
      seating: true,
      agilityEquipment: true,
      doubleGates: true,
      wasteBags: true,
      lighting: true
    },
    accessibility: {
      wheelchairAccessible: true,
      pavedPaths: true,
      easyEntry: true
    },
    safety: {
      separateSmallDogArea: true,
      regularMaintenance: true,
      emergencyContact: true
    },
    hours: {
      open: '6:00 AM',
      close: '1:00 AM',
      extendedHours: true
    },
    reviews: [],
    photos: [],
    seo: {
      title: 'Chelsea Waterside Dog Park, Best Dog Park in Chelsea',
      description: 'Chelsea Waterside Dog Park features separate areas for large and small dogs, seating, water fountains, and extended hours until 1 AM.',
      keywords: ['chelsea waterside dog park', 'chelsea dog park', 'nyc dog park', 'separate dog areas']
    }
  },
  {
    id: 'carl-schurz-dog-run',
    name: 'Carl Schurz Park',
    legacyNames: ['Carl Schurz Dog Run'],
    slug: 'carl-schurz-dog-run',
    location: {
      address: '83rd St & East River, Manhattan',
      borough: 'Manhattan',
      coordinates: { lat: 40.7769, lng: -73.9457 }
    },
    status: 'open',
    features: {
      separateAreas: true,
      waterFountain: true,
      shade: true,
      seating: true,
      agilityEquipment: false,
      doubleGates: true,
      wasteBags: true,
      lighting: true
    },
    accessibility: {
      wheelchairAccessible: true,
      pavedPaths: true,
      easyEntry: true
    },
    safety: {
      separateSmallDogArea: true,
      regularMaintenance: true,
      emergencyContact: true
    },
    hours: {
      open: '6:00 AM',
      close: '10:00 PM',
      extendedHours: false
    },
    reviews: [],
    photos: [],
    seo: {
      title: 'Carl Schurz Dog Run, Upper East Side Dog Park',
      description: 'Carl Schurz Dog Run offers a separate small dog area with river views. Located at 83rd St & East River.',
      keywords: ['carl schurz dog run', 'upper east side dog park', 'small dog park nyc', 'east river dog park']
    }
  },
  {
    id: 'corlears-hook-dog-run',
    name: 'Corlears Hook Park',
    legacyNames: ['Corlears Hook Park Dog Run'],
    slug: 'corlears-hook-dog-run',
    location: {
      address: 'Corlears Hook Park, Manhattan',
      borough: 'Manhattan',
      coordinates: { lat: 40.7128, lng: -73.9758 }
    },
    status: 'open',
    features: {
      separateAreas: true,
      waterFountain: true,
      shade: true,
      seating: true,
      agilityEquipment: true,
      doubleGates: true,
      wasteBags: true,
      lighting: true
    },
    accessibility: {
      wheelchairAccessible: true,
      pavedPaths: true,
      easyEntry: true
    },
    safety: {
      separateSmallDogArea: true,
      regularMaintenance: true,
      emergencyContact: true
    },
    hours: {
      open: '6:00 AM',
      close: '10:00 PM',
      extendedHours: false
    },
    reviews: [],
    photos: [],
    seo: {
      title: 'Corlears Hook Park Dog Run, Spacious Dog Park in Manhattan',
      description: 'Corlears Hook Park Dog Run features separated big and small dog areas with water fountains, shade, and agility equipment.',
      keywords: ['corlears hook dog run', 'manhattan dog park', 'separate dog areas', 'spacious dog park']
    }
  },
  {
    id: 'prospect-park-dog-run',
    name: 'Prospect Park',
    legacyNames: ['Prospect Park Dog Run'],
    slug: 'prospect-park-dog-run',
    location: {
      address: 'Prospect Park, Brooklyn',
      borough: 'Brooklyn',
      coordinates: { lat: 40.6602, lng: -73.9690 }
    },
    status: 'open',
    features: {
      separateAreas: true,
      waterFountain: true,
      shade: true,
      seating: true,
      agilityEquipment: true,
      doubleGates: true,
      wasteBags: true,
      lighting: true
    },
    accessibility: {
      wheelchairAccessible: true,
      pavedPaths: true,
      easyEntry: true
    },
    safety: {
      separateSmallDogArea: true,
      regularMaintenance: true,
      emergencyContact: true
    },
    hours: {
      open: '6:00 AM',
      close: '10:00 PM',
      extendedHours: false
    },
    reviews: [],
    photos: [],
    seo: {
      title: 'Prospect Park Dog Run, Best Dog Park in Brooklyn',
      description: 'Prospect Park Dog Run offers separate areas for small and large dogs with water fountains, shade, and agility equipment.',
      keywords: ['prospect park dog run', 'brooklyn dog park', 'nyc dog park', 'separate dog areas']
    }
  },
  {
    id: 'pelham-bay-dog-run',
    name: 'Pelham Bay Park',
    legacyNames: ['Pelham Bay Dog Run'],
    slug: 'pelham-bay-dog-run',
    location: {
      address: 'Pelham Bay Park, Bronx',
      borough: 'Bronx',
      coordinates: { lat: 40.8587, lng: -73.8087 }
    },
    status: 'open',
    features: {
      separateAreas: true,
      waterFountain: true,
      shade: true,
      seating: true,
      agilityEquipment: false,
      doubleGates: true,
      wasteBags: true,
      lighting: true
    },
    accessibility: {
      wheelchairAccessible: true,
      pavedPaths: true,
      easyEntry: true
    },
    safety: {
      separateSmallDogArea: true,
      regularMaintenance: true,
      emergencyContact: true
    },
    hours: {
      open: '6:00 AM',
      close: '10:00 PM',
      extendedHours: false
    },
    reviews: [],
    photos: [],
    seo: {
      title: 'Pelham Bay Dog Run, Bronx Dog Park',
      description: 'Pelham Bay Dog Run features two separate play areas and water fountains. Perfect for Bronx dog owners.',
      keywords: ['pelham bay dog run', 'bronx dog park', 'nyc dog park', 'separate dog areas']
    }
  },
  {
    id: 'bull-moose-dog-run',
    name: 'Bull Moose Dog Run (Central Park)',
    slug: 'bull-moose-dog-run',
    location: {
      address: 'New York, NY',
      borough: 'Manhattan',
      coordinates: { lat: 40.7589, lng: -73.9851 }
    },
    status: 'open',
    features: {
      separateAreas: true,
      waterFountain: true,
      shade: false,
      seating: true,
      agilityEquipment: false,
      doubleGates: true,
      wasteBags: true,
      lighting: true
    },
    accessibility: {
      wheelchairAccessible: true,
      pavedPaths: true,
      easyEntry: true
    },
    safety: {
      separateSmallDogArea: true,
      regularMaintenance: true,
      emergencyContact: true
    },
    hours: {
      open: '6:00 AM',
      close: '10:00 PM',
      extendedHours: false
    },
    reviews: [],
    photos: [],
    seo: {
      title: 'Bull Moose Dog Run, Manhattan Dog Park',
      description: 'Bull Moose Dog Run offers two separate areas for large and small dogs with water fountains and seating.',
      keywords: ['bull moose dog run', 'manhattan dog park', 'nyc dog park', 'separate dog areas']
    }
  },
  {
    id: 'gantry-state-dog-run',
    name: 'Gantry Plaza State Park Dog Run',
    legacyNames: ['Gantry State Dog Run'],
    slug: 'gantry-plaza-state-park-dog-run',
    location: {
      address: 'Gantry Plaza State Park, Queens',
      borough: 'Queens',
      coordinates: { lat: 40.7505, lng: -73.9634 }
    },
    status: 'open',
    features: {
      separateAreas: true,
      waterFountain: true,
      shade: true,
      seating: true,
      agilityEquipment: true,
      doubleGates: true,
      wasteBags: true,
      lighting: true
    },
    accessibility: {
      wheelchairAccessible: true,
      pavedPaths: true,
      easyEntry: true
    },
    safety: {
      separateSmallDogArea: true,
      regularMaintenance: true,
      emergencyContact: true
    },
    hours: {
      open: '6:00 AM',
      close: '10:00 PM',
      extendedHours: false
    },
    reviews: [],
    photos: [],
    seo: {
      title: 'Gantry Plaza State Park Dog Run, Queens Dog Park with Manhattan Views',
      description: 'Gantry Plaza State Park Dog Run offers separate areas for small and large dogs with beautiful Manhattan skyline views.',
      keywords: ['gantry plaza state park dog run', 'gantry state dog run', 'queens dog park', 'nyc dog park', 'manhattan skyline views']
    }
  },
  {
    id: 'clove-lakes-dog-run',
    name: 'Clove Lakes Dog Run',
    slug: 'clove-lakes-dog-run',
    location: {
      address: 'Clove Lakes Park, Staten Island',
      borough: 'Staten Island',
      coordinates: { lat: 40.6189, lng: -74.1087 }
    },
    status: 'open',
    features: {
      separateAreas: true,
      waterFountain: true,
      shade: true,
      seating: true,
      agilityEquipment: false,
      doubleGates: true,
      wasteBags: true,
      lighting: true
    },
    accessibility: {
      wheelchairAccessible: true,
      pavedPaths: true,
      easyEntry: true
    },
    safety: {
      separateSmallDogArea: true,
      regularMaintenance: true,
      emergencyContact: true
    },
    hours: {
      open: '6:00 AM',
      close: '10:00 PM',
      extendedHours: false
    },
    reviews: [],
    photos: [],
    seo: {
      title: 'Clove Lakes Dog Run, Staten Island Dog Park',
      description: 'Clove Lakes Dog Run offers separate areas for small and large dogs with beautiful lake views in Staten Island.',
      keywords: ['clove lakes dog run', 'staten island dog park', 'nyc dog park', 'lake views']
    }
  }
];

export const dogParks: DogPark[] = dogParksData.map(park => {
  const photos = allParkPhotos[park.id] || [];
  return { ...park, photos };
}); 