'use client';
import { useBlogs } from '@/features/blogs/hooks/use-blogs';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ChevronLeft, ChevronRight, Compass, Headphones, Mail, Map, Mountain, Quote, Send, SlidersHorizontal, Star, Users, Wallet } from 'lucide-react';

import { homePhoto } from '@/lib/home-media';

/** Original vector artwork; scales without introducing replacement photography. */
export function JourneyLines({ className = '' }: { className?: string }) {
  return <svg className={`journey-lines ${className}`} viewBox="0 0 800 440" fill="none" aria-hidden="true" focusable="false">
    <g stroke="currentColor" strokeWidth="1" opacity=".28">
      {[0, 1, 2, 3, 4, 5].map(i => <path key={i} d={`M${-90 + i * 22} ${290 + i * 24}C80 ${100 + i * 20} 220 ${430 + i * 8} 380 ${220 + i * 16}S650 ${-30 + i * 30} 910 ${130 + i * 28}`}/>)}
      <circle cx="620" cy="180" r="106"/><circle cx="620" cy="180" r="88"/><path d="M620 62v236M502 180h236"/>
    </g>
    <path d="M38 360C180 185 291 425 406 292S526 83 653 94" stroke="currentColor" strokeWidth="2" strokeDasharray="7 9" opacity=".6"/>
    <g stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="m630 95 77-35-32 80-12-34-33-11Zm33 11 44-46"/><path d="m600 180 20-43 20 43-20 43-20-43Z"/><path d="m620 137 0 86"/></g>
    <circle cx="38" cy="360" r="7" fill="currentColor"/><circle cx="406" cy="292" r="5" fill="currentColor"/>
  </svg>;
}

const benefits = [
  { icon: Map, title: 'Thoughtful from the start', text: 'Clear itineraries, considered routes and the little details that make a trip feel effortless.' },
  { icon: Headphones, title: 'A little help along the way', text: 'A conversation before you go, so you can choose the adventure that feels right for you.' },
  { icon: SlidersHorizontal, title: 'Your kind of adventure', text: 'Find your rhythm, from a shared mountain journey to a private escape on your own dates.' },
  { icon: Users, title: 'More than just travel', text: 'Shared sunsets, good conversations and the joy of discovering somewhere together.' },
];

export function WhyTrippyBaba() {
  return <section className="section container home-why" aria-labelledby="home-why-heading">
    <div className="home-centered-heading"><span className="eyebrow">A LITTLE MORE HEART IN EVERY JOURNEY</span><h2 id="home-why-heading">Why choose <span>TrippyBaba?</span></h2><p>Travel brings new perspectives, good company and stories that last. From the first idea to the route you choose, make room for the experiences that matter to you.</p></div>
    <div className="home-why-layout">
      <div className="home-why-side">{benefits.slice(0, 2).map(({ icon: Icon, title, text }) => <article className="home-benefit" key={title}><span><Icon size={23}/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
      <div className="home-why-visual"><div className="home-why-photo"><Image src={homePhoto('why:community')} alt="Illustrative travel community in the mountains" fill sizes="(max-width: 800px) 90vw, 42vw"/></div><div className="home-why-note"><span><strong>Your people. Your kind of adventure.</strong><small>Thoughtful routes &middot; Flexible escapes &middot; Good company</small></span><Link href="/customized-trips" className="btn btn-primary">Plan my trip</Link></div></div>
      <div className="home-why-side">{benefits.slice(2).map(({ icon: Icon, title, text }) => <article className="home-benefit" key={title}><span><Icon size={23}/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
    </div>
  </section>;
}

const reviews = [
  { name: 'Aarav M.', trip: 'A mountain escape', text: 'The kind of trip where you forget to check your phone. Mountain mornings, new friends and so many little moments I’d love to relive.', initials: 'AM', image: 'himachal', label: 'Find your mountain escape' },
  { name: 'Riya S.', trip: 'An island adventure', text: 'A little adventure, a little downtime and a lot of beautiful views. This is exactly how I imagine my next island escape.', initials: 'RS', image: 'bali', label: 'Find your island adventure' },
  { name: 'Kabir P.', trip: 'A group getaway', text: 'Came for the landscapes, stayed for the conversations. A road trip with the right people makes every stop feel special.', initials: 'KP', image: 'ladakh', label: 'Find your next road trip' },
];

export function TravellerStories() {
  const [index, setIndex] = useState(0);
  return <section className="section container home-reviews" aria-labelledby="home-reviews-heading">
    <div className="home-centered-heading"><span className="eyebrow">THE PEOPLE MAKE THE JOURNEY</span><h2 id="home-reviews-heading">A trip ends. <span>The stories don’t.</span></h2><p>Little moments, lasting memories. Sample traveller stories.</p></div>
    <div className="home-review-grid" aria-live="polite">{reviews.map((_, i) => {
      const item = reviews[(i + index) % reviews.length];
      return <article className="home-review" key={item.name}><div className="home-review-person"><span className="avatar">{item.initials}</span><span><strong>{item.name}</strong><small>{item.trip} · Sample story</small></span><Quote size={29}/></div><div className="home-review-stars" aria-label="Illustrative five star review">{[0, 1, 2, 3, 4].map(star => <Star size={15} fill="currentColor" key={star}/>)}</div><blockquote>“{item.text}”</blockquote><Link href={`/destinations/${item.image}`} className="home-review-trip"><span className="home-review-thumb"><Image src={homePhoto(`review:${item.image}`)} alt="" fill sizes="72px"/></span><span>{item.label}<small>Explore the destination</small></span><Compass size={20}/></Link></article>;
    })}</div>
    <div className="home-section-controls"><button className="icon-button" aria-label="Previous traveller stories" onClick={() => setIndex((index + 2) % 3)}><ChevronLeft size={20}/></button><button className="icon-button" aria-label="Next traveller stories" onClick={() => setIndex((index + 1) % 3)}><ChevronRight size={20}/></button></div>
  </section>;
}

const postcards = [
  { image: 'adventure', place: 'The Himalayas', caption: 'Take the long way.', slug: 'uttarakhand' },
  { image: 'bali', place: 'Bali', caption: 'Stay a little longer.', slug: 'bali' },
  { image: 'community', place: 'Himachal', caption: 'Find your people.', slug: 'himachal' },
  { image: 'ladakh', place: 'Ladakh', caption: 'Make it a memory.', slug: 'ladakh' },
  { image: 'kashmir', place: 'Kashmir', caption: 'Leave the everyday behind.', slug: 'kashmir' },
];

export function TravelPostcards() {
  const [index, setIndex] = useState(2);
  const selected = postcards[index];
  return <section className="home-postcards-wrap"><div className="section container home-postcards" aria-labelledby="home-postcards-heading">
    <div className="home-centered-heading"><span className="eyebrow">GOOD PLACES. EVEN BETTER COMPANY.</span><h2 id="home-postcards-heading">Postcards <span>from the road.</span></h2><p>A glimpse of the moments we travel for.</p></div>
    <div className="home-postcard-stage" aria-roledescription="carousel" aria-label="Illustrative travel postcards">
      {[-2, -1, 1, 2].map(slot => {
        const next = (index + slot + postcards.length) % postcards.length;
        const card = postcards[next];
        return <button className={`home-postcard-side postcard-slot-${slot}`} key={slot} aria-label={`Show ${card.place} postcard`} onClick={() => setIndex(next)}><Image src={homePhoto(`postcard:${card.slug}`)} alt="" fill sizes="(max-width: 700px) 35vw, 30vw"/></button>;
      })}
      <Link href={`/destinations/${selected.slug}`} className="home-postcard-front" aria-label={`Explore ${selected.place}`}><Image key={selected.image} src={homePhoto(`postcard:${selected.slug}`)} alt={`${selected.place} illustrative travel inspiration`} fill sizes="(max-width: 700px) 78vw, 55vw"/><span className="home-postcard-kicker"><Compass size={16}/> TRIPPYBABA POSTCARDS</span><span className="home-postcard-caption"><small>{selected.place}</small><strong>{selected.caption}</strong><span>Explore the destination</span></span></Link>
    </div>
    <div className="home-postcard-navigation"><button className="icon-button" aria-label="Previous travel postcard" onClick={() => setIndex((index + 4) % 5)}><ChevronLeft size={19}/></button><span role="status" aria-live="polite">{selected.place}<small>{index + 1} / {postcards.length}</small></span><button className="icon-button" aria-label="Next travel postcard" onClick={() => setIndex((index + 1) % 5)}><ChevronRight size={19}/></button></div>
    <p className="home-gallery-note">#FindYourTrippySide <span>Illustrative community gallery</span></p>
  </div></section>;
}

export function TravelJournal() {
  const blogs = useBlogs();

  const featured = blogs.find(blog => blog.slug === 'a-slower-side-of-kashmir') || blogs[0];
  if (!featured) return null;
  return <section className="section container home-journal" aria-labelledby="home-journal-heading"><div className="home-centered-heading"><span className="eyebrow">A LITTLE FUEL FOR YOUR WANDERLUST</span><h2 id="home-journal-heading">Stories <span>for the road.</span></h2><p>Fresh perspectives, thoughtful tips and reasons to pack that bag.</p></div><div className="home-journal-layout"><div className="home-journal-list">{blogs.filter(blog => blog.slug !== featured.slug).map(blog => <article className="home-journal-small" key={blog.slug}><Link href={`/blogs/${blog.slug}`} className="home-journal-thumbnail"><Image src={homePhoto(`journal:${blog.slug === 'your-first-group-trip' ? 'adventure' : blog.slug === 'bali-beyond-the-beaches' ? 'bali' : 'himachal'}`)} alt={blog.title} fill sizes="(max-width: 700px) 30vw, 18vw"/></Link><div><div className="blog-meta"><span>{blog.category}</span><span>{blog.readTime}</span></div><h3><Link href={`/blogs/${blog.slug}`}>{blog.title}</Link></h3><p>{blog.excerpt}</p><Link className="text-link" href={`/blogs/${blog.slug}`}>Read the story</Link></div></article>)}<Link href="/blogs" className="home-journal-all"><Compass size={25}/><span>Every great trip starts with a little curiosity.<strong>Explore the travel journal</strong></span></Link></div><article className="home-journal-feature"><Link href={`/blogs/${featured.slug}`} className="home-journal-cover"><Image src={homePhoto('journal:kashmir')} alt={featured.title} fill sizes="(max-width: 700px) 90vw, 48vw"/><span>THE SLOW TRAVEL EDIT</span></Link><div className="home-journal-feature-copy"><div className="blog-meta"><span>{featured.category}</span><span>{featured.readTime}</span></div><h3><Link href={`/blogs/${featured.slug}`}>{featured.title}</Link></h3><p>{featured.excerpt}</p><Link href={`/blogs/${featured.slug}`} className="text-link">Read the story</Link></div></article></div></section>;
}

export function TravelLetter() {
  const [subscribed, setSubscribed] = useState(false);
  return <section id="newsletter" className="container home-letter" aria-labelledby="home-letter-heading"><JourneyLines/><div className="home-letter-copy"><span className="eyebrow"><Mail size={16}/> A LITTLE WANDERLUST IN YOUR INBOX</span><h2 id="home-letter-heading">The next story<br/>could be <em>yours.</em></h2><p>New places. Fresh inspiration. A reason to take the scenic route.</p><form onSubmit={event => { event.preventDefault(); setSubscribed(true); }}><label className="sr-only" htmlFor="home-letter-email">Your email address</label><input id="home-letter-email" type="email" placeholder="Your email address" required autoComplete="email" aria-describedby="home-letter-status"/><button className="btn btn-primary" type="submit"><span>Count me in</span><Send size={16}/></button></form><p className="home-letter-note" id="home-letter-status" role="status">{subscribed ? 'You’ve tried the demo signup. No email has been sent or saved.' : 'Demo signup · No emails are sent or saved.'}</p></div><div className="home-letter-art" aria-hidden="true"><Image className="home-letter-illustration" src="/images/creative/home-explorer-kit.webp" alt="" fill sizes="(max-width: 700px) 90vw, 48vw"/></div></section>;
}
