import { Suspense } from 'react';
import { PageHeading } from '@/components/ui/page-heading';
import { PackageListing } from '@/features/packages/components/package-listing';
import Loading from '../../loading';
export const metadata = { title: 'Domestic Travel Packages' };
export default function DomesticPage() { return <><PageHeading eyebrow="INCREDIBLE INDIA, YOUR WAY" title="Closer to home." accent="Far from ordinary." description="Himalayan mornings, coastal afternoons and roads worth taking. Rediscover the extraordinary in India."/><Suspense fallback={<Loading/>}><PackageListing region="domestic"/></Suspense></>; }
