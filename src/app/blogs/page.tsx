import Image from 'next/image';
import Link from 'next/link';
import { blogs } from '@/data/content';
import { PageHeading } from '@/components/ui/page-heading';
import { Reveal, TiltCard } from '@/components/ui/motion';
export const metadata = { title: 'The Travel Journal' };
export default function BlogsPage() { return <><PageHeading eyebrow="A LITTLE FUEL FOR YOUR WANDERLUST" title="Stories for" accent="the road." description="Places worth knowing, moments worth making and a little inspiration for wherever you’re headed next. Sample editorial content."/><Reveal><section className="section container blog-grid">{blogs.map(blog => <TiltCard className="blog-card" key={blog.slug}><Link href={`/blogs/${blog.slug}`} className="blog-image"><Image src={blog.image} alt={blog.title} fill sizes="(max-width: 700px) 100vw, 33vw"/></Link><div className="blog-meta"><span>{blog.category}</span><span>{blog.readTime}</span></div><h2><Link href={`/blogs/${blog.slug}`}>{blog.title}</Link></h2><p>{blog.excerpt}</p><Link className="text-link" href={`/blogs/${blog.slug}`}>Read More</Link></TiltCard>)}</section></Reveal></>; }
