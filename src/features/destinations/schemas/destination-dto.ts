import { z } from 'zod';
import type { Destination } from '../types';
export const destinationDtoSchema = z.object({ name: z.string(), slug: z.string(), region: z.enum(['domestic', 'international']), image_url: z.string(), mood: z.string(), description: z.string() });
export type DestinationDTO = z.infer<typeof destinationDtoSchema>;
export function mapDestination({ image_url, ...fields }: DestinationDTO): Destination { return { ...fields, image: image_url }; }
