export interface SubLocation {
  id: string;
  name: string;
  nameAr: string;
  nameFr: string;
  image: string;
  description: string;
  descriptionAr: string;
  descriptionFr: string;
}

export interface Destination {
  id: string;
  name: string;
  nameAr: string;
  nameFr: string;
  category: DestinationCategory[];
  mainImage: string;
  shortDescription: string;
  shortDescriptionAr: string;
  shortDescriptionFr: string;
  fullDescription: string;
  fullDescriptionAr: string;
  fullDescriptionFr: string;
  bestTimeToVisit: string;
  bestTimeToVisitAr: string;
  bestTimeToVisitFr: string;
  travelTips: string[];
  travelTipsAr: string[];
  travelTipsFr: string[];
  historyCulture: string;
  historyCultureAr: string;
  historyCultureFr: string;
  nearbyAttractions: string[];
  nearbyAttractionsAr: string[];
  nearbyAttractionsFr: string[];
  subLocations: SubLocation[];
  latitude: number;
  longitude: number;
}

export type DestinationCategory = 
  | 'beach'
  | 'mountain'
  | 'city'
  | 'desert'
  | 'lake'
  | 'historical'
  | 'cultural'
  | 'waterfall';

export interface Review {
  id: string;
  destinationId: string;
  username: string;
  rating: number;
  comment: string;
  images: string[];
  date: string;
}

export interface UserRating {
  destinationId: string;
  rating: number;
}

export type Language = 'en' | 'ar' | 'fr';

export type FilterType = DestinationCategory | 'most_visited' | 'top_rated' | 'all';
