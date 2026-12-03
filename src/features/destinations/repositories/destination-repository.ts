import type { Destination } from '../types';
export interface DestinationRepository {
  getDestinations(): Promise<Destination[]>;
  getDestinationBySlug(slug: string): Promise<Destination | undefined>;
}
