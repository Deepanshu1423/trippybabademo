import { z } from 'zod';
import { httpClient } from '@/lib/api/http-client';
import { ApiError } from '@/lib/api/api-error';
import { parseResponse } from '@/lib/api/parse-response';
import { packageDtoSchema, seasonalTripDtoSchema, mapPackage } from '../schemas/package-dto';
import type { PackageRepository } from './package-repository';
export const apiPackageRepository: PackageRepository = {
  async getPackages() {
    const response = parseResponse(z.object({ data: z.array(packageDtoSchema) }), await httpClient.get<unknown>('packages'));
    return response.data.map(mapPackage);
  },
  async getPackageBySlug(slug) {
    try { return mapPackage(parseResponse(z.object({ data: packageDtoSchema }), await httpClient.get<unknown>(`packages/${encodeURIComponent(slug)}`)).data); }
    catch (error) { if (error instanceof ApiError && error.status === 404) return undefined; throw error; }
  },
  async getSeasonalTrips() {
    const response = parseResponse(z.object({ data: z.array(seasonalTripDtoSchema) }), await httpClient.get<unknown>('collections/christmas-new-year'));
    return response.data.map(({ package: trip, ...fields }) => ({ ...fields, trip: mapPackage(trip) }));
  },
};
