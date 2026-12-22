/**
 * Shared shapes for local directory sections (emergency vets now;
 * groomers, daycare, restaurants, and low cost vets later).
 */

export type DirectoryRegion = 'westchester' | 'fairfield' | 'nearby';

export type DirectoryHoursType = 'open_24' | 'limited' | 'urgent_care' | 'unknown';

export type DirectoryPlace = {
  id: string;
  slug: string;
  name: string;
  region: DirectoryRegion;
  county: string;
  state: string;
  town: string;
  address: string;
  lat: number;
  lng: number;
  phone: string | null;
  phoneDigits: string | null;
  hoursType: DirectoryHoursType;
  hoursText: string;
  open24Hours: boolean;
  path: string;
  summary: string;
  outsideMarketLabel: string | null;
};

export type DirectoryMapPlace = DirectoryPlace & {
  statusText: string;
};
