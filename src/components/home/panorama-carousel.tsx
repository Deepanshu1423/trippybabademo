'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useRef, useState } from 'react';
import { CalendarDays, Compass, MapPin, Pause, Play, Wallet } from 'lucide-react';
import { useAutoSlide } from './use-auto-slide';
import { useApp } from '@/components/layout/providers';
import { createPanoramaCollections, type PanoramaCollection, type PanoramaSlide } from '@/components/home/data/panoramic-campaigns';
import { usePackages } from '@/features/packages/hooks/use-packages';
import { currency } from '@/lib/utils';

const planningSteps = [
  { icon: MapPin, title: 'Your destination' },
  { icon: CalendarDays, title: 'Your dates' },
  { icon: Wallet, title: 'Your budget' },
  { icon: Compass, title: 'Your adventure' },
];

export function PanoramaCarousel({ collection }: { collection: PanoramaCollection }) {
  const [index, setIndex] = useState(0);
  const { openEnquiry } = useApp();
  const { holidayTrips } = usePackages();
  const panoramaCollections = useMemo(() => createPanoramaCollections(holidayTrips), [holidayTrips]);
  const group = panoramaCollections[collection];
  const element = useRef<HTMLElement>(null);
  const autoplay = useAutoSlide({ count: group.slides.length, index, onChange: setIndex, element });
  const slide: PanoramaSlide = group.slides[index];
  const action = <><span className="sr-only">{slide.cta}</span><span className="panorama-cta" aria-hidden="true">{slide.cta} <span>»</span></span></>;

  return <section ref={element} {...autoplay.interactionProps} className={`container panorama-carousel ${group.className}`} aria-label={group.label} aria-roledescription="carousel" data-panorama-collection={collection}>
    <div className={`panorama-frame panorama-${slide.id}`} data-wide-poster data-poster-id={slide.id}>
      <Image className="panorama-art" src={`/images/home/panoramas-full-width/${slide.id}.webp`} alt={slide.alt} fill quality={95} sizes="100vw"/>
      <div className="panorama-copy">
        {slide.eyebrow && <span className="panorama-eyebrow">{slide.eyebrow}</span>}
        <h2>{slide.title}{collection === 'seasonal' && <><span className="sr-only"> </span><span className="panorama-title-line">{slide.subtitle}</span></>}</h2>
        {slide.subtitle && collection !== 'seasonal' && <p className="panorama-subtitle">{slide.subtitle}</p>}
        {slide.accent && slide.id !== 'international-panorama' && <p className="panorama-accent">{slide.accent}</p>}
        {slide.id === 'planning-panorama' && <div className="panorama-planning-steps">{planningSteps.map(({ icon: Icon, title }) => <div key={title}><Icon/><span>{title}</span></div>)}</div>}
      </div>
      {slide.id === 'international-panorama' && <p className="panorama-footer">{slide.accent}</p>}
      {slide.price && <div className="panorama-price"><span>Starting from</span><strong>{currency(slide.price)}<small>*</small></strong></div>}
      {slide.href ? <Link href={slide.href} className="panorama-action" aria-label={slide.cta}>{action}</Link> : <button type="button" className="panorama-action" aria-label={`Enquire about ${slide.enquiry}`} onClick={() => openEnquiry(slide.enquiry)}>{action}</button>}
    </div>
    <div className="panorama-pagination">{group.slides.map((item, i) => <button type="button" key={item.id} aria-label={`Show ${item.label}`} aria-pressed={index === i} className={index === i ? 'active' : ''} onClick={() => setIndex(i)}/>)}{!autoplay.reduced && <button type="button" className="panorama-playback" aria-label={`${autoplay.paused ? 'Play' : 'Pause'} ${group.label} slideshow`} onClick={autoplay.toggle}>{autoplay.paused ? <Play size={14}/> : <Pause size={14}/>}</button>}</div>
  </section>;
}
