import { Suspense } from 'react';
import { PageHeading } from '@/components/ui/page-heading';
import { PackageListing } from '@/features/packages/components/package-listing';
import Loading from '../../loading';
export const metadata = { title: 'International Travel Packages' };
export default function InternationalPage() { return <><PageHeading eyebrow="A WORLD WAITING FOR YOU" title="A little further." accent="A lot more wonder." description="Fill your passport with stories. Explore thoughtfully planned escapes to beautiful places around the world."/><Suspense fallback={<Loading/>}><PackageListing region="international"/></Suspense></>; }
