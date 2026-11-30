'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Sparkles, CalendarDays } from 'lucide-react';
import { packages, months } from '@/data/packages';
import { PosterTripCard } from './poster-trip-card';
import { MobileCardDeck, useMobileLayout } from '@/components/ui/mobile-card-deck';
type Mode = 'seasonal' | 'upcoming' | 'bestsellers';
const regions = ['North India', 'International', 'North East', 'South India'];
const styles = ['Backpacking', 'International', 'Road Trips', 'Treks', 'All Girls'];
const departureMonths = ['All Months', 'November', 'December', 'January', 'February', 'March', 'April', 'May', 'June', 'September', 'October'];
export function TripShowcase({ mode }: { mode: Mode }) {
  const mobile = useMobileLayout();
  const [tab, setTab] = useState(mode === 'seasonal' ? 'North India' : mode === 'upcoming' ? 'Domestic' : 'Backpacking');
  const [month, setMonth] = useState('All Months');
  const [page, setPage] = useState(0);
  const [perView, setPerView] = useState(4);
  const carousel = useRef<HTMLDivElement>(null);
  const title = mode === 'seasonal' ? 'Christmas & New Year escapes' : mode === 'upcoming' ? 'Upcoming Trips' : 'Best Sellers';
  const tabs = mode === 'seasonal' ? regions : mode === 'upcoming' ? ['Domestic', 'International'] : styles;
  let trips = packages.filter(p => {
    if (mode === 'seasonal') return p.months.includes('December') && (tab === 'International' ? p.region === 'international' : tab === 'North East' ? ['meghalaya'].includes(p.destinationSlug) : tab === 'South India' ? ['kerala', 'goa', 'andaman'].includes(p.destinationSlug) : p.region === 'domestic' && !['kerala','goa','andaman','meghalaya'].includes(p.destinationSlug));
    if (mode === 'upcoming') return p.region === tab.toLowerCase() && p.departures.some(d => month === 'All Months' || months[Number(d.date.slice(5,7)) - 1] === month);
    return tab === 'International' ? p.region === 'international' : p.category === ({ Backpacking: 'Backpacking Trips', 'Road Trips': 'Road Trips', Treks: 'Himalayan Treks', 'All Girls': 'All Girls Trips' }[tab]);
  });
  if (mode === 'seasonal') trips = trips.filter((trip, i, all) => all.findIndex(t => t.destinationSlug === trip.destinationSlug) === i);
  const count = Math.max(1, Math.ceil(trips.length / (mobile ? 1 : perView)));
  useEffect(() => setPage(previous => Math.min(previous, count - 1)), [count]);
  useEffect(() => {
    const element = carousel.current;
    if (!element) return;
    const resize = () => { const card = element.firstElementChild; if (card) { const gap = parseFloat(getComputedStyle(element).columnGap) || 0; setPerView(Math.max(1, Math.round((element.clientWidth + gap) / (card.clientWidth + gap)))); } };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    return () => observer.disconnect();
  }, [trips.length, mobile]);
  function reset() { setPage(0); carousel.current?.scrollTo({ left: 0, behavior: 'instant' }); }
  function pageWidth(element: HTMLDivElement) { const card = element.firstElementChild; return card ? (card.clientWidth + (parseFloat(getComputedStyle(element).columnGap) || 0)) * perView : element.clientWidth; }
  function go(index: number) { const next = Math.max(0, Math.min(count - 1, index)); setPage(next); if (carousel.current) carousel.current.scrollTo({ left: next * pageWidth(carousel.current), behavior: 'smooth' }); }
  return <section className={`section container showcase showcase-${mode}`} id={mode === 'seasonal' ? 'winter-collection' : mode === 'bestsellers' ? 'trending' : 'upcoming'}>
    <div className="showcase-heading"><div><span className="eyebrow">{mode === 'seasonal' ? <Sparkles size={14}/> : <CalendarDays size={14}/>} {mode === 'seasonal' ? 'MAKE THE HOLIDAYS A LITTLE MORE YOU' : mode === 'upcoming' ? 'PICK A DATE. MAKE A MEMORY.' : 'YOUR NEXT GREAT STORY STARTS HERE'}</span><h2>{title}</h2></div><div className="showcase-controls"><button className="icon-button" aria-label={`Previous ${title}`} onClick={() => go(page - 1)} disabled={page === 0}><ChevronLeft size={19}/></button><button className="icon-button" aria-label={`Next ${title}`} onClick={() => go(page + 1)} disabled={page >= count - 1}><ChevronRight size={19}/></button></div></div>
    <div className="showcase-tabs" role="tablist" aria-label={`${title} categories`}>{tabs.map(t => <button role="tab" aria-selected={tab === t} className={tab === t ? 'active' : ''} key={t} onClick={() => { setTab(t); reset(); }}>{t}</button>)}</div>
    {mode === 'upcoming' && <div className="departure-month-pills" aria-label="Filter departure month">{departureMonths.map(m => <button className={month === m ? 'active' : ''} aria-pressed={month === m} key={m} onClick={() => { setMonth(m); reset(); }}>{m === 'All Months' ? m : m.slice(0,3)}</button>)}</div>}
    {mobile ? <MobileCardDeck key={tab + month} label={title} items={trips.map(trip => ({ id: trip.id, content: <PosterTripCard trip={trip} holiday={mode === 'seasonal'} departure={mode === 'upcoming' ? trip.departures.find(d => month === 'All Months' || months[Number(d.date.slice(5,7)) - 1] === month)?.date : undefined}/> }))} index={page} onIndexChange={setPage}/> : (<div className="poster-carousel" ref={carousel} role="tabpanel" onScroll={() => { if (carousel.current) setPage(Math.min(count - 1, carousel.current.scrollWidth - carousel.current.clientWidth - carousel.current.scrollLeft < 5 ? count - 1 : Math.round(carousel.current.scrollLeft / pageWidth(carousel.current)))); }}>{trips.map(trip => <PosterTripCard key={trip.id} trip={trip} holiday={mode === 'seasonal'} departure={mode === 'upcoming' ? trip.departures.find(d => month === 'All Months' || months[Number(d.date.slice(5,7)) - 1] === month)?.date : undefined}/>)}</div>)}
    {!trips.length && <div className="empty-state"><CalendarDays size={28}/><h3>A new adventure is on its way.</h3><p>Try another month for sample departures.</p><button className="btn btn-primary" onClick={() => setMonth('All Months')}>Show all months</button></div>}
    <div className="showcase-bottom"><p className="demo-caption">Illustrative art & photography · Sample prices and departures</p><div className="showcase-dots">{Array.from({ length: count }, (_, i) => <button key={i} aria-label={`Show ${title} page ${i + 1}`} aria-pressed={page === i} className={page === i ? 'active' : ''} onClick={() => go(i)}/>)}</div><Link href={mode === 'upcoming' ? '/upcoming-trips' : mode === 'seasonal' ? '/packages?month=December' : '/packages'} className="text-link">View all trips</Link></div>
  </section>;
}
