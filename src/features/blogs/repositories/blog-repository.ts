import type { Blog } from '../types';
export interface BlogRepository { getBlogs(): Promise<Blog[]>; getBlogBySlug(slug: string): Promise<Blog | undefined> }
