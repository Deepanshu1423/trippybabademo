'use client';
import { usePackages } from '@/features/packages/hooks/use-packages';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { SlidersHorizontal, X, Compass, Heart } from 'lucide-react';


import { filterPackages, defaultFilters, type Filters } from '@/features/packages/utils/filters';
import { FilterPanel } from './filter-panel';
import { PackageCard } from './package-card';
import { MobileCardDeck, useMobileLayout } from '@/components/ui/mobile-card-deck';
import { useApp } from '@/components/layout/providers';
import Link from 'next/link';
export function PackageListing({ region = '', savedOnly = false }: { region?: string; savedOnly?: boolean }) {
  const { packages, holidayPackages } = usePackages();

  const mobile = useMobileLayout();
  const [deckIndex, setDeckIndex] = useState(0);
  const params = useSearchParams();
  const router = useRouter(), pathname = usePathname();
  const filters: Filters = { ...defaultFilters, destination: params.get('destination') || '', region: region || params.get('region') || '', month: params.get('month') || '', category: params.get('category') || '', maxPrice: Math.min(60000, Math.max(5000, Number(params.get('maxPrice')) || 60000)), duration: params.get('duration') || '', sort: params.get('sort') || 'recommended' };
  const [visible, setVisible] = useState(9);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const { wishlist } = useApp();
  useEffect(() => { setVisible(9); setDeckIndex(0); }, [params]);
  useEffect(() => { if (drawerOpen) { dialog.current?.showModal(); const previous = document.body.style.overflow; document.body.style.overflow = 'hidden'; return () => { document.body.style.overflow = previous; }; } dialog.current?.close(); }, [drawerOpen]);
  const results = filterPackages(savedOnly ? [...packages, ...holidayPackages].filter(p => wishlist.includes(p.id)) : packages, filters);
  function change(key: keyof Filters, value: string | number) { const next = new URLSearchParams(params.toString()); if (value === '' || value === defaultFilters[key]) next.delete(key); else next.set(key, String(value)); router.replace(`${pathname}${next.size ? `?${next}` : ''}`, { scroll: false }); }
  function clear() { router.replace(pathname, { scroll: false }); }
  const active = Object.entries(filters).filter(([key, value]) => key !== 'sort' && !(region && key === 'region') && value !== defaultFilters[key as keyof Filters]);
  return <div className="container listing-layout"><aside className="desktop-filters"><FilterPanel filters={filters} onChange={change} onClear={clear} lockedRegion={!!region}/></aside><section className="listing-results"><div className="listing-toolbar"><div><span className="eyebrow">YOUR NEXT STORY IS IN HERE</span><p><strong>{results.length} {results.length === 1 ? 'adventure' : 'adventures'}</strong> to choose from</p></div><div className="listing-tools"><button className="btn btn-outline mobile-filter-button" onClick={() => setDrawerOpen(true)}><SlidersHorizontal size={16}/> Filters</button><label className="sort-select"><span className="sr-only">Sort packages</span><select aria-label="Sort packages" value={filters.sort} onChange={e => change('sort', e.target.value)}><option value="recommended">Our recommendations</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option></select></label></div></div>{active.length > 0 && <div className="filter-chips">{active.map(([key, value]) => <button key={key} onClick={() => change(key as keyof Filters, defaultFilters[key as keyof Filters])}>{key === 'maxPrice' ? `Under ₹${value}` : String(value)}<X size={12}/></button>)}<button className="clear-chip" onClick={clear}>Clear all</button></div>}<div className="package-grid">{mobile ? <MobileCardDeck variant="package" label="packages" index={deckIndex} onIndexChange={setDeckIndex} items={results.slice(0, visible).map(trip => ({ id: trip.id, content: <PackageCard trip={trip}/> }))}/> : results.slice(0, visible).map(trip => <PackageCard key={trip.id} trip={trip}/>)}</div>{!results.length && <div className="empty-state">{savedOnly ? <Heart size={45}/> : <Compass size={45}/>}<h2>{savedOnly && !wishlist.length ? 'A little room for your travel dreams.' : 'The right trip is still out there.'}</h2><p>{savedOnly && !wishlist.length ? 'Tap the heart on a package to save it here for later.' : 'Try another destination, a bigger budget or fewer filters.'}</p>{savedOnly && !wishlist.length ? <Link className="btn btn-primary" href="/packages">Find an adventure</Link> : <button className="btn btn-primary" onClick={clear}>Clear filters</button>}</div>}{results.length > visible && <button className="btn btn-outline load-more" onClick={() => setVisible(visible + 9)}>A few more adventures ({results.length - visible})</button>}<p className="demo-caption">All prices, routes and availability are sample data. Final inclusions and applicable taxes require confirmation.</p></section><dialog ref={dialog} className="filter-drawer" aria-label="Package filters" onCancel={() => setDrawerOpen(false)}><div className="drawer-head"><h2>Find your escape</h2><button className="icon-button" aria-label="Close filters" onClick={() => setDrawerOpen(false)}><X/></button></div>{drawerOpen && <FilterPanel filters={filters} onChange={change} onClear={clear} lockedRegion={!!region}/>}<button className="btn btn-primary full-width" onClick={() => setDrawerOpen(false)}>Show {results.length} adventures</button></dialog></div>;
}
