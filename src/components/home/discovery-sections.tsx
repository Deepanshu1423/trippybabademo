'use client';
import { categories } from '@/config/travel';
import Image from 'next/image';
import Link from 'next/link';
import { Snowflake } from 'lucide-react';

import { homePhoto } from '@/lib/home-media';
import { PackageCampaigns } from './package-campaigns';
import { PanoramaCarousel } from './panorama-carousel';

export function CategoryRibbon() {
  return <section className="container travel-ribbon-section" aria-label="Discover travel categories"><div className="travel-ribbon"><Link href="/christmas-new-year" className="ribbon-category ribbon-winter" aria-label="Winter escapes" title="Winter escapes"><div className="ribbon-photo"><Image src={homePhoto('ribbon:winter')} alt="Winter adventures" fill sizes="100px"/><Snowflake size={23}/></div><span>Winter escapes</span></Link>{categories.map(c => <Link className="ribbon-category" aria-label={c.name} title={c.name} key={c.name} href={c.name === 'Honeymoon Packages' ? '/honeymoon-trips' : c.name === 'Customized Tours' ? '/customized-trips' : `/packages?category=${encodeURIComponent(c.name)}`}><div className="ribbon-photo"><Image src={homePhoto(`ribbon:${c.name}`)} alt={c.name} fill sizes="100px"/></div><span>{c.short}</span></Link>)}</div></section>;
}

export function SeasonalCampaign() { return <PanoramaCarousel collection="seasonal"/>; }

export function BudgetCampaign() {
  return <PackageCampaigns/>;
}

export function TrekCampaign() { return <PanoramaCarousel collection="treks"/>; }

export function BackpackingCampaign() { return <PanoramaCarousel collection="backpacking"/>; }

export { CustomizedCollection } from './customized-collection';
