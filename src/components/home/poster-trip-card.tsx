'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, MapPin, CalendarDays, Clock3 } from 'lucide-react';
import type { TravelPackage } from '@/types';
import { currency, formatDate } from '@/lib/utils';
import { useApp } from '@/components/layout/providers';

const moods: Record<string, string> = { kashmir: 'a little closer to paradise', himachal: 'follow the mountain calling', spiti: 'take the road less travelled', ladakh: 'where the wild roads lead', meghalaya: 'somewhere above the clouds', kerala: 'slow down. breathe it in.', bali: 'find your island state of mind', thailand: 'a little tropical daydream', uttarakhand: 'leave the everyday behind', rajasthan: 'a thousand colourful stories', goa: 'sunsets look good on you', andaman: 'somewhere in the blue' };
export function PosterTripCard({ trip, departure, holiday = false }: { trip: TravelPackage; departure?: string; holiday?: boolean }) {
  const { wishlist, toggleWishlist, openEnquiry } = useApp();
  const saved = wishlist.includes(trip.id);
  const artwork = ['himachal', 'spiti', 'meghalaya'].includes(trip.destinationSlug);
  return <article className={`poster-trip poster-${trip.destinationSlug} ${holiday ? 'poster-holiday' : ''} ${artwork ? 'poster-artwork' : ''}`}>
    <Image className="poster-background" src={artwork ? `/images/creative/${trip.destinationSlug}-poster.webp` : trip.images[0]} alt={`${trip.destination} illustrative travel ${artwork ? 'artwork' : 'photography'}`} fill sizes="(max-width: 600px) 82vw, (max-width: 1050px) 44vw, 24vw"/>
    <div className="poster-shade"/>
    <Link className="poster-cover-link" href={`/packages/${trip.slug}`} aria-label={`Explore ${trip.title}`}/>
    <span className="poster-badge">{holiday ? 'Winter collection' : trip.badge}</span>
    <button className={`favourite-button ${saved ? 'saved' : ''}`} aria-label={`${saved ? 'Remove' : 'Save'} ${trip.title} ${saved ? 'from' : 'to'} wishlist`} aria-pressed={saved} onClick={() => toggleWishlist(trip.id)}><Heart size={18} fill={saved ? 'currentColor' : 'none'}/></button>
    <div className="poster-heading" aria-hidden="true"><span>{holiday ? 'A SEASON TO REMEMBER' : 'FIND YOUR TRIPPY SIDE'}</span><strong>{trip.destination === 'Himachal Pradesh' ? 'Himachal' : trip.destination}</strong><em>{moods[trip.destinationSlug] || 'new places. new perspectives.'}</em></div>
    <div className="poster-content"><h3><Link href={`/packages/${trip.slug}`}>{trip.title}</Link></h3><span className="poster-route"><MapPin size={13}/>{trip.start} to {trip.end}</span><div className="poster-facts"><span><Clock3 size={14}/>{trip.duration - 1}N / {trip.duration}D</span><span><CalendarDays size={14}/>{departure ? formatDate(departure) : `${trip.months[0].slice(0,3)} – ${trip.months.at(-1)?.slice(0,3)}`}</span></div><div className="poster-price"><div><del>{currency(trip.originalPrice)}</del><strong>{currency(trip.price)}<small> / person</small></strong></div><span className="poster-saving">Save<br/><b>{currency(trip.originalPrice - trip.price)}</b></span></div><div className="poster-actions"><Link href={`/packages/${trip.slug}`}>View Trip</Link><button onClick={() => openEnquiry(trip.title)}>Get a Quote</button></div></div>
  </article>;
}
