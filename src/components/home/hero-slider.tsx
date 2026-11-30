'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { MapPin, Compass, Mountain, Users, CalendarDays, ChevronLeft, ChevronRight, Pause, Play, Search, Star, SlidersHorizontal } from 'lucide-react';
import { destinations } from '@/data/destinations';
import { packages, months, categories } from '@/data/packages';
const slides = [
  { place: 'Kashmir', image: '/images/creative/adventure-hero.webp', preview: '/images/hero/kashmir.jpg', slug: 'kashmir' },
  { place: 'Himachal', image: '/images/hero/himachal.jpg', preview: '/images/hero/himachal.jpg', slug: 'himachal' },
  { place: 'Bali', image: '/images/hero/bali.jpg', preview: '/images/hero/bali.jpg', slug: 'bali' },
  { place: 'Thailand', image: '/images/hero/thailand.jpg', preview: '/images/hero/thailand.jpg', slug: 'thailand' },
];
const stories = [
  { name: 'Aarav M.', initials: 'AM', place: 'Mountain escape', text: 'Mountain mornings, unexpected friendships and a thousand reasons to take the scenic route. My kind of adventure.' },
  { name: 'Riya S.', initials: 'RS', place: 'Island adventure', text: 'A little adventure, a little downtime and a lot of beautiful views. Exactly how I imagine my next island escape.' },
  { name: 'Kabir P.', initials: 'KP', place: 'A journey together', text: 'Came for the landscapes. Stayed for the conversations. Every stop feels different with your kind of people.' },
];
export function HeroSlider() {
  const [current, setCurrent] = useState(0), [paused, setPaused] = useState(false);
  const [destination, setDestination] = useState(''), [month, setMonth] = useState(''), [category, setCategory] = useState('');
  const reduced = useReducedMotion();
  const router = useRouter();
  useEffect(() => { if (paused || reduced) return; const timer = setInterval(() => setCurrent(s => (s + 1) % slides.length), 9000); return () => clearInterval(timer); }, [paused, reduced]);
  const slide = slides[current];
  return <section className="adventure-hero" aria-label="Featured travel destinations" aria-roledescription="carousel">
    <AnimatePresence initial={false}><motion.div className="hero-scene" key={slide.image} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .7 }}><Image src={slide.image} alt={current === 0 ? 'Illustrative artwork of a backpacker overlooking Himalayan peaks at sunrise' : `${slide.place} travel scenery`} fill priority={current === 0} quality={85} sizes="100vw"/></motion.div></AnimatePresence>
    <div className="adventure-shade"/>
    <div className="container adventure-hero-grid">
      <div className="adventure-copy">
        <span className="adventure-eyebrow"><span/> EXPLORE MORE. SPEND LESS.</span>
        <h1>Book your <span className="headline-photo"><Image src={slide.preview} alt="" fill sizes="150px"/></span><br/>trip to <Link className="hero-destination-name" href={`/destinations/${slide.slug}`}>{slide.place}</Link></h1>
        <p className="hero-mantra">Wander. <span>Connect.</span> Come alive.</p>
        <p className="adventure-intro">Big adventures. Good company. Prices that feel right.<br/>Find your next story with TrippyBaba.</p>
        <form className="hero-trip-finder" onSubmit={e => { e.preventDefault(); const params = new URLSearchParams(); if (destination) params.set('destination', destination); if (month) params.set('month', month); if (category) params.set('category', category); router.push(`/packages?${params}`); }}>
          <div className="hero-location-search"><MapPin size={21}/><label className="sr-only" htmlFor="hero-destination">Destination</label><input id="hero-destination" list="hero-places" autoComplete="off" placeholder="Where do you want to go?" value={destination} onChange={e => setDestination(e.target.value)}/><datalist id="hero-places">{destinations.map(d => <option key={d.slug} value={d.name}/>)}</datalist><button className="btn btn-saffron" type="submit" aria-label="Find My Trip"><Search size={18}/><span>Find My Trip</span></button></div>
          <div className="hero-search-options"><label><CalendarDays size={15}/><span className="sr-only">Travel month</span><select aria-label="Travel month" value={month} onChange={e => setMonth(e.target.value)}><option value="">Any month</option>{months.map(m => <option key={m}>{m}</option>)}</select></label><label><SlidersHorizontal size={15}/><span className="sr-only">Trip category</span><select aria-label="Trip category" value={category} onChange={e => setCategory(e.target.value)}><option value="">Every travel style</option>{categories.map(c => <option key={c.name}>{c.name}</option>)}</select></label></div>
        </form>
        <div className="adventure-slider-tools"><div className="hero-dots">{slides.map((s, i) => <button key={s.place} aria-label={`Show ${s.place}`} aria-pressed={i === current} onClick={() => setCurrent(i)} className={i === current ? 'active' : ''}/>)}</div><button aria-label="Previous destination" onClick={() => setCurrent((current + slides.length - 1) % slides.length)}><ChevronLeft size={17}/></button><button aria-label="Next destination" onClick={() => setCurrent((current + 1) % slides.length)}><ChevronRight size={17}/></button><button aria-label={paused ? 'Play destination slideshow' : 'Pause destination slideshow'} onClick={() => setPaused(!paused)}>{paused ? <Play size={14}/> : <Pause size={14}/>}</button><small>Illustrative travel imagery</small></div>
      </div>
      <aside className="hero-travel-stories" aria-label="Sample traveller stories"><div className="stories-label"><Users size={15}/><span>TRAVEL FEELS BETTER TOGETHER</span></div>{stories.map((story, i) => <article className="hero-story" key={story.name}><span className={`story-avatar story-avatar-${i}`}>{story.initials}</span><div><div className="story-stars" aria-label="Illustrative five star review">{[1,2,3,4,5].map(s => <Star key={s} size={13} fill="currentColor"/>)}</div><p>{story.text}</p><div className="story-person"><strong>{story.name}</strong><span>{story.place}</span></div></div></article>)}<p className="stories-demo">Fictional traveller stories · Layout demonstration</p></aside>
      <div className="adventure-stats"><div><Compass/><span><strong>{packages.length}</strong><small>Sample adventures</small></span></div><div><MapPin/><span><strong>{destinations.length}</strong><small>Destinations to discover</small></span></div><div><Mountain/><span><strong>{categories.length}</strong><small>Ways to get away</small></span></div><div><CalendarDays/><span><strong>Your pace</strong><small>Trips made around you</small></span></div></div>
    </div>
  </section>;
}
