import { cache } from 'react';
import { apiConfig } from '@/lib/api/api-config';
const repository = cache(async () => apiConfig.useMockData
  ? (await import('../repositories/mock-destination-repository')).mockDestinationRepository
  : (await import('../repositories/api-destination-repository')).apiDestinationRepository);
export const getDestinations = cache(async () => (await repository()).getDestinations());
export const getDestinationBySlug = cache(async (slug: string) => (await repository()).getDestinationBySlug(slug));
