import type { Metadata } from 'next';
import { HoneymoonPage } from '@/features/honeymoon/components/honeymoon-page';

export const metadata: Metadata = {
  title: 'Honeymoon Trips & Romantic Getaways',
  description: 'Find your first adventure together. Explore romantic honeymoon trips in India and abroad, private island stays and personalised escapes with TrippyBaba.',
};
export default function Page() { return <HoneymoonPage/>; }
