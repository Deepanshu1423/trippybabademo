import { z } from 'zod';
import type { TravelPackage } from '../types';
export const packageDtoSchema = z.object({
  id: z.string(), slug: z.string(), title: z.string(), destination: z.string(), destination_slug: z.string(),
  region: z.enum(['domestic', 'international']), category: z.string(), duration: z.number().int().positive(),
  original_price: z.number().nonnegative(), price: z.number().nonnegative(), images: z.array(z.string()).min(1),
  description: z.string(), highlights: z.array(z.string()),
  itinerary: z.array(z.object({ day: z.number().int().positive(), title: z.string(), description: z.string() })),
  inclusions: z.array(z.string()), exclusions: z.array(z.string()),
  departures: z.array(z.object({ date: z.iso.date(), seats: z.number().int().nonnegative() })),
  start: z.string(), end: z.string(), months: z.array(z.string()), badge: z.string(),
});
export type PackageDTO = z.infer<typeof packageDtoSchema>;
export const seasonalTripDtoSchema = z.object({ package: packageDtoSchema, artwork: z.string(), group: z.enum(['north', 'northeast', 'south', 'international', 'treks']), girls: z.boolean().optional(), biking: z.boolean().optional() });
export function mapPackage(dto: PackageDTO): TravelPackage {
  const { destination_slug, original_price, ...fields } = dto;
  return { ...fields, destinationSlug: destination_slug, originalPrice: original_price };
}
