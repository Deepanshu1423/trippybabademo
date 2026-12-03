import { Suspense } from 'react';
import { PageHeading } from '@/components/ui/page-heading';
import { PackageListing } from '@/features/packages/components/package-listing';
import Loading from '../loading';
export const metadata = { title: 'Find Your Adventure' };
export default function PackagesPage() { return <><PageHeading eyebrow="FIND YOUR KIND OF GETAWAY" title="So many ways" accent="to feel alive." description="From a quick mountain break to a faraway island. Find the adventure that feels like you."/><Suspense fallback={<Loading/>}><PackageListing/></Suspense></>; }
