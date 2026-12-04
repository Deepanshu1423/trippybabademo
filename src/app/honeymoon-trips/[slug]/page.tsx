import { notFound } from 'next/navigation';
import { allHoneymoonTours } from '@/features/honeymoon/data/honeymoon';
import { HoneymoonTourDetail } from '@/features/honeymoon/components/honeymoon-tour-detail';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tour = allHoneymoonTours.find(item => item.slug === slug);
  return { title: tour?.title || 'Honeymoon trip not found' };
}
export default async function HoneymoonDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tour = allHoneymoonTours.find(item => item.slug === slug);
  if (!tour) notFound();
  return <HoneymoonTourDetail tour={tour}/>;
}
