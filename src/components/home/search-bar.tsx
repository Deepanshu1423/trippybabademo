'use client';
import { categories, months } from '@/config/travel';
import { useDestinations } from '@/features/destinations/hooks/use-destinations';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Search, MapPin, CalendarDays, Compass, ChevronDown } from 'lucide-react';


export function SearchBar() {
  const destinations = useDestinations();

  const router = useRouter();
  const [destination, setDestination] = useState(''), [month, setMonth] = useState(''), [category, setCategory] = useState('');
  return <div className="search-wrap container"><div className="search-intro"><Compass size={17}/><span>Good trips start with a little curiosity.</span></div><form className="search-bar" onSubmit={event => { event.preventDefault(); const params = new URLSearchParams(); if (destination) params.set('destination', destination); if (month) params.set('month', month); if (category) params.set('category', category); router.push(`/packages?${params}`); }}><label><MapPin size={22}/><span><strong>Where to?</strong><select aria-label="Destination" value={destination} onChange={e => setDestination(e.target.value)}><option value="">Choose your destination</option>{destinations.map(d => <option value={d.slug} key={d.slug}>{d.name}</option>)}</select></span><ChevronDown size={16}/></label><label><CalendarDays size={22}/><span><strong>When?</strong><select aria-label="Travel month" value={month} onChange={e => setMonth(e.target.value)}><option value="">Pick a month</option>{months.map(m => <option key={m}>{m}</option>)}</select></span><ChevronDown size={16}/></label><label><Compass size={22}/><span><strong>Your travel style</strong><select aria-label="Trip category" value={category} onChange={e => setCategory(e.target.value)}><option value="">Every kind of adventure</option>{categories.map(c => <option key={c.name}>{c.name}</option>)}</select></span><ChevronDown size={16}/></label><button type="submit" className="btn btn-primary"><Search size={18}/> Find My Trip</button></form></div>;
}
