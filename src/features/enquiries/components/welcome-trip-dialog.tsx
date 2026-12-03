'use client';
import { categories } from '@/config/travel';
import { useDestinations } from '@/features/destinations/hooks/use-destinations';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { CheckCircle2, X } from 'lucide-react';

import { welcomeSchema } from '../schemas/welcome-schema';
import type { TripInterest as Values } from '../types';
import { submitTripInterest } from '../services/enquiry-service';

const welcomeKey = 'trippybaba-welcome-seen';

function rememberVisit() {
  try { localStorage.setItem(welcomeKey, 'true'); } catch { /* Still works for this visit when storage is unavailable. */ }
}

function WelcomeForm({ onClose }: { onClose: () => void }) {
  const destinations = useDestinations();

  const [submitted, setSubmitted] = useState(false);
  const [demo, setDemo] = useState(true);
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm<Values>({
    resolver: zodResolver(welcomeSchema),
    defaultValues: { fullName: '', email: '', countryCode: '+91', mobile: '', category: '', destination: '', updates: true },
  });
  const error = (key: keyof Values) => errors[key] && <span className="welcome-error" id={`welcome-error-${key}`} role="alert">{errors[key]?.message}</span>;
  const a11y = (key: keyof Values) => ({ 'aria-invalid': !!errors[key], 'aria-describedby': errors[key] ? `welcome-error-${key}` : undefined });

  if (submitted) return <div className="welcome-success" role="status"><CheckCircle2 size={48}/><h3>Your next adventure starts here.</h3><p>{demo ? 'Your demo trip plan is ready to explore. No enquiry has been sent or personal details saved.' : 'Your travel preferences have been received. Explore a few ideas while the team reviews your enquiry.'}</p><Link href="/packages" className="btn btn-primary" onClick={onClose}>Explore trips</Link></div>;

  return <form className="welcome-form" noValidate onSubmit={handleSubmit(async values => {
    try { const result = await submitTripInterest(values); setDemo(result.mode === 'demo'); setSubmitted(true); }
    catch { setError('root', { message: 'We could not submit your travel preferences. Please try again.' }); }
  })}>
    {errors.root && <p className="welcome-error" role="alert">{errors.root.message}</p>}
    <div className="welcome-field"><label className="sr-only" htmlFor="welcome-name">Full name (required)</label><input id="welcome-name" autoComplete="name" placeholder="Full Name *" {...register('fullName')} {...a11y('fullName')} required/>{error('fullName')}</div>
    <div className="welcome-contact-row">
      <div className="welcome-field"><label className="sr-only" htmlFor="welcome-email">Email</label><input id="welcome-email" type="email" autoComplete="email" placeholder="Email" {...register('email')} {...a11y('email')}/>{error('email')}</div>
      <div className="welcome-field"><div className="welcome-phone">
        <label className="sr-only" htmlFor="welcome-country">Country calling code</label><select id="welcome-country" autoComplete="tel-country-code" {...register('countryCode')}><option value="+91">🇮🇳 +91</option><option value="+1">🇺🇸 +1</option><option value="+44">🇬🇧 +44</option><option value="+971">🇦🇪 +971</option><option value="+61">🇦🇺 +61</option><option value="+65">🇸🇬 +65</option></select>
        <label className="sr-only" htmlFor="welcome-mobile">Mobile number (required)</label><input id="welcome-mobile" type="tel" inputMode="tel" autoComplete="tel-national" placeholder="Mobile number *" {...register('mobile')} {...a11y('mobile')} required/>
      </div>{error('mobile')}</div>
    </div>
    <div className="welcome-field welcome-select"><label htmlFor="welcome-category">What kind of trip do you prefer? <span>*</span></label><select id="welcome-category" {...register('category')} {...a11y('category')} required><option value="">Select a category</option>{categories.map(category => <option key={category.name}>{category.name}</option>)}<option>Customised Trip</option></select>{error('category')}</div>
    <div className="welcome-field welcome-select"><label htmlFor="welcome-destination">Where do you want to go?</label><select id="welcome-destination" {...register('destination')}><option value="">Select a location</option>{destinations.map(destination => <option key={destination.slug}>{destination.name}</option>)}</select></div>
    <label className="welcome-updates"><input type="checkbox" {...register('updates')}/><span>Keep me updated with offers, trips, and travel inspiration via email, SMS, and WhatsApp.</span></label>
    <div className="welcome-submit"><button className="btn btn-primary" type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>Let’s Trippy</button></div>
  </form>;
}

export function WelcomeTripDialog({ suppressed }: { suppressed: boolean }) {
  const [open, setOpen] = useState(false);
  const [eligible, setEligible] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const seen = useRef(false);

  useEffect(() => {
    if (suppressed) { seen.current = true; rememberVisit(); setOpen(false); setEligible(false); return; }
    if (seen.current) return;
    try { if (localStorage.getItem(welcomeKey)) return; } catch {}
    setEligible(true);
    const timer = window.setTimeout(() => {
      try { if (localStorage.getItem(welcomeKey)) { setEligible(false); return; } } catch {}
      // Leave an enquiry, navigation drawer, or filter the visitor opened undisturbed.
      if (document.querySelector('dialog[open]')) return;
      seen.current = true;
      rememberVisit();
      setOpen(true);
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [suppressed]);

  useEffect(() => {
    if (!open) { dialog.current?.close(); return; }
    const previousFocus = document.activeElement;
    dialog.current?.showModal();
    closeButton.current?.focus({ preventScroll: true });
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement && previousFocus !== document.body) previousFocus.focus({ preventScroll: true });
    };
  }, [open]);

  const close = () => { setOpen(false); setEligible(false); };
  return <dialog ref={dialog} className="welcome-dialog" aria-labelledby="welcome-title" onCancel={close} onClick={event => { if (event.target === event.currentTarget) close(); }}>
    {eligible && <div className="welcome-layout">
      <div className="welcome-artwork">
        <Image src="/images/creative/welcome-winter.webp" alt="Original winter travel artwork of a backpacker, snow-covered Himalayan peaks and a hilltop monastery" fill loading="eager" quality={95} sizes="(max-width: 700px) 100vw, 560px"/>
        <div className="welcome-artwork-copy"><span>TRIPPY BABA</span><h2>WINTER &amp;<br/>NEW YEAR</h2><strong>TRIPS &amp; TREKS</strong><p>Big adventures. Unforgettable beginnings.</p></div>
        <Link href="/christmas-new-year" className="welcome-artwork-link" onClick={close}>Explore winter trips</Link>
      </div>
      <div className="welcome-panel">
        <header className="welcome-heading"><h2 id="welcome-title">Plan Your Next Trip</h2><button ref={closeButton} type="button" aria-label="Close trip planner" onClick={close}><X size={24}/></button></header>
        <WelcomeForm onClose={close}/>
      </div>
    </div>}
  </dialog>;
}
