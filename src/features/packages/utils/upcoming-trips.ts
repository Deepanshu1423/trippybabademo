import { months } from '@/config/travel';
import type { TravelPackage, UpcomingTrip, UpcomingTripFilters } from '../types';
export function selectUpcomingTrips(packages: TravelPackage[], filters: UpcomingTripFilters = {}): UpcomingTrip[] {
  return packages.filter(trip => !filters.region || trip.region === filters.region)
    .flatMap(trip => trip.departures.filter(departure => (!filters.fromDate || departure.date >= filters.fromDate) && (!filters.month || months[Number(departure.date.slice(5, 7)) - 1] === filters.month)).map(departure => ({ trip, departure })))
    .sort((a, b) => a.departure.date.localeCompare(b.departure.date));
}
