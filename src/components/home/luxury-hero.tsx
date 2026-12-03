'use client';
import { categories, months } from '@/config/travel';
import { usePackages } from '@/features/packages/hooks/use-packages';
import { useDestinations } from '@/features/destinations/hooks/use-destinations';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { CalendarDays, ChevronDown, Compass, Globe2, MapPin, Pause, Play, Search, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { useRouter } from 'next/navigation';


import { useApp } from '@/components/layout/providers';

const Globe = dynamic(() => import('./travel-globe'), { ssr: false });

function StaticGlobe() { return <div className="static-globe" role="img" aria-label="Emerald world globe with golden travel routes"><div className="static-globe-map"/><svg viewBox="0 0 400 400" aria-hidden="true"><ellipse cx="200" cy="200" rx="192" ry="68" transform="rotate(-32 200 200)"/><ellipse cx="200" cy="200" rx="175" ry="102" transform="rotate(40 200 200)"/><circle cx="106" cy="116" r="5"/><circle cx="311" cy="201" r="5"/><circle cx="211" cy="296" r="5"/></svg></div>; }

class GlobeBoundary extends Component<{children: ReactNode}, {failed: boolean}> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <StaticGlobe/> : this.props.children; }
}

export function LuxuryHero() {
  const { packages } = usePackages();
  const destinations = useDestinations();

  const reduced = useReducedMotion();
  const [interactive, setInteractive] = useState(false);
  const [globeReady, setGlobeReady] = useState(false);
  const handleReady = useCallback(() => setGlobeReady(true), []);
  const handleUnavailable = useCallback(() => { setInteractive(false); setGlobeReady(false); }, []);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const [destination, setDestination] = useState('');
  const [month, setMonth] = useState('');
  const [style, setStyle] = useState('');
  const router = useRouter();
  const { openEnquiry } = useApp();
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end start'] });
  const parallax = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 65]);
  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const lowPower = connection?.saveData || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
    setInteractive(!reduced && !lowPower);
  }, [reduced]);
  useEffect(() => {
    const target = section.current;
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(target);
    const visibility = () => setVisible(document.visibilityState === 'visible' && target.getBoundingClientRect().bottom > 0);
    document.addEventListener('visibilitychange', visibility);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', visibility); };
  }, []);
  return <>
    <section ref={section} className="luxury-hero" aria-label="Discover extraordinary journeys">
      <div className="container luxury-hero-grid">
        <motion.div className="luxury-hero-copy" initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }}>
          <span className="luxury-eyebrow"><span/> THE ART OF GOING SOMEWHERE</span>
          <h1>Discover Places.<br/><em>Collect Memories.</em></h1>
          <p>Extraordinary journeys, thoughtfully designed<br className="desktop-break"/> for unforgettable experiences.</p>
          <div className="luxury-ctas"><Link href="/destinations" className="btn btn-primary"><Compass size={18}/>Explore Destinations</Link><button className="btn btn-outline" onClick={() => openEnquiry()}>Plan Your Trip</button></div>
          <div className="hero-reassurance"><span><ShieldCheck size={17}/>Thoughtfully curated</span><i/><span><Users size={17}/>Made for your kind of travel</span></div>
          <div className="hero-editorial-note"><span className="note-line"/><p>For the places that move you.<br/><strong>And the moments that stay.</strong></p></div>
        </motion.div>
        <motion.div className={`globe-stage ${paused || reduced ? 'motion-paused' : ''}`} style={{ y: parallax }}>
          <div className="globe-orbit orbit-one"/><div className="globe-orbit orbit-two"/>
          <span className="globe-coordinate coordinate-top">28°36′ N · 77°12′ E</span>
          <div className="globe-canvas"><div className={`globe-static-layer ${globeReady && interactive ? 'globe-is-ready' : ''}`}><StaticGlobe/></div><GlobeBoundary>{interactive && <Globe paused={paused || !visible} onReady={handleReady} onUnavailable={handleUnavailable}/>}</GlobeBoundary></div>
          <Link href="/destinations/bali" className="floating-destination floating-bali"><div className="floating-photo"><Image src="/images/destinations/bali.jpg" alt="Dramatic coastal cliffs in Bali" fill sizes="210px" priority/></div><div><span><MapPin size={12}/>INDONESIA</span><strong>A little Bali magic.</strong><small>Find your island state of mind</small></div><span className="floating-card-star"><Sparkles size={15}/></span></Link>
          <Link href="/destinations/kashmir" className="floating-destination floating-kashmir"><div className="floating-photo"><Image src="/images/destinations/kashmir.jpg" alt="Peaceful mountain scenery in Kashmir" fill sizes="180px" priority/></div><div><span><MapPin size={12}/>KASHMIR, INDIA</span><strong>Closer to paradise.</strong><small>Where the world slows down</small></div></Link>
          <div className="floating-travel-tag"><Globe2 size={18}/><span>One world.<strong>Endless possibilities.</strong></span></div>
          <div className="globe-caption"><span className="gold-dot"/>{interactive ? 'DRAG TO DISCOVER YOUR WORLD' : 'YOUR WORLD OF POSSIBILITIES'}{interactive && <button className="globe-pause" onClick={() => setPaused(!paused)} aria-label={paused ? 'Resume globe animation' : 'Pause globe animation'}>{paused ? <Play size={13}/> : <Pause size={13}/>}</button>}</div>
        </motion.div>
      </div>
      <div className="hero-bottom-wordmark" aria-hidden="true">WANDER BEAUTIFULLY</div>
    </section>
    <div className="container luxury-search-wrap"><form className="luxury-trip-search" onSubmit={event => { event.preventDefault(); const params = new URLSearchParams(); if (destination) params.set('destination', destination); if (month) params.set('month', month); if (style) params.set('category', style); router.push(`/packages${params.size ? `?${params}` : ''}`); }}>
      <label><MapPin size={21}/><span><strong>Where to?</strong><input aria-label="Destination" placeholder="Your dream destination" value={destination} onChange={e => setDestination(e.target.value)}/></span></label>
      <label><CalendarDays size={21}/><span><strong>When?</strong><select aria-label="Travel month" value={month} onChange={e => setMonth(e.target.value)}><option value="">Choose your month</option>{months.map(m => <option key={m}>{m}</option>)}</select></span><ChevronDown size={14}/></label>
      <label><Compass size={21}/><span><strong>Your travel style</strong><select aria-label="Travel style" value={style} onChange={e => setStyle(e.target.value)}><option value="">A little of everything</option>{['Backpacking Trips','Honeymoon Packages','Road Trips','Himalayan Treks','All Girls Trips'].map(c => <option key={c}>{c}</option>)}</select></span><ChevronDown size={14}/></label>
      <button className="btn btn-primary" type="submit"><Search size={18}/>Find My Trip</button>
    </form><div className="luxury-search-footnote"><span>YOUR JOURNEY, BEAUTIFULLY CONSIDERED</span><span><ShieldCheck size={14}/>Expertly planned · Personally yours</span></div></div>
  </>;
}

export function SignatureDestinations() {
  const destinations = useDestinations();

  return <section className="section container signature-section"><div className="signature-heading"><div><span className="eyebrow">A WORLD WORTH EXPLORING</span><h2>Some places change<br/><em>the way you see everything.</em></h2></div><div><p>From mountain mornings to island sunsets.<br/>Find the place that feels a little like you.</p><Link href="/destinations" className="text-link">Discover all destinations</Link></div></div><div className="signature-grid">{[
    { slug: 'kashmir', location: 'INDIA', name: 'The call of the mountains', subtitle: 'Kashmir · Quiet lakes & Himalayan skies' },
    { slug: 'bali', location: 'INDONESIA', name: 'A different kind of paradise', subtitle: 'Bali · Ocean days & beautiful detours' },
    { slug: 'bhutan', location: 'BHUTAN', name: 'Find a little perspective', subtitle: 'Bhutan · A slower, more soulful escape' },
  ].map(d => <Link key={d.slug} href={`/destinations/${d.slug}`} className="signature-card"><Image src={`/images/destinations/${d.slug}.jpg`} alt={d.subtitle} fill sizes="(max-width: 650px) 90vw, 32vw"/><span className="signature-location"><MapPin size={13}/>{d.location}</span><div><h3>{d.name}</h3><p>{d.subtitle}</p><span>Discover the journey</span></div></Link>)}</div></section>;
}

function JourneyCounter({ value, label }: {value: number; label: string}) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const [count, setCount] = useState(value);
  useEffect(() => {
    if (!visible || reduced) return;
    let frame = 0;
    const start = performance.now();
    const tick = (time: number) => { const progress = Math.min(1,(time - start) / 1200); setCount(Math.round(value * (1 - Math.pow(1-progress,3)))); if (progress < 1) frame = requestAnimationFrame(tick); };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible, reduced, value]);
  return <div ref={ref}><strong aria-hidden="true">{count.toString().padStart(2,'0')}</strong><span className="sr-only">{value}</span><span>{label}</span></div>;
}
export function JourneyNumbers() {
  const { packages } = usePackages();
  const destinations = useDestinations();
 return <section className="container journey-numbers" aria-label="Find your kind of adventure"><JourneyCounter value={destinations.length} label="Beautiful destinations"/><JourneyCounter value={categories.length} label="Ways to travel"/><JourneyCounter value={packages.length} label="Thoughtful itineraries"/><div><Sparkles size={24}/><span>Endless memories to make</span></div></section>; }
