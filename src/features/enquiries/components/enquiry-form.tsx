'use client';
import { useDestinations } from '@/features/destinations/hooks/use-destinations';
import { useId, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { CheckCircle2, ShieldCheck } from 'lucide-react';

import { enquirySchema } from '../schemas/enquiry-schema';
import type { Enquiry as Values } from '../types';
import { submitEnquiry } from '../services/enquiry-service';
export function EnquiryForm({ packageName = '', compact = false }: { packageName?: string; compact?: boolean }) {
  const destinations = useDestinations();

  const formId = useId();
  const [success, setSuccess] = useState(false);
  const [demo, setDemo] = useState(true);
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset, setError } = useForm<Values>({ resolver: zodResolver(enquirySchema), defaultValues: { fullName: '', mobile: '', email: '', destination: packageName, date: '', travellers: '2', budget: '', requirements: '' } });
  if (success) return <div className="form-success" role="status"><CheckCircle2 size={52}/><h3>Your adventure is taking shape!</h3><p>{demo ? 'Demo enquiry completed. Your details have not been sent or stored, and no booking has been made.' : 'Your enquiry has been received. The travel team will help you with the next steps.'}</p><button className="btn btn-primary" onClick={() => { reset(); setSuccess(false); }}>Plan another adventure</button></div>;
  const error = (key: keyof Values) => errors[key] && <span id={`${formId}-error-${key}`} className="field-error" role="alert">{errors[key]?.message}</span>;
  const props = (key: keyof Values) => ({ 'aria-invalid': !!errors[key], 'aria-describedby': errors[key] ? `${formId}-error-${key}` : undefined });
  return <form noValidate className={`enquiry-form ${compact ? 'compact' : ''}`} onSubmit={handleSubmit(async values => {
    try { const result = await submitEnquiry(values); setDemo(result.mode === 'demo'); setSuccess(true); }
    catch { setError('root', { message: 'We could not submit your enquiry. Please try again.' }); }
  })}>
    {errors.root && <p className="field-error" role="alert">{errors.root.message}</p>}
    {packageName && <div className="package-context">Your selected trip <strong>{packageName}</strong></div>}
    <div className="form-grid">
      <label>Full name <span>*</span><input autoComplete="name" placeholder="Your full name" {...register('fullName')} {...props('fullName')}/>{error('fullName')}</label>
      <label>Mobile number <span>*</span><input type="tel" autoComplete="tel" placeholder="Your mobile number" {...register('mobile')} {...props('mobile')}/>{error('mobile')}</label>
      <label className="field-full">Email address <span>*</span><input type="email" autoComplete="email" placeholder="you@example.com" {...register('email')} {...props('email')}/>{error('email')}</label>
      <label>Destination <span>*</span><input list={`${formId}-destinations`} placeholder="Where to?" {...register('destination')} {...props('destination')}/><datalist id={`${formId}-destinations`}>{destinations.map(d => <option key={d.slug} value={d.name}/>)}</datalist>{error('destination')}</label>
      <label>Preferred travel date <span>*</span><input type="date" min={new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' })} {...register('date')} {...props('date')}/>{error('date')}</label>
      <label>Travellers <span>*</span><input type="number" min="1" max="50" {...register('travellers')} {...props('travellers')}/>{error('travellers')}</label>
      <label>Budget per person <span>*</span><select {...register('budget')} {...props('budget')}><option value="">Select your budget</option><option>Under ₹15,000</option><option>₹15,000–₹30,000</option><option>₹30,000–₹50,000</option><option>₹50,000 and above</option></select>{error('budget')}</label>
      <label className="field-full">Anything else on your mind?<textarea rows={3} placeholder="Your travel style, special requests, or a little wish list…" {...register('requirements')} {...props('requirements')}/>{error('requirements')}</label>
    </div>
    <button className="btn btn-primary full-width" disabled={isSubmitting} aria-busy={isSubmitting} type="submit">{isSubmitting ? 'Submitting…' : 'Get my personalised plan'}</button>
    <p className="form-note"><ShieldCheck size={15}/> Frontend demo. No real enquiry is sent.</p>
  </form>;
}
