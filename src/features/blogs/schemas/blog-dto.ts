import { z } from 'zod';
import type { Blog } from '../types';
export const blogDtoSchema = z.object({ slug: z.string(), title: z.string(), category: z.string(), image_url: z.string(), excerpt: z.string(), read_time: z.string(), paragraphs: z.array(z.object({ title: z.string(), text: z.string() })) });
export type BlogDTO = z.infer<typeof blogDtoSchema>;
export function mapBlog({ image_url, read_time, ...fields }: BlogDTO): Blog { return { ...fields, image: image_url, readTime: read_time }; }
