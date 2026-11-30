import Link from 'next/link';
import Image from 'next/image';
import type { Destination } from '@/types';
import { TiltCard } from '@/components/ui/motion';
export function DestinationCard({ destination, index = 0 }: { destination: Destination; index?: number }) {
  return <TiltCard className={`destination-card destination-${index}`}><Link href={`/destinations/${destination.slug}`}><Image src={destination.image} alt={`${destination.name} destination`} fill sizes="(max-width: 600px) 75vw, (max-width: 1000px) 40vw, 25vw"/><div className="destination-overlay"><span>{destination.mood}</span><h3>{destination.name}</h3><span className="destination-explore">Discover the escape</span></div></Link></TiltCard>;
}
