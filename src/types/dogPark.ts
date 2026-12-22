export type NycListingKind = 'dog_run' | 'off_leash_area';

export interface DogPark {
  id: string;
  name: string;
  legacyNames?: string[];
  slug: string;
  /** Enclosed dog run vs designated off leash area, from NYC Parks or the park operator. */
  listingKind?: NycListingKind;
  officialSourceUrl?: string;
  location: {
    address: string;
    borough: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  status: 'open' | 'closed' | 'maintenance';
  features: {
    separateAreas: boolean;
    waterFountain: boolean;
    shade: boolean;
    seating: boolean;
    agilityEquipment: boolean;
    doubleGates: boolean;
    wasteBags: boolean;
    lighting: boolean;
  };
  accessibility: {
    wheelchairAccessible: boolean;
    pavedPaths: boolean;
    easyEntry: boolean;
  };
  safety: {
    separateSmallDogArea: boolean;
    regularMaintenance: boolean;
    emergencyContact: boolean;
  };
  hours: {
    open: string;
    close: string;
    extendedHours: boolean;
  };
  reviews: Review[];
  photos: string[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
} 