'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, MapPin, CalendarDays, Clock3, Phone, Star } from 'lucide-react';
import type { TravelPackage } from '@/types';
import { currency, formatDate } from '@/lib/utils';
import { useApp } from '@/components/layout/providers';

const moods: Record<string, string> = { kashmir: 'a little closer to paradise', himachal: 'mountains. memories. more.', spiti: 'the road less travelled', ladakh: 'where the wild roads lead', meghalaya: 'somewhere above the clouds', kerala: 'a slower kind of beautiful', bali: 'your island state of mind', thailand: 'a little tropical daydream', uttarakhand: 'a little closer to the sky', rajasthan: 'a thousand colourful stories', goa: 'sunsets look good on you', andaman: 'somewhere in the blue', bhutan: 'happiness along the way' };
export function PosterTripCard({ trip, departure, holiday = false, destinationLabel, href, imageSrc, designedArtwork = false, editorial = false }: { trip: TravelPackage; departure?: string; holiday?: boolean; destinationLabel?: string; href?: string; imageSrc?: string; designedArtwork?: boolean; editorial?: boolean }) {
  const { wishlist, toggleWishlist, openEnquiry } = useApp();
  const saved = wishlist.includes(trip.id);
  const tripHref = href || `/packages/${trip.slug}`;
  const place = destinationLabel || (trip.destination === 'Himachal Pradesh' ? 'Himachal' : trip.destination === 'Spiti Valley' ? 'Spiti Valley' : trip.destination);
  return <article className={`poster-trip poster-${trip.destinationSlug} ${holiday ? 'poster-holiday' : ''} ${designedArtwork ? 'poster-designed' : ''} ${editorial ? 'poster-editorial' : ''}`}>
    <Image className="poster-background" src={imageSrc || trip.images[0]} alt={designedArtwork ? `${trip.title} original travel poster illustration` : `${place} illustrative travel photography`} fill quality={designedArtwork ? 95 : 85} sizes="(max-width: 700px) 82vw, (max-width: 1050px) 44vw, 25vw"/>
    <div className="poster-shade"/>
    <Link className="poster-cover-link" href={tripHref} aria-label={`Explore ${trip.title}`}/>
    {trip.badge === 'Bestseller' && <span className="poster-badge"><Star size={11} fill="currentColor"/> Bestseller</span>}
    <button className="poster-quick-enquiry" aria-label="Get a Quote" title={`Enquire about ${trip.title}`} onClick={() => openEnquiry(trip.title)}><Phone size={17}/></button>
    <button className={`favourite-button ${saved ? 'saved' : ''}`} aria-label={`${saved ? 'Remove' : 'Save'} ${trip.title} ${saved ? 'from' : 'to'} wishlist`} aria-pressed={saved} onClick={() => toggleWishlist(trip.id)}><Heart size={18} fill={saved ? 'currentColor' : 'none'}/></button>
    <div className="poster-heading" aria-hidden="true"><span>{holiday ? 'CHRISTMAS & NEW YEAR SPECIAL' : trip.category === 'Himalayan Treks' ? 'THE HIMALAYAN COLLECTION' : 'THE TRIPPYBABA COLLECTION'}</span><strong>{place}</strong><em>{moods[trip.destinationSlug] || 'new places. new perspectives.'}</em></div>
    <div className="poster-content"><h3><Link href={tripHref}>{trip.title}</Link></h3><span className="poster-route"><MapPin size={12}/>{trip.start} to {trip.end}</span><div className="poster-facts"><span><Clock3 size={13}/>{trip.duration - 1}N/{trip.duration}D</span><span><CalendarDays size={13}/>{departure ? formatDate(departure) : `${trip.months[0].slice(0,3)} – ${trip.months.at(-1)?.slice(0,3)}`}</span></div><div className="poster-price"><div><del>{currency(trip.originalPrice)}</del><strong>{currency(trip.price)}</strong></div><div className="poster-offer"><span className={`poster-saving ${editorial ? 'poster-discount' : ''}`}>{editorial ? <><span>Up to</span><b>{(trip.originalPrice - trip.price).toLocaleString('en-IN')}<small>OFF</small></b></> : <>Save <b>{currency(trip.originalPrice - trip.price)}</b></>}</span><span className="poster-demo-rating" aria-label="Illustrative five star rating">{[0,1,2,3,4].map(i => <Star key={i} size={11} fill="currentColor"/>)}<small>demo</small></span></div></div></div>
  </article>;
}
