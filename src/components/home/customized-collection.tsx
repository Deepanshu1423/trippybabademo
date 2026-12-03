'use client';
import { usePackages } from '@/features/packages/hooks/use-packages';
import { useDestinations } from '@/features/destinations/hooks/use-destinations';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';


import { currency } from '@/lib/utils';
import { homePhoto } from '@/lib/home-media';
import { MobileCardDeck, useMobileLayout } from '@/components/ui/mobile-card-deck';
import type { Destination, Region } from '@/types';

const featured: Record<Region, string[]> = {
  international: ['thailand', 'singapore', 'bhutan', 'vietnam'],
  domestic: ['himachal', 'ladakh', 'uttarakhand', 'kerala'],
};
const captions: Record<string, string> = {
  thailand: 'The land of smiles and tropical beaches',
  singapore: 'The Lion City, a world of discoveries',
  bhutan: 'The land of the Thunder Dragon',
  vietnam: 'The land of the Ascending Dragon',
  himachal: 'A hill paradise with scenic valleys and adventure',
  ladakh: 'The land of high passes and stunning monasteries',
  uttarakhand: 'The land of gods, trails and peaceful retreats',
  kerala: 'Backwaters, palm-lined shores and lush greenery',
};

export function CustomizedCollection() {
  const { packages } = usePackages();
  const destinations = useDestinations();

  const mobile = useMobileLayout();
  const [region, setRegion] = useState<Region>('international');
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(4);
  const carousel = useRef<HTMLDivElement>(null);
  const order = featured[region];
  const places = destinations.filter(d => d.region === region).sort((a, b) => {
    const position = (slug: string) => order.includes(slug) ? order.indexOf(slug) : order.length;
    return position(a.slug) - position(b.slug);
  });
  const count = mobile ? places.length : Math.max(1, places.length - perView + 1);

  useEffect(() => {
    const element = carousel.current;
    if (!element) return;
    const resize = () => {
      const card = element.firstElementChild;
      if (!card) return;
      const gap = parseFloat(getComputedStyle(element).columnGap) || 0;
      setPerView(Math.max(1, Math.round((element.clientWidth + gap) / (card.clientWidth + gap))));
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    return () => observer.disconnect();
  }, [places.length, mobile]);
  useEffect(() => setIndex(previous => Math.min(previous, count - 1)), [count]);

  function cardWidth() {
    const element = carousel.current;
    return element?.firstElementChild ? element.firstElementChild.clientWidth + (parseFloat(getComputedStyle(element).columnGap) || 0) : 0;
  }
  function go(next: number) {
    const position = Math.max(0, Math.min(count - 1, next));
    setIndex(position);
    carousel.current?.scrollTo({ left: position * cardWidth(), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }
  function destinationCard(d: Destination) {
    const trips = packages.filter(p => p.destinationSlug === d.slug);
    const originalArtwork = featured[d.region].includes(d.slug);
    return <div className={`home-destination-card destination-${d.slug}`}>
      <Link className="custom-destination" href={`/destinations/${d.slug}`} aria-label={`Explore ${d.name}`}>
        <Image src={originalArtwork ? `/images/home/customized/${d.slug}.webp` : homePhoto(`custom:${d.slug}`, d.image)} alt={`${d.name} destination scenery`} fill quality={95} sizes="(max-width: 700px) 85vw, (max-width: 900px) 50vw, (max-width: 1200px) 33vw, 25vw"/>
        <span className="custom-destination-count">{trips.length} {trips.length === 1 ? 'Package' : 'Packages'}</span>
        <div className="custom-destination-title">
          <h3>{d.slug === 'himachal' ? <>Himachal<br/>Pradesh</> : d.name}</h3>
          <p>{captions[d.slug] || d.mood}</p>
        </div>
      </Link>
      <div className="home-destination-price"><span>Starting Price</span><strong>{trips.length ? currency(Math.min(...trips.map(p => p.price))) : 'Plan your trip'}</strong></div>
    </div>;
  }

  return <section className="section container custom-collection" aria-label="Customized Tours">
    <div className="showcase-top">
      <div className="showcase-heading">
        <div><h2>Customized Tours</h2></div>
        <div className="showcase-controls">
          <button className="icon-button" aria-label="Previous customized destinations" disabled={index === 0} onClick={() => go(index - 1)}><ChevronLeft size={19}/></button>
          <button className="icon-button" aria-label="Next customized destinations" disabled={index === count - 1} onClick={() => go(index + 1)}><ChevronRight size={19}/></button>
        </div>
      </div>
      <div className="showcase-tabs" role="tablist" aria-label="Customized tour destinations">
        {(['international', 'domestic'] as const).map(r => <button role="tab" aria-selected={r === region} aria-controls="customized-destination-cards" className={r === region ? 'active' : ''} key={r} onClick={() => { setRegion(r); setIndex(0); carousel.current?.scrollTo({ left: 0, behavior: 'instant' }); }}>{r === 'international' ? 'International' : 'Within India'}</button>)}
      </div>
    </div>
    <div id="customized-destination-cards">
      {mobile ? <MobileCardDeck key={region} label="customized destinations" variant="destination" items={places.map(d => ({ id: d.slug, content: destinationCard(d) }))} index={index} onIndexChange={setIndex}/> : <div className="custom-destination-carousel" ref={carousel} role="tabpanel" aria-label={`${region} customized destinations`} onScroll={() => { if (cardWidth()) setIndex(Math.max(0, Math.min(count - 1, Math.round((carousel.current?.scrollLeft || 0) / cardWidth())))); }}>{places.map(d => <div key={d.slug}>{destinationCard(d)}</div>)}</div>}
    </div>
    <div className="custom-collection-pagination showcase-dots">{Array.from({ length: count }, (_, i) => <button key={i} aria-label={`Show customized destinations page ${i + 1}`} aria-pressed={index === i} className={index === i ? 'active' : ''} onClick={() => go(i)}/>)}</div>
    <div className="custom-collection-footer"><Link href="/customized-trips" className="btn btn-primary" aria-label="View all customized destinations">View All <ArrowRight size={18}/></Link></div>
  </section>;
}
