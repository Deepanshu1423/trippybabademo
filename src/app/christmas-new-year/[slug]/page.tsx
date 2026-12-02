import { notFound } from 'next/navigation';
import { holidayPackages } from '@/data/seasonal';
import { PackageDetail } from '@/components/packages/package-detail';

export function generateStaticParams() { return holidayPackages.map(trip => ({ slug: trip.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { title: holidayPackages.find(trip => trip.slug === slug)?.title || 'Christmas & New Year Trip' };
}
export default async function HolidayPackagePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const trip = holidayPackages.find(trip => trip.slug === slug);
  if (!trip) notFound();
  return <PackageDetail trip={trip}/>;
}
