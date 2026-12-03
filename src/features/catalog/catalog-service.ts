import { cache } from 'react';
import { getPackages, getSeasonalTrips } from '@/features/packages';
import { getDestinations } from '@/features/destinations';
import { getBlogs } from '@/features/blogs';
import type { Catalog } from './types';
export const getCatalog = cache(async (): Promise<Catalog> => {
  const [packages, holidayTrips, destinations, blogs] = await Promise.all([getPackages(), getSeasonalTrips(), getDestinations(), getBlogs()]);
  return { packages, holidayTrips, holidayPackages: holidayTrips.map(item => item.trip), destinations, blogs };
});
