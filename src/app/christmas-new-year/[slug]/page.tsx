import { notFound } from 'next/navigation';
import { getHolidayPackages, getHolidayPackageBySlug } from '@/features/packages';
import { PackageDetail } from '@/features/packages/components/package-detail';
export async function generateStaticParams() { return (await getHolidayPackages()).map(trip => ({ slug: trip.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const trip = await getHolidayPackageBySlug((await params).slug); return { title: trip?.title || 'Christmas & New Year Trip' }; }
export default async function HolidayPackagePage({ params }: { params: Promise<{ slug: string }> }) { const trip = await getHolidayPackageBySlug((await params).slug); if (!trip) notFound(); return <PackageDetail trip={trip}/>; }
