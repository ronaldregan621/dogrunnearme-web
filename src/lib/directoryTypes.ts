/**
 * Shared shapes for local directory sections (emergency vets, groomers, and later local guides).
 */

export type DirectoryRegion = 'westchester' | 'fairfield' | 'nearby';

export type DirectoryHoursType = 'open_24' | 'limited' | 'urgent_care' | 'unknown';

export type SearchCenter = {
  name: string;
  slug: string;
  lat: number;
  lng: number;
  county: 'Westchester' | 'Fairfield' | 'Putnam';
  state: 'NY' | 'CT';
};

export type DirectoryPlace = {
  id: string;
  slug: string;
  name: string;
  region: DirectoryRegion;
  county: string;
  state: string;
  town: string;
  address: string | null;
  lat: number | null;
  lng: number | null;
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
