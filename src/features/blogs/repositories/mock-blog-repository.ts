import { blogs } from '../data/blogs';
import type { BlogRepository } from './blog-repository';
export const mockBlogRepository: BlogRepository = {
  async getBlogs() { return blogs; },
  async getBlogBySlug(slug) { return blogs.find(blog => blog.slug === slug); },
};
