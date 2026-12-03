import { notFound } from 'next/navigation';
import { getPackages, getPackageBySlug } from '@/features/packages';
import { PackageDetail } from '@/features/packages/components/package-detail';
export async function generateStaticParams() { return (await getPackages()).map(trip => ({ slug: trip.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const trip = await getPackageBySlug((await params).slug); return { title: trip?.title || 'Trip Not Found', description: trip?.description }; }
export default async function DetailPage({ params }: { params: Promise<{ slug: string }> }) { const trip = await getPackageBySlug((await params).slug); if (!trip) notFound(); return <PackageDetail trip={trip}/>; }
