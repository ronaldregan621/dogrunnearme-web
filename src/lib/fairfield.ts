import guideFile from '../../data/fairfield/guide.json';

export interface FairfieldRun {
  id: string;
  name: string;
  town: string;
  address: string;
  summary: string;
  status_note: string;
  source_name: string;
  source_url: string;
}

interface FairfieldGuide {
  market: string;
  verified_date: string;
  note: string;
  county_leash_note: string;
  runs: FairfieldRun[];
}

const guide = guideFile as FairfieldGuide;

export const fairfieldMarket = guide.market;
export const fairfieldVerifiedDate = guide.verified_date;
export const fairfieldNote = guide.note;
export const fairfieldLeashNote = guide.county_leash_note;
export const fairfieldRuns = guide.runs;
