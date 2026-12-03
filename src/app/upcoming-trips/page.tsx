import { PageHeading } from '@/components/ui/page-heading';
import { UpcomingDepartures } from '@/features/packages/components/upcoming-departures';
import { Reveal } from '@/components/ui/motion';
export const metadata = { title: 'Upcoming Departures' };
export default function UpcomingPage() { return <><PageHeading eyebrow="PUT AN ADVENTURE ON YOUR CALENDAR" title="Less someday." accent="More let’s go." description="Pick a month, find your people and make a little room for a great escape. All dates and seats are demo data."/><Reveal className="section container"><UpcomingDepartures/></Reveal></>; }
