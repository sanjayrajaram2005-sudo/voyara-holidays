export type Category =
  | 'Honeymoon'
  | 'Family'
  | 'Beach'
  | 'Adventure'
  | 'Hill Station'
  | 'Culture'
  | 'City';

export type Region = 'India' | 'International';

export type Month =
  | 'Jan'
  | 'Feb'
  | 'Mar'
  | 'Apr'
  | 'May'
  | 'Jun'
  | 'Jul'
  | 'Aug'
  | 'Sep'
  | 'Oct'
  | 'Nov'
  | 'Dec';

export interface DayPlan {
  day: number;
  title: string;
  description: string;
}

export interface TravelPackage {
  id: string;
  slug: string;
  title: string;
  destination: string;
  country: string;
  region: Region;
  places: string;
  categories: Category[];
  nights: number;
  days: number;
  price: number;
  oldPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  gallery: string[];
  badge?: string;
  featured?: boolean;
  months: Month[];
  tagline: string;
  overview: string;
  highlights: string[];
  itinerary: DayPlan[];
  inclusions: string[];
  exclusions: string[];
  hotelCategory: string;
  groupSize: string;
  bestTime: string;
}

export interface Destination {
  name: string;
  country: string;
  tagline: string;
  image: string;
  region: Region;
}

export interface Testimonial {
  name: string;
  city: string;
  trip: string;
  quote: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export const CATEGORIES: Category[] = [
  'Honeymoon',
  'Family',
  'Beach',
  'Adventure',
  'Hill Station',
  'Culture',
  'City',
];

export const HOME_CATEGORIES: (Category | 'All')[] = [
  'All',
  'Honeymoon',
  'Family',
  'Beach',
  'Adventure',
  'Hill Station',
];

export const MONTHS: Month[] = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

export const DURATION_OPTIONS = [
  { value: 'any', label: 'Any duration' },
  { value: 'short', label: '3–4 days' },
  { value: 'medium', label: '5–6 days' },
  { value: 'long', label: '7+ days' },
] as const;

export type DurationValue = (typeof DURATION_OPTIONS)[number]['value'];
