'use client';
import { usePackages } from '@/features/packages/hooks/use-packages';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Camera, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, Clock3, Compass, Instagram, Pause, Play, Snowflake, Sparkles, Star } from 'lucide-react';

import type { TravelPackage } from '@/types';
import { currency } from '@/lib/utils';
import { useApp } from '@/components/layout/providers';

const communityPhotos = Array.from({ length: 17 }, (_, index) => `/images/seasonal/community-${String(index + 1).padStart(2, '0')}.webp`);

export function SeasonalMemories({ images = communityPhotos }: { images?: string[] }) {
  const [paused, setPaused] = useState(false);
  const rows = [images.slice(0, 9), images.slice(9)];
  return <section className={`seasonal-memories ${paused ? 'memories-paused' : ''}`} aria-labelledby="seasonal-memories-title">
    <div className="seasonal-extra-heading"><h2 id="seasonal-memories-title">A Season Worth Remembering</h2><p>Christmas &amp; New Year adventures, remembered together.</p><button className="seasonal-motion-control" type="button" aria-label={paused ? 'Play community gallery' : 'Pause community gallery'} aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? <Play size={16}/> : <Pause size={16}/>}</button></div>
    <div className="seasonal-memory-mosaic">
      {rows.map((photos, row) => <div className={`seasonal-memory-viewport memory-row-${row}`} key={row}><div className="seasonal-memory-track">{[0, 1].map(copy => <div className="seasonal-memory-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>{photos.map((photo, index) => <div className={`seasonal-memory-photo memory-shape-${index % 4}`} key={`${photo}-${index}`}><Image src={photo} alt={copy ? '' : 'A moment from a festive community travel adventure'} fill sizes="(max-width: 700px) 210px, 300px" quality={85}/></div>)}</div>)}</div></div>)}
      <Link className="seasonal-community-pill" href="/contact#social"><span className="seasonal-community-monogram">TB</span><span><strong>TrippyBaba</strong><small>GOOD PLACES. GREAT COMPANY.</small></span><span className="seasonal-community-action">Meet the community</span></Link>
    </div>
  </section>;
}

const explorerEditions = [
  { key: 'uttarakhand' as const, heading: 'Uttarakhand Explorer Edition', subtitle: 'Christmas in the Himalayas. New beginnings by the Ganges.', chips: ['Himalayan views', 'Riverside moments', 'Festive celebrations', 'Your kind of people'], reasons: [
    ['Auli mountain views', 'Winter landscapes and Himalayan air'], ['A little river adventure', 'Explore the Rishikesh riverside'], ['Christmas in the mountains', 'Warm evenings and festive company'], ['Kausani sunsets', 'A golden hour worth slowing down for'], ['Forest trails', 'Make room for the quieter moments'], ['A fresh start by the Ganges', 'End the year with a new perspective'],
  ] },
  { key: 'himachal' as const, heading: 'Himachal Explorer Edition', subtitle: 'Mountain towns. New friends. Two unforgettable celebrations.', chips: ['Mountain escapes', 'Valley adventures', 'Christmas + New Year', 'Shared stories'], reasons: [
    ['Bir valley discoveries', 'Wide skies and mountain-side cafés'], ['Christmas together', 'Good company and a little festive magic'], ['Jalori Pass landscapes', 'A scenic route into the mountains'], ['A riverside escape', 'Slow down in the Parvati Valley'], ['Kasol & village trails', 'Find your own mountain rhythm'], ['New Year in Manali', 'Welcome the next chapter together'],
  ] },
];

function ChristmasCountdown() {
  const [remaining, setRemaining] = useState<number | null>(null);
  useEffect(() => {
    const now = new Date();
    const year = Number(new Intl.DateTimeFormat('en', { year: 'numeric', timeZone: 'Asia/Kolkata' }).format(now));
    // 24 December, 00:00 in India, represented as an absolute UTC instant.
    let target = Date.UTC(year, 11, 23, 18, 30);
    if (target <= now.getTime()) target = Date.UTC(year + 1, 11, 23, 18, 30);
    const update = () => setRemaining(Math.max(0, target - Date.now()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);
  const seconds = remaining === null ? null : Math.floor(remaining / 1000);
  const values = seconds === null ? ['--', '--', '--', '--'] : [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60].map(value => String(value).padStart(2, '0'));
  return <div className="seasonal-countdown" role="timer" aria-label="Countdown to Christmas Eve in India">{['Days', 'Hours', 'Mins', 'Secs'].map((label, index) => <div key={label}><strong>{values[index]}</strong><span>{label}</span></div>)}</div>;
}

type ExplorerTrips = { uttarakhand: TravelPackage; himachal: TravelPackage };
export function SeasonalExplorer({ images, trips, detailBasePath }: { images?: { uttarakhand: string; himachal: string }; trips?: Partial<ExplorerTrips>; detailBasePath?: string }) {
  const { packages } = usePackages();

  const [index, setIndex] = useState(0);
  const { openEnquiry } = useApp();
  const edition = explorerEditions[index];
  const curatedTrip = trips?.[edition.key];
  const trip = curatedTrip || packages.find(item => item.destinationSlug === edition.key && item.category === (edition.key === 'uttarakhand' ? 'Himalayan Treks' : 'Backpacking Trips')) || packages[0];
  if (!trip) return null;
  const photo = images?.[edition.key] || `/images/seasonal/explorer-${edition.key}.webp`;
  const route = `${detailBasePath || (curatedTrip ? '/christmas-new-year' : '/packages')}/${trip.slug}`;
  return <section className="seasonal-explorer" aria-label="Christmas and New Year explorer editions">
    <div className="seasonal-explorer-grid">
      <Link className="seasonal-explorer-photo" href={route} aria-label={`View ${edition.heading}`}>
        <Image src={photo} alt={`A group sharing a ${edition.key === 'uttarakhand' ? 'Himalayan' : 'Himachal'} winter travel moment`} fill sizes="(max-width: 850px) 100vw, 50vw" quality={85}/>
        <span className="seasonal-explorer-badge"><Snowflake size={13}/> CHRISTMAS &amp; NEW YEAR SPECIAL</span>
        <div className="seasonal-explorer-caption"><h3>{edition.heading}</h3><p>{edition.subtitle}</p><div className="seasonal-explorer-facts"><span>{trip.duration - 1}N/{trip.duration}D</span><span>{edition.key === 'uttarakhand' ? 'Uttarakhand' : 'Himachal Pradesh'}</span><strong>{currency(trip.price)}</strong></div><div className="seasonal-explorer-chips">{edition.chips.map(chip => <span key={chip}><Star size={13}/>{chip}</span>)}</div></div>
      </Link>
      <div className="seasonal-explorer-content">
        <div className="seasonal-explorer-reasons"><div className="seasonal-explorer-kicker"><span>WHY THIS TRIP?</span><p>More reasons to take the scenic route.</p></div><div className="seasonal-explorer-reason-grid">{edition.reasons.map(([title, description]) => <div key={title}><span className="seasonal-reason-icon"><Star size={19}/></span><div><h4>{title}</h4><p>{description}</p></div></div>)}</div></div>
        <div className="seasonal-explorer-booking"><h4><Clock3 size={18}/> A FESTIVE CHAPTER TO REMEMBER</h4><p>Counting down to Christmas Eve. Make your next story a mountain story.</p><ChristmasCountdown/><button className="btn btn-primary" type="button" onClick={() => openEnquiry(trip.title)}>Plan this festive escape</button></div>
      </div>
    </div>
    <div className="seasonal-explorer-controls"><button type="button" aria-label="Previous explorer edition" onClick={() => setIndex((index + 1) % explorerEditions.length)}><ChevronLeft size={20}/></button><span>{index + 1} / {explorerEditions.length}</span><button type="button" aria-label="Next explorer edition" onClick={() => setIndex((index + 1) % explorerEditions.length)}><ChevronRight size={20}/></button></div>
  </section>;
}

const seasonalFaqs = [
  { question: 'Where can I travel for Christmas and New Year?', answer: 'Choose a snowy mountain escape, a warmer island break, a trek or a city discovery. Browse the destination and travel-style filters above to find your kind of holiday.' },
  { question: 'Can I join a festive group trip on my own?', answer: 'Yes. Group travel is a great way to meet people who enjoy exploring. Your itinerary and room-sharing arrangements should always be confirmed with your travel coordinator before a real booking.' },
  { question: 'What should I pack for a winter mountain trip?', answer: 'Pack warm layers, a weatherproof outer layer, sturdy shoes, gloves, personal medication and your travel documents. Ask for the final destination-specific packing list before you leave.' },
  { question: 'Can I customise my Christmas or New Year holiday?', answer: 'You can explore a private itinerary with your preferred places, dates and pace. Use the customised tours section or the enquiry form to try planning a journey around you.' },
  { question: 'How do I check a departure or get a quote?', answer: 'Open a trip card to explore its sample itinerary, or use its enquiry button to complete the demo planning form. This frontend demo does not send enquiries or confirm availability.' },
  { question: 'What payment options are available?', answer: 'This frontend demo accepts no payments and makes no bookings. For a real holiday, ask the travel organiser for a written quote, payment schedule and cancellation terms before paying.' },
];

export function SeasonalClosing({ photos = [communityPhotos[2], communityPhotos[10], communityPhotos[5]] }: { photos?: string[] }) {
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [aboutExpanded, setAboutExpanded] = useState(false);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const stories = ['Snow days. Better company.', 'A new year. A new perspective.', 'The stories we bring home.'];
  return <>
    <section className="seasonal-social" aria-labelledby="seasonal-social-title"><div className="seasonal-extra-heading"><h2 id="seasonal-social-title">Trippy stories from the road</h2><p>A little festive inspiration from our travel community.</p></div><div className="seasonal-social-grid">{photos.slice(0, 3).map((photo, index) => <article className="seasonal-social-card" key={`${photo}-${index}`}><div className="seasonal-social-card-head"><span className="seasonal-social-avatar">TB</span><span><strong>TrippyBaba</strong><small>Travel community</small></span><Link href="/contact#social">View community</Link></div><Link href="/contact#social" className="seasonal-social-picture"><Image src={photo} alt="A festive travel community memory" fill sizes="(max-width: 700px) 90vw, 33vw" quality={85}/><span className="seasonal-social-photo-icon"><Camera size={30}/></span><span className="seasonal-social-caption">{stories[index]}</span></Link></article>)}</div></section>
    <section className="seasonal-faq" aria-labelledby="seasonal-faq-title"><div className="seasonal-extra-heading"><h2 id="seasonal-faq-title">Your festive trip questions, answered.</h2></div><div className="seasonal-faq-list">{seasonalFaqs.slice(0, showAllFaqs ? seasonalFaqs.length : 4).map((faq, index) => <div className="seasonal-faq-item" key={faq.question}><h3><button type="button" aria-expanded={openFaq === index} aria-controls={`seasonal-faq-answer-${index}`} onClick={() => setOpenFaq(openFaq === index ? null : index)}>{faq.question}<ChevronDown size={20}/></button></h3><div id={`seasonal-faq-answer-${index}`} hidden={openFaq !== index}><p>{faq.answer}</p></div></div>)}</div><button className="seasonal-view-more" type="button" onClick={() => setShowAllFaqs(!showAllFaqs)}>{showAllFaqs ? 'View fewer questions' : 'View more questions'}</button></section>
    <section className="seasonal-about" aria-labelledby="seasonal-about-title"><h2 id="seasonal-about-title">About Christmas &amp; New Year, your way</h2><p>There is more than one way to celebrate. Find a snowy mountain morning, a beach sunset or a city you have never explored — and share it with people who make the journey memorable.</p><p>TrippyBaba brings mountain escapes, tropical breaks, group adventures and customised holidays together in one festive collection. Choose the places and pace that feel right for you.</p>{aboutExpanded && <><h3>Where will your next chapter begin?</h3><p>Follow a familiar road somewhere new, join a small group or build an itinerary around your own wish list. Explore the trip details, compare the sample departures and use the planning form to put your holiday ideas in one place.</p><p>Our promise is simple: PAY LESS TRAVEL MORE. This website is a frontend travel demo; prices, availability and activities are illustrative and should be confirmed in a final written quote before a real trip.</p></>}<button className="seasonal-view-more" type="button" aria-expanded={aboutExpanded} onClick={() => setAboutExpanded(!aboutExpanded)}>{aboutExpanded ? 'View less' : 'View more'}</button></section>
    <section className="seasonal-newsletter" aria-labelledby="seasonal-newsletter-title"><div className="seasonal-newsletter-copy"><span>THE TRIPPYBABA JOURNAL</span><h2 id="seasonal-newsletter-title">A little wanderlust.<br/>Straight to your inbox.</h2><p>Travel ideas, seasonal escapes and reasons to pack that bag.</p><form onSubmit={event => { event.preventDefault(); setSubscribed(true); setEmail(''); }}><label className="sr-only" htmlFor="seasonal-newsletter-email">Your email address</label><input id="seasonal-newsletter-email" type="email" autoComplete="email" placeholder="Enter your email" value={email} onChange={event => setEmail(event.target.value)} required maxLength={254} aria-describedby="seasonal-newsletter-status"/><button className="btn btn-primary" type="submit">Subscribe</button></form><p id="seasonal-newsletter-status" className="seasonal-newsletter-status" role="status">{subscribed ? <><CheckCircle2 size={16}/> Demo subscription complete. Your email was not stored or sent.</> : 'A little inspiration for your next great story.'}</p></div><div className="seasonal-newsletter-art" aria-hidden="true"><Compass size={58}/><span>TRIPPYBABA PRESENTS</span><strong>Trippy<br/>Tales.</strong><p>PAY LESS TRAVEL MORE</p><span className="seasonal-newsletter-stamp"><Sparkles size={17}/> YOUR NEXT CHAPTER</span><Instagram className="seasonal-newsletter-doodle" size={95}/></div></section>
  </>;
}
