'use client';
import { categories, months } from '@/config/travel';
import { useDestinations } from '@/features/destinations/hooks/use-destinations';
import { Search, RotateCcw } from 'lucide-react';
import { useId } from 'react';


import type { Filters } from '@/features/packages/utils/filters';
import { currency } from '@/lib/utils';
export function FilterPanel({ filters, onChange, onClear, lockedRegion = false }: { filters: Filters; onChange: (key: keyof Filters, value: string | number) => void; onClear: () => void; lockedRegion?: boolean }) {
  const destinations = useDestinations();

  const filterId = useId();
  return <div className="filter-panel"><div className="filter-title"><h2>Make it your trip</h2><button onClick={onClear} className="text-link"><RotateCcw size={13}/> Reset</button></div><label className="filter-field">Destination<div className="input-icon"><Search size={16}/><input placeholder="Search a place…" list={`${filterId}-destinations`} value={filters.destination} onChange={e => onChange('destination', e.target.value)}/><datalist id={`${filterId}-destinations`}>{destinations.map(d => <option key={d.slug} value={d.name}/>)}</datalist></div></label>{!lockedRegion && <fieldset className="filter-group"><legend>Your world of choice</legend>{[['', 'Anywhere'], ['domestic', 'Within India'], ['international', 'International']].map(([value, label]) => <label className="radio-label" key={value}><input type="radio" name={`${filterId}-region`} checked={filters.region === value} onChange={() => onChange('region', value)}/>{label}</label>)}</fieldset>}<label className="filter-field">Budget per person <strong>{currency(filters.maxPrice)}</strong><input type="range" min="5000" max="60000" step="1000" value={filters.maxPrice} onChange={e => onChange('maxPrice', Number(e.target.value))}/><span className="range-labels"><span>₹5,000</span><span>₹60,000</span></span></label><label className="filter-field">Travel month<select value={filters.month} onChange={e => onChange('month', e.target.value)}><option value="">Any time is a good time</option>{months.map(m => <option key={m}>{m}</option>)}</select></label><label className="filter-field">Time for an escape<select value={filters.duration} onChange={e => onChange('duration', e.target.value)}><option value="">Any duration</option><option value="short">A short break · 1–4 days</option><option value="medium">A little longer · 5–6 days</option><option value="long">A proper adventure · 7+ days</option></select></label><label className="filter-field">Your travel mood<select value={filters.category} onChange={e => onChange('category', e.target.value)}><option value="">All adventures</option>{categories.map(c => <option key={c.name}>{c.name}</option>)}</select></label><div className="filter-help"><strong>Can’t quite find your thing?</strong><p>Try a custom itinerary, built around you.</p><a className="text-link" href="/customized-trips">Make it personal</a></div></div>;
}
