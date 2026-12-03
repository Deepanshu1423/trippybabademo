import { Suspense } from 'react';
import { PageHeading } from '@/components/ui/page-heading';
import { PackageListing } from '@/features/packages/components/package-listing';
import Loading from '../loading';
export const metadata = { title: 'Your Travel Wishlist' };
export default function WishlistPage() { return <><PageHeading eyebrow="KEEP A LITTLE WANDERLUST CLOSE" title="Your someday list." accent="Ready when you are." description="All the little adventures you’ve saved, waiting for the right moment. Saved on this browser only."/><Suspense fallback={<Loading/>}><PackageListing savedOnly/></Suspense></>; }
