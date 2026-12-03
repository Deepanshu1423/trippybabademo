import { Suspense } from 'react';
import { PageHeading } from '@/components/ui/page-heading';
import { DestinationListing } from '@/features/destinations/components/destination-listing';
import Loading from '../loading';
export const metadata = { title: 'Explore Destinations' };
export default function DestinationsPage() { return <><PageHeading eyebrow="PLACES THAT STAY WITH YOU" title="Where will your" accent="curiosity take you?" description="From places close to home to corners of the world you’ve only dreamed of. Your next happy place is in here."/><Suspense fallback={<Loading/>}><DestinationListing/></Suspense></>; }
