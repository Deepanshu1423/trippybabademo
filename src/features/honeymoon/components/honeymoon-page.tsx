'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { BadgeCheck, BedDouble, CalendarHeart, Check, ChevronDown, ChevronLeft, ChevronRight, Clock3, Heart, Headphones, Instagram, MapPin, MessageCircle, Plane, Play, ShieldCheck, Sparkles, Sunset, X } from 'lucide-react';
import { useApp } from '@/components/layout/providers';
import { currency } from '@/lib/utils';
import { destinationImages, destinationTours, easyEscapeTours, honeymoonFaqs, indiaDestinations, internationalDestinations, recommendedTours, type HoneymoonTour } from '../data/honeymoon';

const asset = (name: string) => `/images/honeymoon/${name}.webp`;
const galleryImages = Array.from({ length: 10 }, (_, index) => asset(`gallery-${index + 1}`));
const galleryCaptions = ['A floating breakfast for two in Bali', 'A little time to slow down together', 'A shared moment by the river', 'Discovering the temples of Bali', 'Collecting island memories', 'Taking the scenic route together', 'A boat ride and a brand new story', 'A beautiful day in a new place', 'Another adventure, together', 'Memories for your next chapter'];
const stories = [
  { name: 'Aarav & Meera', destination: 'BALI HONEYMOON', text: 'A private villa, slow mornings and sunsets by the sea. Exactly the kind of first adventure we had imagined.', image: 0 },
  { name: 'Riya & Kabir', destination: 'KASHMIR FOR TWO', text: 'Snowy peaks, warm cups of kahwa and a quiet houseboat evening. A beautiful start to our next chapter.', image: 4 },
  { name: 'Ananya & Rohan', destination: 'AN ISLAND LOVE STORY', text: 'We wanted a little adventure and plenty of time together. Every day gave us a new favourite memory.', image: 5 },
  { name: 'Ishita & Dev', destination: 'HONEYMOON IN THAILAND', text: 'From island days to our sunset dinner, the little moments made this a journey we will always remember.', image: 6 },
];

function Choices({ values, value, onChange, label }: { values: string[]; value: string; onChange: (value: string) => void; label: string }) {
  return <div className="hm-choices" role="group" aria-label={label}>{values.map(item => <button type="button" key={item} aria-pressed={value === item} onClick={() => onChange(item)}>{item}</button>)}</div>;
}

function TourCard({ tour }: { tour: HoneymoonTour }) {
  return <article className="hm-tour-card">
    <Image src={tour.image} alt={`${tour.destination} romantic getaway`} fill quality={95} sizes="(max-width: 600px) 82vw, (max-width: 1000px) 46vw, 25vw"/>
    <div className="hm-card-shade"/>
    {!tour.hasArtwork && <span className="hm-artwork-title">{tour.destination}<small>A little closer, together.</small></span>}
    {tour.bestseller && <span className="hm-bestseller"><BadgeCheck size={13}/> Bestseller</span>}
    <Link className="hm-card-cover" href={`/honeymoon-trips/${tour.slug}`} aria-label={`Explore ${tour.title}`}/>
    <div className="hm-card-copy"><h3><Link href={`/honeymoon-trips/${tour.slug}`}>{tour.title}</Link></h3><span className="hm-card-route"><MapPin size={12}/>{tour.route}</span><div className="hm-card-duration"><Clock3 size={14}/>{tour.nights}N/{tour.nights + 1}D</div><div className="hm-card-bottom"><strong>{currency(tour.price)}</strong><span className="hm-card-stars" aria-label="Illustrative five star rating">★★★★★<small>Sample trip</small></span></div></div>
  </article>;
}

function TourRow({ tours, label }: { tours: HoneymoonTour[]; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(0);
  function move(direction: number) {
    const node = track.current;
    if (!node) return;
    const first = node.firstElementChild as HTMLElement;
    node.scrollBy({ left: direction * (first.offsetWidth + parseFloat(getComputedStyle(node).gap)), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }
  return <div className={`hm-tour-row ${tours.length > 4 ? 'hm-row-has-more' : ''}`}><div className="hm-tour-track" ref={track} aria-label={label} onScroll={event => setPosition(event.currentTarget.scrollLeft)}>{tours.map(tour => <TourCard key={tour.slug} tour={tour}/>)}</div><div className="hm-row-controls"><button type="button" className="hm-round" aria-label={`Previous ${label}`} disabled={position < 2} onClick={() => move(-1)}><ChevronLeft size={18}/></button><span>Explore more escapes</span><button type="button" className="hm-round" aria-label={`Next ${label}`} disabled={!!track.current && position >= track.current.scrollWidth - track.current.clientWidth - 2} onClick={() => move(1)}><ChevronRight size={18}/></button></div></div>;
}

function HoneymoonIntro() {
  const [expanded, setExpanded] = useState(false);
  return <><div className="hm-hero"><Image src={asset('hero')} alt="15+ romantic honeymoon destinations in India and abroad, with a couple beside a mountain lake" fill preload quality={95} sizes="100vw"/></div><h1 className="hm-title">Honeymoon Trips</h1><div className="hm-intro"><p>One beautiful wedding. A lifetime of adventures to come. Start your next chapter with a honeymoon made around the two of you. From quiet mountain mornings to candlelit beach dinners, discover romantic escapes in India and abroad with TrippyBaba.{expanded && <> Choose a private villa in Bali, a houseboat evening in Kashmir, or long, unhurried days by a turquoise lagoon. Tell us your dates, your budget and the little things you love, and we’ll help you shape a journey that feels like you.</>}</p><button type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? 'View less' : '... View more'}<ChevronDown size={14}/></button></div></>;
}

function JourneyBenefits() {
  const benefits = [[Heart, 'ROMANCE', 'Made for two', 'Your kind of together'], [BedDouble, 'STAYS', 'Beautiful stays', 'A little extra special'], [Sparkles, 'EXPERIENCES', 'Thoughtful moments', 'Memories to keep'], [ShieldCheck, 'PLANNING', 'Clear inclusions', 'Know your journey'], [Plane, 'ASSISTANCE', 'Travel made easy', 'Help with the details'], [MapPin, 'DESTINATIONS', 'India & beyond', 'Find your somewhere'], [Headphones, 'SUPPORT', 'A personal touch', 'Let’s plan together'], [CalendarHeart, 'FLEXIBILITY', 'Your dates, your pace', 'An escape around you']] as const;
  return <section className="hm-benefit-strip" aria-label="Your honeymoon with TrippyBaba">{benefits.map(([Icon, label, title, subtitle]) => <div className="hm-benefit" key={label}><span>{label}</span><div><Icon size={25}/><strong>{title}</strong><small>{subtitle}</small></div></div>)}</section>;
}

function DestinationExplorer() {
  const [region, setRegion] = useState('India');
  const [destination, setDestination] = useState('Himachal');
  const names = region === 'India' ? indiaDestinations : internationalDestinations;
  const tours = destinationTours(destination);
  return <section className="hm-explorer" aria-label="Explore honeymoon destinations"><Choices values={['India', 'International']} value={region} onChange={value => { setRegion(value); setDestination(value === 'India' ? 'Himachal' : 'Bali'); }} label="Destination region"/><div className="hm-destination-ribbon" role="group" aria-label={`${region} destinations`}>{names.map(name => <button type="button" key={name} className="hm-destination" aria-pressed={destination === name} onClick={() => setDestination(name)}><span className="hm-destination-image"><Image src={destinationImages[name]} alt="" fill sizes="85px"/></span><span>{name}</span></button>)}</div><div key={`${region}-${destination}`} className="hm-destination-results"><h2 className="sr-only">{destination} honeymoon tours</h2><TourRow tours={tours} label={`${destination} honeymoon tours`}/></div></section>;
}

function Campaigns() {
  const [slide, setSlide] = useState(0);
  return <section className="hm-campaign-section" aria-label="Asia honeymoon offers"><Link href="#recommended-tours" className="hm-campaign"><Image src={asset(slide ? 'asia-banner-2' : 'asia-banner')} alt={slide ? 'Find your next romantic getaway in Asia' : 'Explore Asia’s best destinations: Bali, Thailand, Vietnam, Bhutan, Sri Lanka and more'} fill quality={95} sizes="100vw"/></Link><div className="hm-dots">{[0, 1].map(i => <button type="button" key={i} aria-label={`Show Asia banner ${i + 1}`} aria-pressed={slide === i} onClick={() => setSlide(i)}/>)}</div></section>;
}

function Gallery({ open }: { open: (index: number) => void }) {
  return <section className="hm-section hm-gallery-section"><div className="hm-heading"><span className="hm-eyebrow">GALLERY</span><h2>Memories of Togetherness</h2></div><div className="hm-gallery">{galleryImages.slice(0, 7).map((src, i) => <button className={`hm-gallery-${i + 1}`} key={src} type="button" onClick={() => open(i)} aria-label={`Open gallery photo ${i + 1}: ${galleryCaptions[i]}`}><Image src={src} alt={galleryCaptions[i]} fill sizes={i === 0 ? '(max-width: 700px) 65vw, 33vw' : '25vw'}/>{i === 6 && <span>+ 3 Photos</span>}</button>)}</div></section>;
}

function EasyEscapes() {
  const [destination, setDestination] = useState('Bali');
  const [more, setMore] = useState(false);
  return <section className="hm-section hm-easy" aria-label="Easy international escapes"><div className="hm-heading hm-heading-with-tabs"><h2>Visa Free Destinations</h2><Choices values={Object.keys(easyEscapeTours)} value={destination} onChange={value => { setDestination(value); setMore(false); }} label="Visa free destinations"/></div><div key={destination}><TourRow tours={easyEscapeTours[destination]} label={`${destination} escapes`}/></div>{more && <div className="hm-more-destination"><p>Make {destination} your own. Choose your dates, your hotel and the moments you want to share.</p><EnquireButton destination={`${destination} honeymoon`} label={`Plan our ${destination} escape`}/></div>}<button type="button" className="hm-view-all" aria-expanded={more} onClick={() => setMore(!more)}>{more ? 'Show less' : 'View All'}</button><p className="hm-entry-note">Entry requirements depend on your passport and travel dates. Confirm current requirements when planning.</p></section>;
}

function EnquireButton({ destination = 'Our honeymoon', label = 'Make Your Plan Now!', className = '' }: { destination?: string; label?: string; className?: string }) {
  const { openEnquiry } = useApp();
  return <button type="button" className={`hm-plan-button ${className}`} onClick={() => openEnquiry(destination)}>{label}</button>;
}

function Reviews() {
  const [current, setCurrent] = useState(0);
  return <section className="hm-section hm-reviews" aria-label="Illustrative traveller stories"><div className="hm-heading hm-centered"><h2>Stories From Our Travellers</h2><span className="hm-subheading">A LITTLE INSPIRATION FOR YOUR FIRST CHAPTER</span></div><div className="hm-postcards">{[-1, 0, 1].map(offset => { const story = stories[(current + offset + stories.length) % stories.length]; return <article className={`hm-postcard ${offset === 0 ? 'hm-postcard-active' : ''}`} key={offset}><div className="hm-postcard-inner"><Image src={galleryImages[story.image]} alt="" fill sizes="400px"/><div className="hm-postcard-copy"><h3>{story.name}</h3><span className="hm-postcard-stars" aria-label="Illustrative five star rating">★★★★★</span><h4>{story.destination}</h4><p>{story.text}</p><span className="hm-postcard-stamp"><Heart size={18} fill="currentColor"/>TRIPPYBABA<small>MADE FOR YOUR LOVE STORY</small></span></div></div></article>; })}</div><div className="hm-review-controls"><button type="button" className="hm-round" aria-label="Previous traveller story" onClick={() => setCurrent((current + stories.length - 1) % stories.length)}><ChevronLeft size={19}/></button><button type="button" className="hm-round" aria-label="Next traveller story" onClick={() => setCurrent((current + 1) % stories.length)}><ChevronRight size={19}/></button></div><p className="hm-demo-note">Illustrative traveller stories · Layout demonstration</p></section>;
}

function TravelFilms({ open }: { open: (index: number) => void }) {
  const [current, setCurrent] = useState(0);
  return <section className="hm-films hm-section"><div className="hm-heading hm-centered"><span className="hm-eyebrow">VIDEOS</span><h2>Memories for Life</h2></div><div className="hm-film-stage">{[-1, 0, 1].map(offset => { const index = (current + offset + 3) % 3; return <button type="button" className={`hm-film hm-film-${offset + 1}`} key={offset} onClick={() => open(index)} aria-label={`Play travel film ${index + 1}`}><Image src={asset(`film-${index + 1}`)} alt={`Travel inspiration film ${index + 1}`} fill sizes="(max-width: 700px) 88vw, 60vw"/><span className="hm-film-label">A LITTLE WANDERLUST · {['BALI', 'THAILAND', 'BHUTAN'][index]}</span><span className="hm-play"><Play size={26} fill="currentColor"/></span><span className="hm-film-bottom">Your next story starts here.</span></button>; })}</div><div className="hm-review-controls"><button type="button" className="hm-round" aria-label="Previous travel film" onClick={() => setCurrent((current + 2) % 3)}><ChevronLeft size={18}/></button><button type="button" className="hm-round" aria-label="Next travel film" onClick={() => setCurrent((current + 1) % 3)}><ChevronRight size={18}/></button></div></section>;
}

function SocialStories({ open }: { open: (index: number) => void }) {
  return <section className="hm-section hm-social"><div className="hm-heading hm-centered"><span className="hm-eyebrow">POSTS</span><h2>A Little Honeymoon Inspiration</h2></div><div className="hm-social-grid">{['A little blue. A lot of you.', 'Take the scenic route, together.', 'Your happily ever after starts here.'].map((caption, i) => <article className="hm-social-card" key={caption}><div className="hm-social-head"><span className="hm-social-avatar"><Heart size={18}/></span><span><strong>trippybaba</strong><small>Travel inspiration</small></span><button type="button" onClick={() => open([0, 4, 2][i])}>View story</button></div><button className="hm-social-image" type="button" onClick={() => open([0, 4, 2][i])} aria-label={`Open inspiration: ${caption}`}><Image src={galleryImages[[0, 4, 2][i]]} alt={caption} fill sizes="(max-width: 700px) 85vw, 33vw"/><span>{caption}</span></button><div className="hm-social-bottom"><span><Heart size={23}/><MessageCircle size={23}/><Instagram size={23}/></span><p>{caption}</p></div></article>)}</div></section>;
}

function MadeForTwo() {
  return <section className="hm-section hm-made-for-two"><div className="hm-heading hm-centered"><h2>Because Every Forever Deserves a Beautiful Beginning</h2><p>Every stay, every surprise, and every experience is designed around your love story.</p></div><div className="hm-planning-grid"><div className="hm-planning-side"><div><ShieldCheck/><h3>Peace of Mind</h3><p>A little help with all the details, so you can enjoy the days ahead.</p></div><div><BedDouble/><h3>Made for Two</h3><p>Thoughtful stays, a slower pace and time that belongs to you.</p></div></div><div className="hm-planning-center"><Image src={asset('planning')} alt="A romantic escape made around the two of you" width={750} height={500} sizes="(max-width: 700px) 90vw, 40vw"/><h3>More Love, Less Planning</h3><EnquireButton/><div className="hm-planning-points"><span><Check size={15}/>Personal planning</span><span><Check size={15}/>Private moments</span><span><Check size={15}/>Your own pace</span></div></div><div className="hm-planning-side"><div><Sunset/><h3>Beyond the Room</h3><p>Sunset walks and shared adventures that become your favourite stories.</p></div><div><Sparkles/><h3>Thoughtful Touches</h3><p>Little surprises and special experiences, chosen with you.</p></div></div></div></section>;
}

function Questions() {
  const [more, setMore] = useState(false);
  return <section className="hm-section hm-faq"><div className="hm-heading hm-centered"><span className="hm-eyebrow">FAQ</span><h2>Have any Doubts?</h2></div><div className="hm-faq-list">{honeymoonFaqs.slice(0, more ? undefined : 4).map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown size={19}/></summary><p>{answer}</p></details>)}</div><button className="hm-text-button" type="button" aria-expanded={more} onClick={() => setMore(!more)}>{more ? 'View Less' : 'View More'}</button></section>;
}

function Newsletter() {
  const [subscribed, setSubscribed] = useState(false);
  return <section className="hm-newsletter hm-section" aria-label="Travel newsletter"><div className="hm-newsprint" aria-hidden="true">TRAVEL JOURNAL · THE ROAD LESS TAKEN · ISLAND STORIES · THE WORLD IS WAITING · A NEW CHAPTER · POSTCARDS FROM PARADISE · TRAVEL JOURNAL · THE ROAD LESS TAKEN · ISLAND STORIES · THE WORLD IS WAITING · A NEW CHAPTER</div><div className="hm-newsletter-copy"><span className="hm-eyebrow">NEWSLETTER</span><h2>Sign up now!</h2><p>Be the first to discover new places, travel stories and beautiful escapes.</p><form onSubmit={event => { event.preventDefault(); setSubscribed(true); }}><label htmlFor="honeymoon-email" className="sr-only">Email for travel inspiration</label><input id="honeymoon-email" type="email" required placeholder="Enter your email" autoComplete="email"/><button type="submit">Subscribe</button></form><p className="hm-newsletter-status" role="status">{subscribed ? 'Demo signup complete. Your email has not been sent or saved.' : 'Demo newsletter · No emails are sent or stored.'}</p></div><div className="hm-newsletter-wordmark"><span>TRIPPYBABA PRESENTS</span><strong>Raahi</strong><span>YOUR MONTHLY TRAVEL LETTER</span><small>A LITTLE WANDERLUST, DELIVERED.</small></div></section>;
}

function MediaDialog({ children, onClose, label, wide = false, onPrevious, onNext }: { children: ReactNode; onClose: () => void; label: string; wide?: boolean; onPrevious?: () => void; onNext?: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { ref.current?.showModal(); const overflow = document.body.style.overflow; document.body.style.overflow = 'hidden'; return () => { document.body.style.overflow = overflow; }; }, []);
  return <dialog ref={ref} className={`hm-media-dialog ${wide ? 'hm-video-dialog' : ''}`} aria-label={label} onCancel={onClose} onClick={event => { if (event.target === event.currentTarget) onClose(); }} onKeyDown={event => { if (event.key === 'ArrowRight') onNext?.(); if (event.key === 'ArrowLeft') onPrevious?.(); }}><button type="button" className="hm-dialog-close" aria-label="Close media" autoFocus onClick={onClose}><X/></button>{children}{onPrevious && <button type="button" className="hm-dialog-prev" aria-label="Previous gallery photo" onClick={onPrevious}><ChevronLeft/></button>}{onNext && <button type="button" className="hm-dialog-next" aria-label="Next gallery photo" onClick={onNext}><ChevronRight/></button>}</dialog>;
}

export function HoneymoonPage() {
  const [gallery, setGallery] = useState<number | null>(null);
  const [film, setFilm] = useState<number | null>(null);
  const { openEnquiry } = useApp();
  return <div className="honeymoon-page"><div className="hm-shell"><HoneymoonIntro/><JourneyBenefits/><DestinationExplorer/><Campaigns/><section className="hm-section" id="recommended-tours"><div className="hm-heading"><h2>Recommended Tours</h2></div><TourRow tours={recommendedTours} label="recommended honeymoon tours"/></section><Gallery open={setGallery}/><EasyEscapes/><button type="button" className="hm-campaign hm-assistance-banner" aria-label="Plan your honeymoon with personal travel assistance" onClick={() => openEnquiry('Our personalised honeymoon')}><Image src={asset('assistance-trippybaba')} alt="Planning your honeymoon? Get help with travel arrangements, special experiences and your perfect stay" fill quality={95} sizes="100vw"/></button><Reviews/><TravelFilms open={setFilm}/><SocialStories open={setGallery}/><MadeForTwo/><Questions/><Newsletter/><p className="hm-page-note">Sample itineraries and starting prices for inspiration. <Link href="/contact">Let’s make it your kind of honeymoon.</Link></p></div>{gallery !== null && <MediaDialog label="Honeymoon photo gallery" onClose={() => setGallery(null)} onPrevious={() => setGallery((gallery + galleryImages.length - 1) % galleryImages.length)} onNext={() => setGallery((gallery + 1) % galleryImages.length)}><div className="hm-gallery-preview"><Image src={galleryImages[gallery]} alt={galleryCaptions[gallery]} fill sizes="90vw" quality={95}/></div><p className="hm-gallery-caption">{gallery + 1} / {galleryImages.length} · {galleryCaptions[gallery]}</p></MediaDialog>}{film !== null && <MediaDialog label="Travel inspiration film" onClose={() => setFilm(null)} wide><iframe title={`Travel inspiration film ${film + 1}`} src={`https://www.youtube-nocookie.com/embed/${['7DMXGopfCus', '6HvaCRRw554', 'Y9NPAGCeWr4'][film]}?autoplay=1`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/></MediaDialog>}</div>;
}
