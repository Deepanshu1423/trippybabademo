import { z } from 'zod';
import { httpClient } from '@/lib/api/http-client';
import { ApiError } from '@/lib/api/api-error';
import { parseResponse } from '@/lib/api/parse-response';
import { destinationDtoSchema, mapDestination } from '../schemas/destination-dto';
import type { DestinationRepository } from './destination-repository';
export const apiDestinationRepository: DestinationRepository = {
  async getDestinations() { return parseResponse(z.object({ data: z.array(destinationDtoSchema) }), await httpClient.get<unknown>('destinations')).data.map(mapDestination); },
  async getDestinationBySlug(slug) {
    try { return mapDestination(parseResponse(z.object({ data: destinationDtoSchema }), await httpClient.get<unknown>(`destinations/${encodeURIComponent(slug)}`)).data); }
    catch (error) { if (error instanceof ApiError && error.status === 404) return undefined; throw error; }
  },
};
