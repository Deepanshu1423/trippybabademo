'use client';
import { months } from '@/config/travel';
import { usePackages } from '@/features/packages/hooks/use-packages';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react';


import { PosterTripCard } from './poster-trip-card';
import { MobileCardDeck, useMobileLayout } from '@/components/ui/mobile-card-deck';
import { homePhoto } from '@/lib/home-media';
import { bestsellerFeaturedIds, designedPoster, upcomingFeaturedIds } from '@/components/home/data/designed-posters';
import type { TravelPackage } from '@/types';
import { useAutoSlide } from './use-auto-slide';

type Mode = 'seasonal' | 'upcoming' | 'bestsellers' | 'backpacking' | 'treks';
const regions = ['North India', 'International', 'North East', 'South India'];
const styles = ['Backpacking', 'International', 'Road Trips', 'Treks', 'All Girls'];
const departureMonths = ['All Months', 'December', 'January', 'February', 'March', 'April', 'May'];
const titles: Record<Mode, string> = { seasonal: 'Christmas & New Year', upcoming: 'Upcoming Trips', bestsellers: 'Best Sellers', backpacking: 'Backpacking', treks: 'Himalayan Treks' };

export function TripShowcase({ mode }: { mode: Mode }) {
  const { packages, holidayTrips } = usePackages();

  const mobile = useMobileLayout();
  const [tab, setTab] = useState(mode === 'seasonal' ? 'North India' : mode === 'upcoming' ? 'Domestic' : mode === 'treks' ? 'Winter Treks' : mode === 'backpacking' ? 'New Launches' : 'Backpacking');
  const [month, setMonth] = useState('All Months');
  const [page, setPage] = useState(0);
  const [perView, setPerView] = useState(4);
  const [today, setToday] = useState('');
  const carousel = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  useEffect(() => { setToday(new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date())); }, []);
  const title = titles[mode];
  const tabs = mode === 'seasonal' ? regions : mode === 'upcoming' ? ['Domestic', 'International'] : mode === 'treks' ? ['Winter Treks', 'Himalayan Classics'] : mode === 'backpacking' ? ['New Launches', 'International', 'North East', 'South India'] : styles;
  let trips: TravelPackage[];
  if (mode === 'backpacking') {
    trips = holidayTrips.filter(item => !item.girls && (tab === 'New Launches' ? ['kerala', 'andaman', 'meghalaya-offbeat', 'kashmir'].some(name => item.artwork.endsWith(`poster-${name}.webp`)) : item.group === ({ International: 'international', 'North East': 'northeast', 'South India': 'south' }[tab]))).map(item => item.trip);
  } else if (mode === 'treks' && tab === 'Winter Treks') {
    trips = holidayTrips.filter(item => item.group === 'treks').map(item => item.trip);
  } else if (mode === 'bestsellers' && tab === 'Backpacking') {
    trips = bestsellerFeaturedIds.flatMap(id => holidayTrips.filter(item => item.trip.id === id).map(item => item.trip));
  } else if (mode === 'upcoming') {
    const featured = upcomingFeaturedIds.flatMap(id => holidayTrips.filter(item => item.trip.id === id).map(item => item.trip));
    trips = [...featured, ...packages].filter(p => p.region === tab.toLowerCase() && p.departures.some(d => d.date >= today && (month === 'All Months' || months[Number(d.date.slice(5, 7)) - 1] === month)));
  } else {
    trips = packages.filter(p => {
      if (mode === 'treks') return p.category === 'Himalayan Treks';
      if (mode === 'seasonal') return p.months.includes('December') && (tab === 'International' ? p.region === 'international' : tab === 'North East' ? p.destinationSlug === 'meghalaya' : tab === 'South India' ? ['kerala', 'goa', 'andaman'].includes(p.destinationSlug) : p.region === 'domestic' && !['kerala', 'goa', 'andaman', 'meghalaya'].includes(p.destinationSlug));
      return tab === 'International' ? p.region === 'international' : p.category === ({ Backpacking: 'Backpacking Trips', 'Road Trips': 'Road Trips', Treks: 'Himalayan Treks', 'All Girls': 'All Girls Trips' }[tab]);
    });
  }
  if (mode === 'seasonal') trips = trips.filter((trip, i, all) => all.findIndex(t => t.destinationSlug === trip.destinationSlug) === i);
  const count = Math.max(1, Math.ceil(trips.length / (mobile ? 1 : perView)));
  useEffect(() => setPage(previous => Math.min(previous, count - 1)), [count]);
  useEffect(() => {
    const element = carousel.current;
    if (!element) return;
    const resize = () => {
      const card = element.firstElementChild;
      if (card) { const gap = parseFloat(getComputedStyle(element).columnGap) || 0; setPerView(Math.max(1, Math.round((element.clientWidth + gap) / (card.clientWidth + gap)))); }
    };
    resize();
    const observer = new ResizeObserver(resize); observer.observe(element);
    return () => observer.disconnect();
  }, [trips.length, mobile]);
  function reset() { setPage(0); carousel.current?.scrollTo({ left: 0, behavior: 'instant' }); }
  function pageWidth(element: HTMLDivElement) { const card = element.firstElementChild; return card ? (card.clientWidth + (parseFloat(getComputedStyle(element).columnGap) || 0)) * perView : element.clientWidth; }
  function go(index: number) { const next = Math.max(0, Math.min(count - 1, index)); setPage(next); carousel.current?.scrollTo({ left: next * pageWidth(carousel.current), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); }
  const autoplay = useAutoSlide({ count, index: page, onChange: go, element: section, delay: 6000 });
  function card(trip: TravelPackage) {
    const winterTrek = mode === 'treks' && tab === 'Winter Treks';
    const artwork = designedPoster(mode, trip.id);
    return <PosterTripCard trip={trip} holiday={mode === 'seasonal'} designedArtwork={!!artwork} editorial={mode === 'upcoming' || mode === 'bestsellers'} imageSrc={artwork || homePhoto(`${mode}:${trip.id}`, trip.images[0])} destinationLabel={winterTrek ? trip.title.replace(/ (Winter Trek|Snow Trek)$/, '') : undefined} href={trip.id.startsWith('holiday-') ? `/christmas-new-year/${trip.slug}` : undefined} departure={mode === 'upcoming' ? trip.departures.find(d => d.date >= today && (month === 'All Months' || months[Number(d.date.slice(5, 7)) - 1] === month))?.date : undefined}/>;
  }
  const href = mode === 'upcoming' ? '/upcoming-trips' : mode === 'seasonal' ? '/christmas-new-year' : mode === 'treks' ? '/packages?category=Himalayan%20Treks' : mode === 'backpacking' ? '/packages?category=Backpacking%20Trips' : '/packages';
  return <section ref={section} {...autoplay.interactionProps} className={`section container showcase showcase-${mode}`} id={mode === 'seasonal' ? 'winter-collection' : mode === 'bestsellers' ? 'trending' : mode === 'treks' ? 'himalayan-treks' : mode} aria-label={title}>
    <div className="showcase-top"><div className="showcase-heading"><div><h2>{title}</h2></div><div className="showcase-controls"><button className="icon-button" aria-label={`Previous ${title}`} onClick={() => go(page - 1)} disabled={page === 0}><ChevronLeft size={19}/></button><button className="icon-button" aria-label={`Next ${title}`} onClick={() => go(page + 1)} disabled={page >= count - 1}><ChevronRight size={19}/></button></div></div><div className="showcase-tabs" role="tablist" aria-label={`${title} categories`}>{tabs.map(t => <button role="tab" aria-selected={tab === t} className={tab === t ? 'active' : ''} key={t} onClick={() => { setTab(t); reset(); }}>{t}</button>)}</div></div>
    {mode === 'upcoming' && <div className="departure-month-pills" aria-label="Filter departure month">{departureMonths.map(m => <button className={month === m ? 'active' : ''} aria-pressed={month === m} key={m} onClick={() => { setMonth(m); reset(); }}>{m === 'All Months' ? m : m.slice(0, 3)}</button>)}</div>}
    {mobile ? <MobileCardDeck key={tab + month} label={title} items={trips.map(trip => ({ id: trip.id, content: card(trip) }))} index={page} onIndexChange={setPage}/> : <div className="poster-carousel" ref={carousel} role="tabpanel" aria-label={`${title}: ${tab}`} onScroll={() => { if (carousel.current) setPage(Math.min(count - 1, carousel.current.scrollWidth - carousel.current.clientWidth - carousel.current.scrollLeft < 5 ? count - 1 : Math.round(carousel.current.scrollLeft / pageWidth(carousel.current)))); }}>{trips.map(trip => <div className="home-poster-slot" key={trip.id}>{card(trip)}</div>)}</div>}
    {!trips.length && <div className="empty-state"><CalendarDays size={28}/><h3>A new adventure is on its way.</h3><p>Try another month for sample departures.</p><button className="btn btn-primary" onClick={() => setMonth('All Months')}>Show all months</button></div>}
    <div className="showcase-bottom"><div className="showcase-dots">{Array.from({ length: count }, (_, i) => <button key={i} aria-label={`Show ${title} page ${i + 1}`} aria-pressed={page === i} className={page === i ? 'active' : ''} onClick={() => go(i)}/>)}</div><Link href={href} className="btn btn-primary">View all {mode === 'treks' ? 'treks' : 'trips'}</Link></div>
  </section>;
}
