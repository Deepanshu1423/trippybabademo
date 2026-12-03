import type { HolidayTrip, TravelPackage } from '../types';
export interface PackageRepository {
  getPackages(): Promise<TravelPackage[]>;
  getPackageBySlug(slug: string): Promise<TravelPackage | undefined>;
  getSeasonalTrips(): Promise<HolidayTrip[]>;
}
