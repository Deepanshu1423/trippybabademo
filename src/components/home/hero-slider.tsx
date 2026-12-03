'use client';
import { months, categories } from '@/config/travel';
import { useDestinations } from '@/features/destinations/hooks/use-destinations';
import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { MapPin, Users, CalendarDays, Search, Star, SlidersHorizontal } from 'lucide-react';


const slides = [
  { place: 'Kashmir', image: '/images/hero/kashmir.jpg', preview: '/images/hero/kashmir.jpg', slug: 'kashmir' },
  { place: 'Himachal', image: '/images/hero/himachal.jpg', preview: '/images/hero/himachal.jpg', slug: 'himachal' },
  { place: 'Bali', image: '/images/hero/bali.jpg', preview: '/images/hero/bali.jpg', slug: 'bali' },
  { place: 'Thailand', image: '/images/hero/thailand.jpg', preview: '/images/hero/thailand.jpg', slug: 'thailand' },
];
const stories = [
  { name: 'Aarav M.', initials: 'AM', place: 'Mountain escape', text: 'Mountain mornings, unexpected friendships and a thousand reasons to take the scenic route. My kind of adventure.' },
  { name: 'Riya S.', initials: 'RS', place: 'Island adventure', text: 'A little adventure, a little downtime and a lot of beautiful views. Exactly how I imagine my next island escape.' },
  { name: 'Kabir P.', initials: 'KP', place: 'A journey together', text: 'Came for the landscapes. Stayed for the conversations. Every stop feels different with your kind of people.' },
];
const highlights = [
  { value: '13597+', label: 'Reviews', icon: 'reviews' },
  { value: '80000+', label: 'Satisfied Travelers', icon: 'travelers' },
  { value: '50+', label: 'Destinations', icon: 'destinations' },
  { value: '10 Years+', label: 'Experience', icon: 'experience' },
] as const;

function HighlightIcon({ kind }: { kind: typeof highlights[number]['icon'] }) {
  const destinations = useDestinations();

  return <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false" fill="currentColor">
    {kind === 'reviews' && <><path d="M7 7h34v29H16L4 44V10a3 3 0 0 1 3-3Z"/><path d="m25 12 4 8 8 4-8 4-4 8-4-8-8-4 8-4Z" fill="var(--brand-navy)"/></>}
    {kind === 'travelers' && <><circle cx="25" cy="7" r="5"/><path d="M20 17c-5 3-8 8-8 15h6c0-5 1-8 5-10v21h6V18c9-2 14-8 15-16h-6c-1 6-5 10-12 11Z"/><path d="M4 31h9v14H4zM20 27h7v18h-7z"/></>}
    {kind === 'destinations' && <><circle cx="27" cy="7" r="5"/><path d="m21 16 7-2 6 11 6 3-3 5-8-5-4-6-2 10 8 10-5 4-10-13 3-12-3 10-6-1 5-14Z"/><path d="m17 31 6 3-8 12-5-3Zm22-4h3v19h-3ZM7 15l6 1-3 15-6-1Z"/></>}
    {kind === 'experience' && <><path d="M17 7h14l5 6h6a4 4 0 0 1 4 4v9H28v-4h-8v4H2v-9a4 4 0 0 1 4-4h6Zm3 4-2 2h12l-2-2Z"/><path d="M2 29h18v4h8v-4h18v10a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4Z"/></>}
  </svg>;
}
export function HeroSlider() {
  const destinations = useDestinations();

  const [current, setCurrent] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const background = useRef<HTMLImageElement | null>(null);
  const [contrast, setContrast] = useState({ image: '', tone: 'light' });
  const updateContrast = useCallback(() => {
    const image = background.current;
    const title = heading.current;
    if (!image?.isConnected || !image.naturalWidth || !title) return;
    const bounds = image.getBoundingClientRect();
    const text = title.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    // Sample the actual cover crop behind the heading, including mobile crops.
    const scale = Math.max(bounds.width / image.naturalWidth, bounds.height / image.naturalHeight);
    const offsetX = (bounds.width - image.naturalWidth * scale) / 2;
    const offsetY = (bounds.height - image.naturalHeight * scale) * .48;
    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 16;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) return;
    try {
      context.drawImage(image, (text.left - bounds.left - offsetX) / scale, (text.top - bounds.top - offsetY) / scale, text.width / scale, text.height / scale, 0, 0, 32, 16);
      const { data } = context.getImageData(0, 0, 32, 16);
      let luminance = 0;
      for (let i = 0; i < data.length; i += 4) {
        const linear = [data[i], data[i + 1], data[i + 2]].map(value => {
          const channel = value / 255;
          return channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4;
        });
        luminance += .2126 * linear[0] + .7152 * linear[1] + .0722 * linear[2];
      }
      setContrast({ image: image.getAttribute('data-slide-image') || '', tone: luminance / (data.length / 4) > .3 ? 'dark' : 'light' });
    } catch {
      // Keep the readable light palette if a future remote image disallows sampling.
    }
  }, []);
  useEffect(() => {
    const title = heading.current;
    if (!title) return;
    const observer = new ResizeObserver(updateContrast);
    observer.observe(title);
    if (title.closest('section')) observer.observe(title.closest('section')!);
    return () => observer.disconnect();
  }, [updateContrast]);
  const [destination, setDestination] = useState(''), [month, setMonth] = useState(''), [category, setCategory] = useState('');
  const reduced = useReducedMotion();
  const router = useRouter();
  useEffect(() => { if (reduced) return; const timer = setInterval(() => setCurrent(s => (s + 1) % slides.length), 9000); return () => clearInterval(timer); }, [reduced]);
  const slide = slides[current];
  return <><section className="adventure-hero" aria-label="Featured travel destinations" aria-roledescription="carousel">
    <AnimatePresence initial={false}><motion.div className="hero-scene" key={slide.image} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .5 }}><Image src={slide.image} data-slide-image={slide.image} onLoad={event => { background.current = event.currentTarget; updateContrast(); }} alt={current === 0 ? 'Houseboats on Dal Lake beneath the snow-covered mountains of Kashmir' : `${slide.place} travel scenery`} fill preload={current === 0} quality={85} sizes="100vw"/></motion.div></AnimatePresence>
    <div className="container adventure-hero-grid">
      <div className="adventure-copy">
        <span className="adventure-eyebrow"><span/> EXPLORE MORE. SPEND LESS.</span>
        <h1 ref={heading} data-image-tone={contrast.image === slide.image ? contrast.tone : 'light'}>Book your <span className="headline-photo"><AnimatePresence initial={false}><motion.span className="headline-photo-scene" key={slide.preview} initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .65, ease: [.22, 1, .36, 1] }}><Image src={slide.preview} alt={`${slide.place} preview`} fill sizes="(max-width: 700px) 90px, 150px" quality={85}/></motion.span></AnimatePresence></span><br/>trip to <Link className="hero-destination-name" href={`/destinations/${slide.slug}`}>{slide.place}</Link></h1>
        <p className="hero-mantra">Wander. <span>Connect.</span> Come alive.</p>
        <p className="adventure-intro">Big adventures. Good company. Prices that feel right.<br/>Find your next story with TrippyBaba.</p>
        <form className="hero-trip-finder" onSubmit={e => { e.preventDefault(); const params = new URLSearchParams(); if (destination) params.set('destination', destination); if (month) params.set('month', month); if (category) params.set('category', category); router.push(`/packages?${params}`); }}>
          <div className="hero-location-search"><MapPin size={21}/><label className="sr-only" htmlFor="hero-destination">Destination</label><input id="hero-destination" list="hero-places" autoComplete="off" placeholder="Where do you want to go?" value={destination} onChange={e => setDestination(e.target.value)}/><datalist id="hero-places">{destinations.map(d => <option key={d.slug} value={d.name}/>)}</datalist><button className="btn btn-saffron" type="submit" aria-label="Find My Trip"><Search size={18}/><span>Find My Trip</span></button></div>
          <div className="hero-search-options"><label><CalendarDays size={15}/><span className="sr-only">Travel month</span><select aria-label="Travel month" value={month} onChange={e => setMonth(e.target.value)}><option value="">Any month</option>{months.map(m => <option key={m}>{m}</option>)}</select></label><label><SlidersHorizontal size={15}/><span className="sr-only">Trip category</span><select aria-label="Trip category" value={category} onChange={e => setCategory(e.target.value)}><option value="">Every travel style</option>{categories.map(c => <option key={c.name}>{c.name}</option>)}</select></label></div>
        </form>
        <div className="adventure-slider-tools"><div className="hero-dots">{slides.map((s, i) => <button key={s.place} aria-label={`Show ${s.place}`} aria-pressed={i === current} onClick={() => setCurrent(i)} className={i === current ? 'active' : ''}/>)}</div><small>Illustrative travel imagery</small></div>
      </div>
      <aside className="hero-travel-stories" aria-label="Sample traveller stories"><div className="stories-label"><Users size={15}/><span>TRAVEL FEELS BETTER TOGETHER</span></div>{stories.map((story, i) => <article className="hero-story" key={story.name}><span className={`story-avatar story-avatar-${i}`}>{story.initials}</span><div><div className="story-stars" aria-label="Illustrative five star review">{[1,2,3,4,5].map(s => <Star key={s} size={13} fill="currentColor"/>)}</div><p>{story.text}</p><div className="story-person"><strong>{story.name}</strong><span>{story.place}</span></div></div></article>)}<p className="stories-demo">Fictional traveller stories · Layout demonstration</p></aside>
    </div>
  <section className="travel-stats-banner" aria-label="Discover TrippyBaba">
    <div className="container adventure-stats">{highlights.map(item => <div key={item.label}><HighlightIcon kind={item.icon}/><span><strong>{item.value}</strong><small>{item.label}</small></span></div>)}</div>
  </section></section></>;
}
