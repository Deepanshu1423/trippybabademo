import { notFound } from 'next/navigation';
import { packages } from '@/data/packages';
import { PackageDetail } from '@/components/packages/package-detail';
export function generateStaticParams() { return packages.map(p => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const p = packages.find(p => p.slug === slug); return { title: p?.title || 'Trip Not Found', description: p?.description }; }
export default async function DetailPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const trip = packages.find(p => p.slug === slug); if (!trip) notFound(); return <PackageDetail trip={trip}/>; }
