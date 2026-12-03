'use client';
import { usePackages } from '@/features/packages/hooks/use-packages';
import { useDestinations } from '@/features/destinations/hooks/use-destinations';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type ReactNode, type UIEvent } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight, Clock3, Luggage, MapPin, MessageSquare, Pause, Phone, Play, Snowflake, Star, Users } from 'lucide-react';
import type { HolidayTrip } from '@/features/packages/types';


import { currency } from '@/lib/utils';
import { useApp } from '@/components/layout/providers';
import { Snowfall } from './snowfall';
import { SeasonalMemories, SeasonalExplorer, SeasonalClosing } from './seasonal-extras';

const categories = [
  ['backpacking', 'Backpacking'], ['biking', 'Biking'], ['treks', 'Treks'],
  ['international', 'International'], ['all-girls', 'All Girls'], ['customized', 'Customized'],
] as const;
const heroSlides = [
  { image: 'hero-christmas', alt: 'Christmas and New Year trips and treks in a snowy Himalayan landscape' },
  { image: 'hero-backpacking', alt: 'Winter backpacking journeys across India with friends and Himalayan scenery' },
];

function Dots({ count, current, onChange, label }: { count: number; current: number; onChange: (index: number) => void; label: string }) {
  return <div className="seasonal-dots">{Array.from({ length: count }, (_, i) => <button type="button" key={i} aria-label={`${label} ${i + 1}`} aria-pressed={i === current} className={i === current ? 'active' : ''} onClick={() => onChange(i)}/>)}</div>;
}

function HeroBanner() {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  useEffect(() => {
    if (paused || hovered || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setSlide(previous => (previous + 1) % heroSlides.length), 7000);
    return () => clearInterval(timer);
  }, [paused, hovered]);
  return <section className="seasonal-hero" aria-label="Christmas and New Year collections" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
    <h1 className="sr-only">Christmas &amp; New Year Trips 2026–27</h1>
    <div className="seasonal-candy-frame"><div className="seasonal-hero-image">
      <Image key={slide} src={`/images/seasonal/${heroSlides[slide].image}.webp`} alt={heroSlides[slide].alt} fill priority quality={95} sizes="(max-width: 900px) 130vw, 100vw"/>
      <a href="#festive-trips" className="btn btn-primary seasonal-banner-cta">View all trips</a>
      <button className="seasonal-autoplay" type="button" aria-label={paused ? 'Play festive banners' : 'Pause festive banners'} onClick={() => setPaused(!paused)}>{paused ? <Play size={16}/> : <Pause size={16}/>}</button>
    </div></div>
    <Dots count={heroSlides.length} current={slide} onChange={index => { setSlide(index); setPaused(true); }} label="Show festive banner"/>
  </section>;
}

function HolidayCard({ item }: { item: HolidayTrip }) {
  const { openEnquiry } = useApp();
  const { trip } = item;
  return <article className="seasonal-candy-frame seasonal-poster">
    <div className="seasonal-poster-inner">
      <Image src={item.artwork} alt={`${trip.title} travel poster`} fill quality={95} sizes="(max-width: 600px) 88vw, (max-width: 1000px) 48vw, 25vw"/>
      <div className="seasonal-poster-shade"/>
      <Link className="seasonal-poster-cover" href={`/christmas-new-year/${trip.slug}`} aria-label={`Explore ${trip.title}`}/>
      {['himachal', 'spiti', 'uttarakhand-backpacking'].some(name => item.artwork.endsWith(`poster-${name}.webp`)) && <span className="seasonal-bestseller"><Snowflake size={12}/> Bestseller</span>}
      <button className="seasonal-card-enquiry" type="button" aria-label={`Enquire about ${trip.title}`} onClick={() => openEnquiry(trip.title)}><Phone size={17}/></button>
      <div className="seasonal-poster-content">
        <h3><Link href={`/christmas-new-year/${trip.slug}`}>{trip.title}</Link></h3>
        <span className="seasonal-route"><MapPin size={12}/>{trip.start} to {trip.end}</span>
        <div className="seasonal-card-meta"><span><Clock3 size={14}/>{trip.duration - 1}N/{trip.duration}D</span><span><CalendarDays size={14}/>Dec – Jan</span></div>
        <div className="seasonal-card-bottom"><div className="seasonal-card-price"><del>{currency(trip.originalPrice)}</del><strong>{currency(trip.price)}</strong></div><div className="seasonal-discount"><span>Up to <b>{currency(trip.originalPrice - trip.price)} off</b></span><div aria-label="Illustrative traveller rating">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={12} fill="currentColor"/>)}<small>(demo)</small></div></div></div>
      </div>
    </div>
  </article>;
}

function useSeasonalTrack(collectionKey: string) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [lastIndex, setLastIndex] = useState(0);
  useEffect(() => {
    const container = track.current;
    if (!container) return;
    setIndex(0); container.scrollTo({ left: 0, behavior: 'instant' });
    const resize = () => {
      const first = container.firstElementChild as HTMLElement | null;
      const step = first ? first.getBoundingClientRect().width + parseFloat(getComputedStyle(container).columnGap) : container.clientWidth;
      setLastIndex(Math.max(0, Math.ceil((container.scrollWidth - container.clientWidth - 1) / step)));
    };
    resize();
    const observer = new ResizeObserver(resize); observer.observe(container);
    return () => observer.disconnect();
  }, [collectionKey]);
  function go(next: number) {
    const container = track.current;
    if (!container) return;
    const first = container.firstElementChild as HTMLElement | null;
    const step = first ? first.getBoundingClientRect().width + parseFloat(getComputedStyle(container).columnGap) : container.clientWidth;
    container.scrollTo({ left: Math.max(0, Math.min(lastIndex, next)) * step, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }
  function onScroll(event: UIEvent<HTMLDivElement>) {
    const node = event.currentTarget;
    const card = node.firstElementChild as HTMLElement | null;
    if (card) setIndex(Math.min(lastIndex, Math.round(node.scrollLeft / (card.getBoundingClientRect().width + parseFloat(getComputedStyle(node).columnGap)))));
  }
  return { track, index, lastIndex, go, onScroll };
}

function CollectionHeading({ title, id, tabs, actions }: { title: string; id?: string; tabs: ReactNode; actions?: ReactNode }) {
  return <div className="seasonal-section-heading">
    <div className="seasonal-heading-snowflakes" aria-hidden="true">{[24, 32, 70, 81, 90].map((left, index) => <Snowflake key={left} size={[18, 22, 23, 16, 24][index]} style={{ left: `${left}%`, top: index % 2 ? '55%' : '12%' }}/>)}</div>
    <h2 id={id}>{title}</h2>{tabs}{actions && <div className="seasonal-heading-actions">{actions}</div>}
  </div>;
}

function Carousel({ items, label, heading }: { items: HolidayTrip[]; label: string; heading?: { title: string; tabs: ReactNode } }) {
  const { track, index, lastIndex, go, onScroll } = useSeasonalTrack(items.map(item => item.trip.id).join(','));
  const arrows = lastIndex > 0 ? <><button className="seasonal-carousel-button previous" type="button" aria-label={`Previous ${label}`} onClick={() => go(index === 0 ? lastIndex : index - 1)}><ChevronLeft size={20}/></button><button className="seasonal-carousel-button next" type="button" aria-label={`Next ${label}`} onClick={() => go(index >= lastIndex ? 0 : index + 1)}><ChevronRight size={20}/></button></> : undefined;
  return <section className="seasonal-collection" aria-label={label}>
    {heading && <CollectionHeading title={heading.title} tabs={heading.tabs} actions={arrows}/>}
    <div className="seasonal-carousel-wrap">
      <div className="seasonal-card-track" ref={track} onScroll={onScroll}>
        {items.map(item => <HolidayCard key={item.trip.id} item={item}/>)}
      </div>
      {!heading && arrows}
    </div>
    {lastIndex > 0 && <Dots count={lastIndex + 1} current={index} onChange={go} label={`Show ${label} trip`}/>}
    {!items.length && <div className="seasonal-empty">More festive departures are on their way. <Link href="/customized-trips">Plan a trip around your dates.</Link></div>}
  </section>;
}

function Tabs({ items, value, onChange, label }: { items: readonly (readonly [string, string])[]; value: string; onChange: (value: string) => void; label: string }) {
  return <div className="seasonal-tabs" role="tablist" aria-label={label}>{items.map(([key, title]) => <button key={key} type="button" role="tab" aria-selected={key === value} className={key === value ? 'active' : ''} onClick={() => onChange(key)}>{title}</button>)}</div>;
}

function PromoBanner({ variant = 'international' }: { variant?: 'international' | 'andaman' | 'customized' }) {
  const { holidayTrips } = usePackages();

  const [slide, setSlide] = useState(0);
  const andaman = variant === 'andaman';
  const customized = variant === 'customized';
  const artwork = customized ? ['international-tours', 'india'][slide] : variant;
  const alt = customized ? (slide ? 'India tour packages across North India, South India and North East India' : 'International tour packages with island and city escapes') : andaman ? 'Andaman island backpacking collection' : 'International backpacking adventures in Bali, Thailand, Vietnam and Bhutan';
  return <section className={`seasonal-promo${customized ? ' seasonal-custom-promo' : ''}`} aria-label={customized ? 'Customized tour collections' : andaman ? 'Andaman winter escape' : 'International backpacking adventures'}><div className="seasonal-candy-frame"><div className="seasonal-promo-image"><Image src={`/images/seasonal/banner-${artwork}.webp`} alt={alt} fill quality={95} sizes="(max-width: 600px) 230vw, (max-width: 900px) 150vw, 100vw"/><Link href={customized ? '/customized-trips' : andaman ? (holidayTrips.find(item => item.trip.destinationSlug === 'andaman') ? `/christmas-new-year/${holidayTrips.find(item => item.trip.destinationSlug === 'andaman')!.trip.slug}` : '/destinations/andaman') : '/packages/international'} className={`btn btn-primary seasonal-banner-cta${customized && slide ? ' seasonal-banner-cta-center' : ''}`}>{customized ? 'View all packages' : andaman ? 'View itinerary' : 'View all trips'}</Link></div></div>{customized && <Dots count={2} current={slide} onChange={setSlide} label="Show customized tour banner"/>}</section>;
}

function CustomizedTours() {
  const { holidayTrips } = usePackages();
  const destinations = useDestinations();

  const [region, setRegion] = useState('domestic');
  const names = region === 'domestic' ? ['himachal', 'kashmir', 'uttarakhand', 'spiti', 'rajasthan', 'meghalaya', 'andaman', 'kerala'] : ['bali', 'thailand', 'bhutan', 'vietnam', 'maldives'];
  const { track, index, lastIndex, go, onScroll } = useSeasonalTrack(region);
  return <section id="holiday-custom" className="seasonal-custom seasonal-feature-section" aria-labelledby="holiday-custom-title">
    <CollectionHeading title="Customized Tours" id="holiday-custom-title" tabs={<Tabs label="Customized destinations" value={region} onChange={setRegion} items={[["domestic", "India"], ["international", "International"]]}/>}/>
    <div className="seasonal-destination-track" ref={track} onScroll={onScroll}>{names.map(slug => {
      const destination = destinations.find(item => item.slug === slug);
      if (!destination) return null;
      const matching = holidayTrips.filter(item => item.trip.destinationSlug === slug);
      const image = region === 'domestic' ? `/images/seasonal/destination-${slug}.webp` : matching[0]?.artwork || destination.image;
      return <Link className="seasonal-destination" key={slug} href={`/destinations/${slug}`}><div><Image src={image} alt={`${destination.name} holiday collection`} fill sizes="(max-width: 600px) 86vw, (max-width: 900px) 50vw, (max-width: 1200px) 33vw, 25vw" quality={95}/><span><Snowflake size={12}/>{matching.length || 1}+ Packages</span></div><p><span>Starting Price</span><strong>{currency(matching.length ? Math.min(...matching.map(item => item.trip.price)) : 28999)}</strong></p></Link>;
    })}</div>
    {lastIndex > 0 && <Dots count={lastIndex + 1} current={index} onChange={go} label="Show customized destination"/>}
  </section>;
}

export function SeasonalPage() {
  const { holidayTrips } = usePackages();

  const [category, setCategory] = useState('backpacking');
  const [region, setRegion] = useState('north');
  const [booked, setBooked] = useState('backpacking');
  const [launches, setLaunches] = useState('backpacking');
  const [snow, setSnow] = useState(true);
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setSnow(!query.matches); sync(); query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);
  const tripFilter = (choice: string) => holidayTrips.filter(item => choice === 'international' ? item.group === 'international' : choice === 'treks' ? item.group === 'treks' : choice === 'biking' ? item.biking : choice === 'all-girls' ? item.girls : item.group === region);
  const firstTrips = tripFilter(category);
  const bookedOrder = ['himachal', 'mcleodganj', 'spiti', 'uttarakhand-backpacking', 'rajasthan', 'kashmir', 'himachal-explorer', 'uttarakhand-explorer'];
  const bookedTrips = booked === 'backpacking' ? bookedOrder.flatMap(art => holidayTrips.filter(item => item.artwork.endsWith(`poster-${art}.webp`))) : tripFilter(booked);
  const newTrips = launches === 'treks' ? holidayTrips.filter(item => item.group === 'treks') : holidayTrips.filter(item => ['meghalaya-offbeat', 'kerala', 'andaman'].some(name => item.artwork.endsWith(`poster-${name}.webp`)));
  return <div className="seasonal-page">
    <Snowfall enabled={snow}/>
    <button type="button" className="seasonal-snow-control" aria-label={snow ? 'Pause snowfall' : 'Start snowfall'} aria-pressed={snow} title={snow ? 'Pause snowfall' : 'Start snowfall'} onClick={() => setSnow(!snow)}><Snowflake size={19}/>{snow ? <Pause size={12}/> : <Play size={12}/>}</button>
    <div className="seasonal-shell">
      <HeroBanner/>
      <section className="seasonal-proof" aria-label="TrippyBaba travel community">{[[Luggage, '15,000+', 'TRIPS'], [Users, '80,000+', 'TRAVELLERS'], [MessageSquare, '13,000+', 'REVIEWS'], [MapPin, '28+', 'DESTINATIONS']].map(([Icon, number, label]) => { const StatIcon = Icon as typeof Luggage; return <div key={String(label)}><span className="seasonal-proof-icon"><StatIcon size={25}/></span><span><strong>{String(number)}</strong><small>{String(label)}</small></span></div>; })}</section>
      <section id="festive-trips" className="seasonal-picker" aria-label="Choose your festive adventure">
        <div className="seasonal-categories" role="tablist" aria-label="Festive trip categories">{categories.map(([key, label]) => <button role="tab" aria-selected={category === key} type="button" key={key} className={category === key ? 'active' : ''} onClick={() => { if (key === 'customized') document.getElementById('holiday-custom')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); else setCategory(key); }}><span><Image src={`/images/seasonal/category-${key}.webp`} alt="" fill sizes="80px"/></span><strong>{label}</strong></button>)}</div>
        {category === 'backpacking' && <Tabs label="Festive trip regions" value={region} onChange={setRegion} items={[["north", "North India"], ["northeast", "North East"], ["south", "South India"]]}/>}
      </section>
      <Carousel items={firstTrips} label="festive adventures"/>
      <SeasonalMemories/>
      <SeasonalExplorer trips={{ uttarakhand: holidayTrips.find(item => item.artwork.endsWith('poster-uttarakhand-explorer.webp'))?.trip, himachal: holidayTrips.find(item => item.artwork.endsWith('poster-himachal-explorer.webp'))?.trip }}/>
      <div className="seasonal-feature-section"><Carousel items={bookedTrips} label="most booked trips" heading={{ title: 'Most Booked', tabs: <Tabs label="Most booked categories" value={booked} onChange={setBooked} items={[["backpacking", "Backpacking"], ["biking", "Winter Biking"], ["treks", "Treks"], ["international", "International"]]}/> }}/></div>
      <div id="international-trips"><PromoBanner/></div>
      <div className="seasonal-feature-section"><Carousel items={newTrips} label="new launches" heading={{ title: 'New Launches', tabs: <Tabs label="New launch categories" value={launches} onChange={setLaunches} items={[["backpacking", "Backpacking"], ["treks", "Treks"]]}/> }}/></div>
      <PromoBanner variant="customized"/>
      <CustomizedTours/>
      <PromoBanner variant="andaman"/>
      <SeasonalClosing/>
    </div>
  </div>;
}
