import { destinations } from '../data/destinations';
import type { DestinationRepository } from './destination-repository';
export const mockDestinationRepository: DestinationRepository = {
  async getDestinations() { return destinations; },
  async getDestinationBySlug(slug) { return destinations.find(destination => destination.slug === slug); },
};
