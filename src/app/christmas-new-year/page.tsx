import type { Metadata } from 'next';
import { SeasonalPage } from '@/features/packages/components/seasonal-page';

export const metadata: Metadata = {
  title: 'Christmas & New Year Trips 2026–27',
  description: 'Snowy escapes, festive group adventures and New Year island days. Explore the TrippyBaba Christmas and New Year collection. PAY LESS TRAVEL MORE.',
};
export default function ChristmasNewYearPage() { return <SeasonalPage/>; }
