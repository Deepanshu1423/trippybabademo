'use client';
import { usePackages } from '@/features/packages/hooks/use-packages';
import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { PackageCard } from '@/features/packages/components/package-card';
import { SectionHeading } from '@/components/ui/section-heading';
export function Trending() {
  const { packages } = usePackages();

  const [tab, setTab] = useState('All adventures');
  const carousel = useRef<HTMLDivElement>(null);
  const trips = packages.filter(p => tab === 'All adventures' || (tab === 'India escapes' ? p.region === 'domestic' : tab === 'Go international' ? p.region === 'international' : p.category === 'Backpacking Trips')).slice(0, 8);
  return <section className="section container" id="trending"><SectionHeading eyebrow="THE ONES EVERYONE’S DAYDREAMING ABOUT" title="Your next great" accent="story starts here." description="Handpicked escapes. Unforgettable moments. A price that feels just right." href="/packages"/><div className="tabs-and-controls"><div className="pill-tabs" role="tablist" aria-label="Trending trip categories">{['All adventures', 'India escapes', 'Go international', 'Group getaways'].map(t => <button role="tab" aria-selected={tab === t} key={t} onClick={() => { setTab(t); carousel.current?.scrollTo({ left: 0 }); }} className={tab === t ? 'active' : ''}>{t}</button>)}</div><div className="carousel-buttons"><button className="icon-button" aria-label="Previous packages" onClick={() => carousel.current?.scrollBy({ left: -400, behavior: 'smooth' })}><ChevronLeft size={18}/></button><button className="icon-button" aria-label="Next packages" onClick={() => carousel.current?.scrollBy({ left: 400, behavior: 'smooth' })}><ChevronRight size={18}/></button></div></div><div className="package-carousel" ref={carousel} role="tabpanel">{trips.map(trip => <PackageCard trip={trip} key={trip.id}/>)}</div><p className="demo-caption">A little heads-up: prices and availability shown are sample demo data.</p></section>;
}
