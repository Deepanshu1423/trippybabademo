import { notFound } from 'next/navigation';
import { getDestinations, getDestinationBySlug } from '@/features/destinations';
import { getPackages } from '@/features/packages';
import { DestinationDetail } from '@/features/destinations/components/destination-detail';
export async function generateStaticParams() { return (await getDestinations()).map(destination => ({ slug: destination.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const destination = await getDestinationBySlug((await params).slug); return { title: destination ? `Discover ${destination.name}` : 'Destination Not Found', description: destination?.description }; }
export default async function DestinationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [destination, packages] = await Promise.all([getDestinationBySlug(slug), getPackages()]);
  if (!destination) notFound();
  return <DestinationDetail d={destination} trips={packages.filter(trip => trip.destinationSlug === slug)}/>;
}
