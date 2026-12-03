import { z } from 'zod';
import { httpClient } from '@/lib/api/http-client';
import { ApiError } from '@/lib/api/api-error';
import { parseResponse } from '@/lib/api/parse-response';
import { blogDtoSchema, mapBlog } from '../schemas/blog-dto';
import type { BlogRepository } from './blog-repository';
export const apiBlogRepository: BlogRepository = {
  async getBlogs() { return parseResponse(z.object({ data: z.array(blogDtoSchema) }), await httpClient.get<unknown>('blogs')).data.map(mapBlog); },
  async getBlogBySlug(slug) {
    try { return mapBlog(parseResponse(z.object({ data: blogDtoSchema }), await httpClient.get<unknown>(`blogs/${encodeURIComponent(slug)}`)).data); }
    catch (error) { if (error instanceof ApiError && error.status === 404) return undefined; throw error; }
  },
};
