'use client';
import { months } from '@/config/travel';
import { usePackages } from '@/features/packages/hooks/use-packages';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CalendarDays, Clock3, MapPin } from 'lucide-react';

import { selectUpcomingTrips } from '../utils/upcoming-trips';
import type { Region } from '@/types';
import { currency, formatDate } from '@/lib/utils';
import { useApp } from '@/components/layout/providers';
import { TiltCard } from '@/components/ui/motion';
export function UpcomingDepartures({ compact = false }: { compact?: boolean }) {
  const { packages } = usePackages();

  const [region, setRegion] = useState<Region>('domestic');
  const [month, setMonth] = useState('December');
  const [visible, setVisible] = useState(8);
  const { openEnquiry } = useApp();
  const rows = selectUpcomingTrips(packages, { region, month });
  return <div className="departures"><div className="departures-toolbar"><div className="pill-tabs" role="tablist" aria-label="Departure region">{['domestic', 'international'].map(r => <button role="tab" aria-selected={region === r} className={region === r ? 'active' : ''} key={r} onClick={() => { setRegion(r as Region); setVisible(8); }}>{r === 'domestic' ? 'Within India' : 'Around the world'}</button>)}</div><label className="month-select"><CalendarDays size={16}/><select aria-label="Departure month" value={month} onChange={e => { setMonth(e.target.value); setVisible(8); }}>{months.map(m => <option key={m}>{m}</option>)}</select></label></div><div className="departures-grid" role="tabpanel">{rows.slice(0, compact ? 4 : visible).map(({ trip, departure }) => <TiltCard className="departure-card" key={`${trip.id}-${departure.date}`}><div className="departure-image"><Image src={trip.images[0]} alt={trip.destination} fill sizes="(max-width: 640px) 100px, 140px"/></div><div className="departure-info"><span className="departure-date"><CalendarDays size={13}/>{formatDate(departure.date)}</span><h3><Link href={`/packages/${trip.slug}`}>{trip.title}</Link></h3><p><Clock3 size={13}/>{trip.duration} days <span>·</span><MapPin size={13}/>{trip.start}</p><span className={`availability ${departure.seats <= 3 ? 'limited' : ''}`}>{departure.seats === 0 ? 'Waitlist open' : departure.seats <= 3 ? `Just ${departure.seats} demo seats left` : `${departure.seats} demo seats available`}</span></div><div className="departure-price"><strong>{currency(trip.price)}</strong><small>per person</small>{departure.seats === 0 ? <button className="text-link" onClick={() => openEnquiry(`${trip.title} — waitlist ${formatDate(departure.date)}`)}>Join waitlist</button> : <Link className="text-link" href={`/packages/${trip.slug}`}>View Trip</Link>}</div></TiltCard>)}</div>{!rows.length && <div className="empty-state"><CalendarDays size={36}/><h3>A new adventure is on its way.</h3><p>No sample departures for {month}. Try another month or region.</p></div>}{!compact && rows.length > visible && <button className="btn btn-outline load-more" onClick={() => setVisible(visible + 8)}>Load more departures</button>}<p className="demo-caption">Sample departures from Nov 2026 to Oct 2027. Routes and availability require confirmation; seasonal conditions may affect travel.</p></div>;
}
