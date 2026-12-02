'use client';
import Link from 'next/link';
import { HeroSlider } from './hero-slider';
import { CategoryRibbon, SeasonalCampaign, BudgetCampaign, CustomizedCollection, TrekCampaign, BackpackingCampaign } from './discovery-sections';
import { TripShowcase } from './trip-showcase';
import { TravellerStories, WhyTrippyBaba, TravelPostcards, TravelJournal, TravelLetter } from './home-stories';
import { FAQAccordion } from '@/components/ui/faq-accordion';

export function HomePage() {
  return <div className="screenshot-home">
    <HeroSlider/>
    <CategoryRibbon/>
    <TripShowcase mode="seasonal"/>
    <SeasonalCampaign/>
    <TripShowcase mode="upcoming"/>
    <TripShowcase mode="bestsellers"/>
    <BudgetCampaign/>
    <CustomizedCollection/>
    <BackpackingCampaign/>
    <TripShowcase mode="backpacking"/>
    <TrekCampaign/>
    <TripShowcase mode="treks"/>
    <TravellerStories/>
    <WhyTrippyBaba/>
    <TravelPostcards/>
    <TravelJournal/>
    <section className="section container faq-section home-faq" aria-labelledby="home-faq-heading">
      <div className="home-centered-heading"><span className="eyebrow">A FEW THINGS YOU MIGHT BE WONDERING</span><h2 id="home-faq-heading">Good questions. <span>Honest answers.</span></h2><p>A little clarity before your next adventure.</p></div>
      <FAQAccordion/>
      <Link className="text-link" href="/contact">Still curious? Let’s talk travel</Link>
    </section>
    <TravelLetter/>
    <p className="home-media-credit"><a href="/images/home/credits.txt" target="_blank" rel="noreferrer">Photography credits</a> · Illustrative artwork, sample prices and traveller stories</p>
  </div>;
}
