import { cache } from 'react';
import { apiConfig } from '@/lib/api/api-config';
const repository = cache(async () => apiConfig.useMockData
  ? (await import('../repositories/mock-blog-repository')).mockBlogRepository
  : (await import('../repositories/api-blog-repository')).apiBlogRepository);
export const getBlogs = cache(async () => (await repository()).getBlogs());
export const getBlogBySlug = cache(async (slug: string) => (await repository()).getBlogBySlug(slug));
