import type { TravelPackage, HolidayTrip } from '@/features/packages/types';
import type { Destination } from '@/features/destinations/types';
import type { Blog } from '@/features/blogs/types';
export type Catalog = { packages: TravelPackage[]; holidayTrips: HolidayTrip[]; holidayPackages: TravelPackage[]; destinations: Destination[]; blogs: Blog[] };
