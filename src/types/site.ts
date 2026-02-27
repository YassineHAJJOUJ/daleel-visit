export type OpeningHour = {
  season: string;
  range: string;
  daily: string;
};

export type Admission = {
  label: string;
  price: number;
  notes: string;
};

export type StorySection = {
  title: string;
  body: string;
  image: string;
};

export type Site = {
  slug: string;
  name: string;
  city: string;
  shortDescription: string;
  description: string;
  tags: string[];
  images: string[];
  coordinates: { lat: number; lng: number; address: string };
  openingHours: OpeningHour[];
  admissions: Admission[];
  prohibitedIcons: string[];
  accessibility: {
    transport: string[];
    parking: string;
    reducedMobility: string;
  };
  audioGuideHighlights: string[];
  storySections: StorySection[];
};

export type CitySites = {
  city: string;
  sites: Site[];
};
