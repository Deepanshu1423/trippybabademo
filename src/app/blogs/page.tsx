import { getBlogs } from '@/features/blogs';
import { BlogList } from '@/features/blogs/components/blog-list';
export const metadata = { title: 'The Travel Journal' };
export default async function BlogsPage() { return <BlogList blogs={await getBlogs()}/>; }
