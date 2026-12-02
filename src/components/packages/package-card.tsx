'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, Clock3, MapPin, CalendarDays } from 'lucide-react';
import type { TravelPackage } from '@/types';
import { currency } from '@/lib/utils';
import { useApp } from '@/components/layout/providers';
import { TiltCard } from '@/components/ui/motion';
export function PackageCard({ trip }: { trip: TravelPackage }) {
  const { wishlist, toggleWishlist, openEnquiry } = useApp();
  const saved = wishlist.includes(trip.id);
  const detailPath = `${trip.id.startsWith('holiday-') ? '/christmas-new-year' : '/packages'}/${trip.slug}`;
  return <TiltCard className="package-card"><article><div className="package-image"><Link href={detailPath} aria-label={`Explore ${trip.title}`}><Image src={trip.images[0]} alt={`${trip.destination} travel landscape`} fill sizes="(max-width: 640px) 90vw, (max-width: 1000px) 45vw, 30vw"/></Link><span className={`package-badge ${trip.region === 'international' ? 'badge-teal' : ''}`}>{trip.badge}</span><button className={`favourite-button ${saved ? 'saved' : ''}`} aria-label={`${saved ? 'Remove' : 'Save'} ${trip.title} ${saved ? 'from' : 'to'} wishlist`} aria-pressed={saved} onClick={() => toggleWishlist(trip.id)}><Heart size={18} fill={saved ? 'currentColor' : 'none'}/></button><div className="image-location"><MapPin size={13}/>{trip.destination}</div></div><div className="package-body"><div className="package-meta"><span><Clock3 size={14}/>{trip.duration - 1}N / {trip.duration}D</span><span><CalendarDays size={14}/>{trip.months[0]} – {trip.months[trip.months.length - 1]}</span></div><Link href={detailPath} className="package-title"><h3>{trip.title}</h3></Link><p className="package-route"><MapPin size={14}/>{trip.start} to {trip.end}</p><div className="package-price"><div><span className="price-label">Starting from <del>{currency(trip.originalPrice)}</del></span><strong>{currency(trip.price)}<small> / person</small></strong></div><span className="save-label">Save {currency(trip.originalPrice - trip.price)}</span></div><div className="package-actions"><Link href={detailPath} className="btn btn-outline">View Details</Link><button className="btn btn-primary" onClick={() => openEnquiry(trip.title)}>Enquire Now</button></div></div></article></TiltCard>;
}
