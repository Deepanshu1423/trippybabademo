'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Wallet, Map, SlidersHorizontal, Headphones, Mountain, Users, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { HeroSlider } from './hero-slider';
import { CategoryRibbon, SeasonalCampaign, BudgetCampaign, CustomizedCollection } from './discovery-sections';
import { TripShowcase } from './trip-showcase';
import { Reveal, TiltCard } from '@/components/ui/motion';
import { SectionHeading } from '@/components/ui/section-heading';
import { FAQAccordion } from '@/components/ui/faq-accordion';
import { blogs } from '@/data/content';
const benefits = [
  { icon: Wallet, title: 'Big experiences. Fair prices.', text: 'More of what makes a trip memorable, with a budget that makes sense.' },
  { icon: Map, title: 'Every detail, thought through.', text: 'Thoughtful routes, local moments and just enough room for the unexpected.' },
  { icon: SlidersHorizontal, title: 'Your trip. Your rhythm.', text: 'A group adventure or a private escape — find a travel style that feels like you.' },
  { icon: Headphones, title: 'A little help along the way.', text: 'A travel support approach built around the questions that matter to you.' },
  { icon: Mountain, title: 'Beyond the usual.', text: 'Quiet trails, little-known corners and places that stay with you.' },
  { icon: Users, title: 'Strangers to travel buddies.', text: 'Shared sunsets and good conversations. That’s the beauty of going together.' },
];
const reviews = [
  { name: 'Aarav M.', trip: 'A mountain escape · Sample review', text: 'The kind of trip where you forget to check your phone. Mountain mornings, new friends and so many little moments I’d love to relive.', initials: 'AM' },
  { name: 'Riya S.', trip: 'An island adventure · Sample review', text: 'A little adventure, a little downtime and a lot of beautiful views. This is exactly how I imagine my next island escape.', initials: 'RS' },
  { name: 'Kabir P.', trip: 'A group getaway · Sample review', text: 'Came for the landscapes, stayed for the conversations. A road trip with the right people makes every stop feel special.', initials: 'KP' },
];
export function HomePage() {
  const [review, setReview] = useState(0);
  return <div className="screenshot-home"><HeroSlider/><CategoryRibbon/><TripShowcase mode="seasonal"/><SeasonalCampaign/><TripShowcase mode="upcoming"/><TripShowcase mode="bestsellers"/><BudgetCampaign/><CustomizedCollection/>
    <Reveal><section className="section container why-section"><SectionHeading eyebrow="A LITTLE MORE HEART IN EVERY JOURNEY" title="Why go the" accent="TrippyBaba way?" description="Because how you travel matters just as much as where you go."/><div className="benefits-grid">{benefits.map(({ icon: Icon, title, text }) => <TiltCard className="benefit" key={title}><div className="benefit-icon"><Icon size={25}/></div><h3>{title}</h3><p>{text}</p></TiltCard>)}</div></section></Reveal>
    <div className="community-section"><Reveal><section className="section container"><div className="community-top"><SectionHeading eyebrow="GOOD PLACES. EVEN BETTER COMPANY." title="A trip ends." accent="The stories don’t." description="A glimpse of the moments we travel for. Illustrative community gallery."/><span className="community-hashtag">#FindYourTrippySide</span></div><div className="community-gallery">{['adventure', 'community', 'bali', 'ladakh'].map((photo, i) => <TiltCard key={photo} className={`gallery-photo gallery-photo-${i}`}><Image src={`/images/destinations/${photo}.jpg`} alt={['Mountain hiking inspiration', 'Friends sharing a moment', 'Island travel inspiration', 'Mountain road trip inspiration'][i]} fill sizes="(max-width: 600px) 45vw, 25vw"/><span>{['take the long way', 'find your people', 'stay a little longer', 'make it a memory'][i]}</span></TiltCard>)}</div><div className="testimonial"><div className="testimonial-heading"><Quote size={34}/><h3>The little things<br/>that stay with you.</h3><span className="sample-label">Fictional reviews · Layout demo</span></div><div className="testimonial-quote" aria-live="polite"><p>“{reviews[review].text}”</p><div className="review-person"><span className="avatar">{reviews[review].initials}</span><span><strong>{reviews[review].name}</strong><small>{reviews[review].trip}</small></span></div></div><div className="carousel-buttons"><button className="icon-button" aria-label="Previous sample review" onClick={() => setReview((review + reviews.length - 1) % reviews.length)}><ChevronLeft size={18}/></button><button className="icon-button" aria-label="Next sample review" onClick={() => setReview((review + 1) % reviews.length)}><ChevronRight size={18}/></button></div></div></section></Reveal></div>
    <Reveal><section className="section container"><SectionHeading eyebrow="FUEL FOR YOUR WANDERLUST" title="A little inspiration" accent="for the road." description="Travel stories, thoughtful tips and reasons to pack that bag." href="/blogs" linkText="Read the journal"/><div className="blog-grid">{blogs.map(blog => <TiltCard className="blog-card" key={blog.slug}><Link className="blog-image" href={`/blogs/${blog.slug}`}><Image src={blog.image} alt={blog.title} fill sizes="(max-width: 650px) 90vw, 30vw"/></Link><div className="blog-meta"><span>{blog.category}</span><span>{blog.readTime}</span></div><h3><Link href={`/blogs/${blog.slug}`}>{blog.title}</Link></h3><p>{blog.excerpt}</p><Link className="text-link" href={`/blogs/${blog.slug}`}>Read the story</Link></TiltCard>)}</div></section></Reveal>
    <Reveal><section className="section container faq-section"><div><span className="eyebrow">A FEW THINGS YOU MIGHT BE WONDERING</span><h2>Good questions.<br/><span>Honest answers.</span></h2><p>Still have something on your mind?<br/>We’re here to help you figure it out.</p><Link className="btn btn-outline" href="/contact">Let’s talk travel</Link></div><FAQAccordion/></section></Reveal>
  </div>;
}
