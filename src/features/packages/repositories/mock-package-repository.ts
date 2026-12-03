import { packages } from '../data/packages';
import { holidayTrips } from '../data/seasonal';
import type { PackageRepository } from './package-repository';
export const mockPackageRepository: PackageRepository = {
  async getPackages() { return packages; },
  async getPackageBySlug(slug) { return packages.find(trip => trip.slug === slug); },
  async getSeasonalTrips() { return holidayTrips; },
};
