import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Compass } from 'lucide-react';
import { destinations } from '@/data/destinations';
import { packages } from '@/data/packages';
import { PackageCard } from '@/components/packages/package-card';
import { Reveal } from '@/components/ui/motion';
export function generateStaticParams() { return destinations.map(d => ({ slug: d.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const d = destinations.find(d => d.slug === slug); return { title: d ? `Discover ${d.name}` : 'Destination Not Found', description: d?.description }; }
export default async function DestinationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const d = destinations.find(d => d.slug === slug); if (!d) notFound();
  const trips = packages.filter(p => p.destinationSlug === slug);
  return <><section className="destination-hero"><Image src={d.image} alt={d.name} fill priority sizes="100vw"/><div className="promo-overlay"/><div className="container"><div className="breadcrumbs light"><Link href="/">Home</Link><span>/</span><Link href="/destinations">Destinations</Link><span>/</span><span>{d.name}</span></div><Reveal><span className="hero-kicker"><MapPin size={16}/>{d.region === 'domestic' ? 'INCREDIBLE INDIA' : 'A WORLD WAITING FOR YOU'}</span><h1>{d.name}</h1><p>{d.mood}.</p></Reveal></div></section><Reveal><section className="section container destination-intro"><div><span className="eyebrow">YOUR NEXT CHAPTER</span><h2>A little introduction.<br/><span>A lot to fall in love with.</span></h2></div><div><p>{d.description}</p><p className="muted">Choose a curated sample itinerary below, or tell us your dates, budget and travel style for a personalised plan.</p><Link className="text-link" href={`/packages?destination=${d.slug}`}>Browse & filter {d.name} trips</Link></div></section></Reveal><Reveal><section className="section container"><div className="section-heading"><div><span className="eyebrow">FIND YOUR WAY TO {d.name.toUpperCase()}</span><h2>Your kind of <span>{d.region === 'domestic' ? 'escape.' : 'adventure.'}</span></h2></div><span className="muted">{trips.length} curated {trips.length === 1 ? 'trip' : 'trips'}</span></div><div className="package-grid related-packages">{trips.map(p => <PackageCard key={p.id} trip={p}/>)}</div></section></Reveal><div className="container destination-custom"><Compass size={35}/><div><h3>Have a different {d.name} in mind?</h3><p>Let’s build a trip around your wish list.</p></div><Link href="/customized-trips" className="btn btn-primary">Make it personal</Link></div></>;
}
