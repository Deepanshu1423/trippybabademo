import { cache } from 'react';
import { apiConfig } from '@/lib/api/api-config';
import { selectUpcomingTrips } from '../utils/upcoming-trips';
import type { UpcomingTripFilters } from '../types';
const repository = cache(async () => apiConfig.useMockData
  ? (await import('../repositories/mock-package-repository')).mockPackageRepository
  : (await import('../repositories/api-package-repository')).apiPackageRepository);
export const getPackages = cache(async () => (await repository()).getPackages());
export const getPackageBySlug = cache(async (slug: string) => (await repository()).getPackageBySlug(slug));
export const getSeasonalTrips = cache(async () => (await repository()).getSeasonalTrips());
export const getHolidayPackages = cache(async () => (await getSeasonalTrips()).map(item => item.trip));
export const getHolidayPackageBySlug = cache(async (slug: string) => (await getHolidayPackages()).find(trip => trip.slug === slug));
export async function getUpcomingTrips(filters: UpcomingTripFilters = {}) {
  return selectUpcomingTrips(await getPackages(), filters);
}
