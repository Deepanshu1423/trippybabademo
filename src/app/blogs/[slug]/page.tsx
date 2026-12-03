import { notFound } from 'next/navigation';
import { getBlogs, getBlogBySlug } from '@/features/blogs';
import { BlogDetail } from '@/features/blogs/components/blog-detail';
export async function generateStaticParams() { return (await getBlogs()).map(blog => ({ slug: blog.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const blog = await getBlogBySlug((await params).slug); return { title: blog?.title || 'Story Not Found', description: blog?.excerpt }; }
export default async function BlogPage({ params }: { params: Promise<{ slug: string }> }) { const blog = await getBlogBySlug((await params).slug); if (!blog) notFound(); return <BlogDetail blog={blog}/>; }
