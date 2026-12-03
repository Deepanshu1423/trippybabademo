import Image from 'next/image';
import Link from 'next/link';
import { Clock3 } from 'lucide-react';
import { Reveal } from '@/components/ui/motion';

import type { Blog } from '../types';
export function BlogDetail({ blog }: { blog: Blog }) { return <article className="blog-detail"><div className="container"><div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><Link href="/blogs">Travel journal</Link><span>/</span><span>{blog.category}</span></div><Reveal className="article-heading"><span className="eyebrow">{blog.category}</span><h1>{blog.title}</h1><p>{blog.excerpt}</p><div><span>TrippyBaba Journal · Sample editorial</span><span><Clock3 size={15}/>{blog.readTime}</span></div></Reveal><div className="article-image"><Image src={blog.image} alt={blog.title} fill priority sizes="100vw"/></div><div className="article-body">{blog.paragraphs.map(section => <Reveal key={section.title}><section><h2>{section.title}</h2><p>{section.text}</p></section></Reveal>)}<p className="article-note">This is sample editorial content for the frontend demo. Check current local conditions, official travel advice and entry requirements when planning a real trip.</p><Link className="btn btn-primary" href="/packages">Find your next story</Link><Link className="text-link article-back" href="/blogs">Back to the journal</Link></div></div></article>; }
