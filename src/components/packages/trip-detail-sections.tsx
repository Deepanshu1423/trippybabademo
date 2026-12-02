'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowRight, Backpack, Camera, Check, ChevronDown, ChevronLeft, ChevronRight, Expand, Info, Play, ShieldCheck, X } from 'lucide-react';
import type { TravelPackage } from '@/types';

type SectionsProps = { trip: TravelPackage; onEnquire: (context?: string) => void };
type ExpandButtonProps = { expanded: boolean; onClick: () => void; controls: string; moreLabel?: string };

function ExpandButton({ expanded, onClick, controls, moreLabel = 'View More' }: ExpandButtonProps) {
  return <button className="td-expand-button" type="button" aria-expanded={expanded} aria-controls={controls} onClick={onClick}>{expanded ? 'View Less' : moreLabel}<ChevronDown size={15} aria-hidden="true"/></button>;
}

function FlightsFromYourCity({ trip, onEnquire }: SectionsProps) {
  return <section className="td-section-card td-flight-section" aria-labelledby="td-flights-title">
    <div className="td-section-heading"><h2 id="td-flights-title">Flights From Your City <Info size={17} aria-hidden="true"/></h2><span className="td-flight-note">Optional flight assistance</span></div>
    <div className="td-flight-grid">{[['Chennai', 'MAA'], ['Mumbai', 'BOM'], ['Bengaluru', 'BLR']].map(([city, code]) => <article className="td-flight-card" key={code}><div><h3>{city} ({code})</h3><span className="td-flight-price">On request</span></div><div><p>{code} <ArrowRight size={11} aria-hidden="true"/> {trip.start}</p><button type="button" onClick={() => onEnquire(`${trip.title} — flight quote from ${city} to ${trip.start}`)}>Request quote <ArrowRight size={13} aria-hidden="true"/></button></div></article>)}</div>
  </section>;
}

const packingItems = [
  ['Photo ID & documents', 'Carry the travel documents required for your route.'],
  ['Comfortable footwear', 'Choose walking shoes suited to the confirmed activities.'],
  ['Weather-appropriate layers', 'Pack for the destination, season and time outdoors.'],
  ['Reusable water bottle', 'Keep a refillable bottle handy on the journey.'],
  ['Sun & weather protection', 'Bring sun protection and a suitable outer layer.'],
  ['Personal essentials', 'Pack personal medication and everyday toiletries.'],
  ['Chargers & power bank', 'Keep the cables and adapters your devices need.'],
  ['A small daypack', 'Carry daily essentials without your main luggage.'],
];

export function TripDetailSections({ trip, onEnquire }: SectionsProps) {
  const [inclusionsExpanded, setInclusionsExpanded] = useState(false);
  const [cancellationExpanded, setCancellationExpanded] = useState(false);
  const [insuranceExpanded, setInsuranceExpanded] = useState(false);
  const [whyExpanded, setWhyExpanded] = useState(false);
  const [allFaqs, setAllFaqs] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [storyExpanded, setStoryExpanded] = useState(false);
  const mountainTrip = ['spiti', 'ladakh', 'himachal', 'uttarakhand', 'kashmir'].includes(trip.destinationSlug);
  const hasMoreInclusions = trip.inclusions.length > 4 || trip.exclusions.length > 4;
  const policyRows = [
    ['Date changes', 'Confirm in quote', 'Policy dependent', 'Policy dependent', 'Policy dependent'],
    ['Cancellation fees', 'Confirm in quote', 'Confirm in quote', 'Confirm in quote', 'Policy dependent'],
    ['Refund timeline', 'Confirm in quote', 'Confirm in quote', 'Confirm in quote', 'Policy dependent'],
    ['Payment schedule', 'Confirm in quote', 'Confirm in quote', 'Confirm in quote', 'As agreed in quote'],
    ['Taxes & deductions', 'Confirm in quote', 'Confirm in quote', 'Confirm in quote', 'Policy dependent'],
  ];
  const insuranceRows = [
    ['Emergency medical expenses', 'Confirm with insurer'], ['Out-patient injury care', 'Confirm with insurer'],
    ['Medical evacuation', 'Confirm with insurer'], ['Repatriation assistance', 'Confirm with insurer'],
    ['Trip interruption', 'Policy dependent'], ['Baggage protection', 'Policy dependent'],
  ];
  const whyItems = [
    ['A trip that fits your style', `Explore ${trip.category.toLowerCase()} and choose the journey that suits you.`],
    ['The route, clearly laid out', 'Compare daily plans, journey times and the places along the way.'],
    ['The details in one place', 'Review sample inclusions, exclusions and departure options before enquiring.'],
    ['Room for your questions', 'Use the trip enquiry to discuss your dates, pace and preferences.'],
    ['A written quote before you book', 'Confirm the final itinerary, availability, price and terms with the organiser.'],
  ];
  const faqs = [
    { question: `Is this ${trip.destination} trip suitable for first-time travellers?`, answer: 'Review the route, daily activities and travel times, then ask the trip planner about the level of experience expected. Suitability depends on the final itinerary and your preferences.' },
    { question: `How physically demanding is this ${trip.destination} trip?`, answer: 'The walking, transfers and other activities vary by departure. Request the final activity details and any participation requirements before deciding whether the trip is right for you.' },
    { question: mountainTrip ? 'How are altitude and route conditions considered during the journey?' : 'How are transfers and local activities arranged?', answer: mountainTrip ? 'Ask the organiser to explain the route, overnight stops, altitude changes and arrangements for unexpected conditions. These details must be confirmed in the final itinerary.' : 'Transfers and activities are included only where stated in the written itinerary. Confirm the pick-up points, timings, transport and any optional activity charges in your quote.' },
    { question: 'What happens if weather or road conditions affect the planned itinerary?', answer: 'The organiser may need to change the route or timings. Ask how changes, additional costs and cancellations would be handled, and confirm the applicable terms before a real booking.' },
    { question: 'Can I enquire about a different departure date?', answer: 'Yes. Include your preferred dates and group size in the trip planning form. This demo keeps the enquiry on this website and does not confirm availability.' },
    { question: 'Are flights and travel insurance included?', answer: 'Check the inclusions and exclusions for your chosen trip. Flights and insurance should be treated as separate unless they are explicitly included in a final written quote.' },
    { question: 'Can I customise the trip for my group?', answer: 'Use the enquiry form to describe the places, pace and accommodation you prefer. Any itinerary changes and their cost need to be agreed with the organiser.' },
    { question: 'How do payments and booking confirmations work?', answer: 'This frontend demo accepts no payments and makes no bookings. Payment schedules, taxes, cancellation fees and refund timelines require confirmation in a final written quote.' },
  ];

  return <div className="td-sections">
    <FlightsFromYourCity trip={trip} onEnquire={onEnquire}/>

    <section id="inclusions" className="td-section-card" aria-labelledby="td-inclusions-title">
      <div className="td-section-heading"><h2 id="td-inclusions-title">Inclusions &amp; Exclusions</h2></div>
      <div id="td-inclusions-content" className={`td-inclusion-grid ${!inclusionsExpanded && hasMoreInclusions ? 'td-content-preview' : ''}`}>
        {[{ title: 'Inclusions', items: trip.inclusions, included: true }, { title: 'Exclusions', items: trip.exclusions, included: false }].map(group => <div className="td-inclusion-column" key={group.title}><h3>{group.title}</h3><ul className={group.included ? 'td-included-list' : 'td-excluded-list'}>{(inclusionsExpanded ? group.items : group.items.slice(0, 4)).map((item, index) => <li key={`${item}-${index}`}><span className="td-list-mark">{group.included ? <Check size={12} aria-hidden="true"/> : <X size={12} aria-hidden="true"/>}</span><span>{item}</span></li>)}</ul></div>)}
      </div>
      {hasMoreInclusions && <ExpandButton expanded={inclusionsExpanded} onClick={() => setInclusionsExpanded(!inclusionsExpanded)} controls="td-inclusions-content"/>}
    </section>

    <section id="cancellation" className="td-section-card" aria-labelledby="td-cancellation-title">
      <div className="td-section-heading"><h2 id="td-cancellation-title">Cancellation Policy</h2><button className="td-terms-button" type="button" aria-expanded={cancellationExpanded} aria-controls="td-cancellation-content" onClick={() => setCancellationExpanded(!cancellationExpanded)}>View policy notes</button></div>
      <div id="td-cancellation-content"><div className="td-table-scroll"><table className="td-policy-table"><caption className="td-sr-only">Illustrative policy checklist. All payment and cancellation terms require a written quote.</caption><thead><tr><th scope="col">Policy details</th><th scope="col">At enquiry</th><th scope="col">On confirmation</th><th scope="col">Before departure</th><th scope="col">After departure</th></tr></thead><tbody>{policyRows.slice(0, cancellationExpanded ? policyRows.length : 3).map(([label, ...cells]) => <tr key={label}><th scope="row">{label}</th>{cells.map((cell, index) => <td key={index}>{cell}</td>)}</tr>)}</tbody></table></div><p className="td-policy-description">Payment schedules, cancellation fees and refund timelines are placeholders. Confirm the applicable terms in your final written quote.</p>{cancellationExpanded && <div className="td-policy-notes"><p>This frontend demo accepts no payments and makes no bookings. No deposit, cancellation charge or refund entitlement is established by the table above.</p><p>Ask for the organiser&apos;s full terms, tax details and policy for itinerary changes before making a real booking.</p><button className="td-inline-enquiry" type="button" onClick={() => onEnquire(`${trip.title} — payment and cancellation terms`)}>Ask about the trip terms <ArrowRight size={14} aria-hidden="true"/></button></div>}</div>
      <ExpandButton expanded={cancellationExpanded} onClick={() => setCancellationExpanded(!cancellationExpanded)} controls="td-cancellation-content"/>
    </section>

    <section id="insurance" className="td-section-card" aria-labelledby="td-insurance-title">
      <div className="td-section-heading"><h2 id="td-insurance-title">Medical Insurance</h2><button className="td-terms-button" type="button" aria-expanded={insuranceExpanded} aria-controls="td-insurance-content" onClick={() => setInsuranceExpanded(!insuranceExpanded)}>View policy notes</button></div>
      <div id="td-insurance-content"><div className="td-insurance-banner"><p><ShieldCheck size={18} aria-hidden="true"/> Benefits and limits depend on the insurance policy you choose.</p><span>Policy dependent</span></div><div className="td-table-scroll"><table className="td-insurance-table"><caption className="td-sr-only">Insurance questions to confirm with your provider. No coverage or insurer is offered by this demo.</caption><thead><tr><th scope="col">Coverage benefit</th><th scope="col">Limit</th></tr></thead><tbody>{insuranceRows.slice(0, insuranceExpanded ? insuranceRows.length : 4).map(([benefit, limit]) => <tr key={benefit}><td>{benefit}</td><td>{limit}</td></tr>)}</tbody><tfoot><tr><th scope="row">Total coverage</th><td>As stated in your policy</td></tr></tfoot></table></div>{insuranceExpanded && <div className="td-policy-notes"><p>No travel insurance or medical coverage is provided by this frontend demo. Insurance is included in a trip only if it is expressly listed in your final written quote.</p><p>Ask your insurer about the destination, planned activities, eligibility, exclusions, excess and claim procedure before selecting a policy.</p></div>}</div>
      <ExpandButton expanded={insuranceExpanded} onClick={() => setInsuranceExpanded(!insuranceExpanded)} controls="td-insurance-content"/>
    </section>

    <section id="packing" className="td-section-card" aria-labelledby="td-packing-title">
      <div className="td-section-heading"><h2 id="td-packing-title">Things To Pack</h2><Backpack size={23} className="td-heading-icon" aria-hidden="true"/></div><div className="td-packing-grid">{packingItems.map(([title, detail]) => <div className="td-packing-item" key={title}><span className="td-packing-check"><Check size={15} aria-hidden="true"/></span><div><h3>{title}</h3><p>{detail}</p></div></div>)}</div><p className="td-packing-note">Your final packing list depends on the season, destination and confirmed itinerary.</p>
    </section>

    <section className="td-section-card" aria-labelledby="td-why-title"><div className="td-section-heading"><h2 id="td-why-title">Why Choose TrippyBaba for Your {trip.destination} Trip</h2></div><div id="td-why-content" className={!whyExpanded ? 'td-content-preview td-why-preview' : undefined}><p className="td-copy-intro">A memorable trip starts with the places you want to see and the way you want to travel.</p><ul className="td-why-list">{whyItems.slice(0, whyExpanded ? whyItems.length : 4).map(([title, detail]) => <li key={title}><strong>{title}:</strong> {detail}</li>)}</ul>{whyExpanded && <p className="td-copy-intro">Explore the sample itinerary, then put your questions together in a personalised enquiry.</p>}</div><ExpandButton expanded={whyExpanded} onClick={() => setWhyExpanded(!whyExpanded)} controls="td-why-content"/></section>

    <section id="faq" className="td-section-card td-faq-section" aria-labelledby="td-faq-title"><div className="td-section-heading"><h2 id="td-faq-title">Frequently Asked Questions</h2></div><div id="td-faq-content" className="td-faq-list">{faqs.slice(0, allFaqs ? faqs.length : 4).map((faq, index) => <div className="td-faq-item" key={faq.question}><h3><button type="button" aria-expanded={openFaq === index} aria-controls={`td-faq-answer-${index}`} onClick={() => setOpenFaq(openFaq === index ? null : index)}>{faq.question}<ChevronDown size={17} aria-hidden="true"/></button></h3><div id={`td-faq-answer-${index}`} hidden={openFaq !== index}><p>{faq.answer}</p></div></div>)}</div><ExpandButton expanded={allFaqs} onClick={() => setAllFaqs(!allFaqs)} controls="td-faq-content"/></section>

    <section className="td-section-card td-destination-story" aria-labelledby="td-story-title"><div className="td-section-heading"><h2 id="td-story-title">Everything You Need to Know About {trip.destination}</h2></div><div id="td-story-content" className={!storyExpanded ? 'td-content-preview' : undefined}><p className="td-story-intro">A new place, a different view, and a few stories to bring home.</p><p>{trip.description}</p>{storyExpanded && <><h3>Make the journey your own</h3><p>From {trip.start} to {trip.end}, this {trip.duration}-day sample journey brings the route and daily plans together. Read the itinerary to see how the travel days and local discoveries fit your pace.</p><h3>A few things to look forward to</h3><ul>{trip.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul><p>Seasonal conditions, activities and accommodation may vary. Confirm the final arrangements and inclusions in a written quote.</p></>}</div><ExpandButton expanded={storyExpanded} onClick={() => setStoryExpanded(!storyExpanded)} controls="td-story-content"/></section>
  </div>;
}

const spitiMemoryVideos = ['63QgJ6gkSuE', '43DuI1YhTcE', 'A4PWpGEA0IA', '6bmx4BsZRfo', '4XCGU6rl9ts'];

export function TripDetailMemories({ trip, images, onOpenGallery }: { trip: TravelPackage; images: string[]; onOpenGallery?: (index: number) => void }) {
  const videos = trip.destinationSlug === 'spiti' ? spitiMemoryVideos : null;
  const photos = videos ? videos.map((_, index) => `/images/package-detail/spiti-video-${index + 1}.webp`) : images.length ? images : trip.images;
  const [active, setActive] = useState(0);
  const [videoIndex, setVideoIndex] = useState<number | null>(null);
  const videoDialog = useRef<HTMLDialogElement>(null);
  const count = photos.length;
  const current = count ? active % count : 0;
  useEffect(() => {
    if (videoIndex === null || !videos) return;
    const dialog = videoDialog.current;
    if (!dialog) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
    };
  }, [videoIndex, videos]);
  if (!count) return null;
  const offsets = count >= 5 ? [-2, -1, 0, 1, 2] : count === 4 ? [-1, 0, 1, 2] : count === 3 ? [-1, 0, 1] : count === 2 ? [0, 1] : [0];
  const move = (step: number) => setActive(previous => (previous + step + count) % count);
  const mediaLabel = videos ? 'video' : 'photo';
  return <section className="td-memories" aria-roledescription="carousel" aria-labelledby="td-memories-title"><div className="td-memories-heading"><span>{videos ? 'VIDEOS' : 'TRAVEL MOMENTS'}</span><h2 id="td-memories-title">Memories for Life</h2><p>A glimpse of {trip.destination}, one frame at a time.</p></div><div className="td-photo-stack">{offsets.map(offset => { const index = (current + offset + count) % count; return <button type="button" key={offset} className={`td-memory-card ${offset === 0 ? 'td-memory-current' : ''}`} style={{ '--td-offset': offset, '--td-distance': Math.abs(offset) } as CSSProperties} aria-label={`${videos ? 'Watch' : onOpenGallery ? 'Open' : 'View'} ${trip.destination} ${mediaLabel} ${index + 1} of ${count}`} onClick={() => videos ? setVideoIndex(index) : onOpenGallery ? onOpenGallery(index) : setActive(index)}><Image src={photos[index]} alt={`${trip.destination} ${videos ? 'travel video thumbnail' : 'travel photography'} ${index + 1}`} fill sizes="(max-width: 700px) 85vw, 730px" quality={85}/>{offset === 0 && <><span className="td-memory-open">{videos ? <Play size={26} fill="currentColor" aria-hidden="true"/> : onOpenGallery ? <Expand size={24} aria-hidden="true"/> : <Camera size={24} aria-hidden="true"/>}</span><span className="td-memory-caption">{trip.destination}<small>{videos ? 'Watch the journey' : 'Explore the photo gallery'}</small></span></>}</button>; })}</div><div className="td-memory-controls"><button className="td-memory-arrow" type="button" aria-label={`Previous travel ${mediaLabel}`} onClick={() => move(-1)} disabled={count === 1}><ChevronLeft size={20} aria-hidden="true"/></button><div className="td-memory-dots">{photos.map((_, index) => <button type="button" key={index} aria-label={`Show travel ${mediaLabel} ${index + 1}`} aria-pressed={current === index} onClick={() => setActive(index)} className={current === index ? 'td-memory-dot-active' : undefined}/>)}</div><button className="td-memory-arrow" type="button" aria-label={`Next travel ${mediaLabel}`} onClick={() => move(1)} disabled={count === 1}><ChevronRight size={20} aria-hidden="true"/></button></div><p className="td-sr-only" aria-live="polite">{videos ? 'Video' : 'Photo'} {current + 1} of {count}: {trip.destination}</p><dialog ref={videoDialog} className="td-video-dialog" aria-labelledby="td-video-dialog-title" onCancel={event => { event.preventDefault(); setVideoIndex(null); }} onClick={event => { if (event.target === event.currentTarget) setVideoIndex(null); }}><div className="td-video-dialog-header"><h3 id="td-video-dialog-title">{trip.destination} travel memories</h3><button type="button" aria-label="Close travel video" onClick={() => setVideoIndex(null)}><X size={23} aria-hidden="true"/></button></div>{videos && videoIndex !== null && <iframe className="td-video-frame" src={`https://www.youtube-nocookie.com/embed/${videos[videoIndex]}?rel=0`} title={`${trip.destination} travel memory video ${videoIndex + 1}`} allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/>}</dialog></section>;
}
