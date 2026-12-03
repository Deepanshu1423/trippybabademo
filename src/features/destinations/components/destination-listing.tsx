'use client';
import { useDestinations } from '@/features/destinations/hooks/use-destinations';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';

import { DestinationCard } from './destination-card';
import { Search } from 'lucide-react';
export function DestinationListing() {
  const destinations = useDestinations();

  const params = useSearchParams();
  const [region, setRegion] = useState(params.get('region') || 'all');
  const [query, setQuery] = useState('');
  const results = destinations.filter(d => (region === 'all' || d.region === region) && d.name.toLowerCase().includes(query.toLowerCase().trim()));
  return <section className="section container"><div className="destination-toolbar"><div className="pill-tabs" role="tablist" aria-label="Destination regions">{[['all','Everywhere'],['domestic','Explore India'],['international','Explore the world']].map(([value,label]) => <button role="tab" aria-selected={region === value} className={region === value ? 'active' : ''} key={value} onClick={() => setRegion(value)}>{label}</button>)}</div><label className="input-icon"><Search size={17}/><input aria-label="Find a destination" placeholder="Find your happy place…" value={query} onChange={e => setQuery(e.target.value)}/></label></div><div className="destinations-grid">{results.map((d,i) => <DestinationCard destination={d} index={i} key={d.slug}/>)}</div>{!results.length && <div className="empty-state"><h2>A new place to discover?</h2><p>We don’t have that destination in this demo yet. Try a different search.</p><button className="btn btn-outline" onClick={() => { setQuery(''); setRegion('all'); }}>See all destinations</button></div>}</section>;
}
