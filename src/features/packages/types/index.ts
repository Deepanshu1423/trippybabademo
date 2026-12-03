import type { Region } from '@/types/common';
export type TripDeparture = { date: string; seats: number };
export type TravelPackage = {
  id: string; slug: string; title: string; destination: string; destinationSlug: string;
  region: Region; category: string; duration: number; originalPrice: number; price: number;
  images: string[]; description: string; highlights: string[];
  itinerary: { day: number; title: string; description: string }[];
  inclusions: string[]; exclusions: string[]; departures: TripDeparture[];
  start: string; end: string; months: string[]; badge: string;
};
export type HolidayTrip = { trip: TravelPackage; artwork: string; group: 'north' | 'northeast' | 'south' | 'international' | 'treks'; girls?: boolean; biking?: boolean };
export type UpcomingTripFilters = { region?: Region; month?: string; fromDate?: string };
export type UpcomingTrip = { trip: TravelPackage; departure: TripDeparture };
