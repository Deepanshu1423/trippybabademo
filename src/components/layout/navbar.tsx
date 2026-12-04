'use client';
import { usePackages } from '@/features/packages/hooks/use-packages';
import { useDestinations } from '@/features/destinations/hooks/use-destinations';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronRight, Menu, X, Heart, Compass, Mountain, Search, Globe2, Backpack, Bike, Footprints, Users, Sparkles, CalendarDays, CalendarRange, Star, Megaphone, Info, BookOpen, Mail, Phone } from 'lucide-react';


import { currency } from '@/lib/utils';
import { useApp } from './providers';
import { ThemeToggle } from './theme-provider';

const navigation = [
  { title: 'Group Trips', href: '/packages?category=Backpacking+Trips', menu: 'group' },
  { title: 'Customized', href: '/customized-trips', menu: 'customized' },
  { title: 'Xmas & New Year', href: '/christmas-new-year', menu: '' },
  { title: 'Trending', href: '/packages', menu: 'trending' },
  { title: 'More', href: '/about', menu: 'more' },
];
const groupCategories = [
  { title: 'Backpacking Trips', subtitle: 'India & beyond, together', icon: Backpack, tone: 'blue', region: 'domestic', href: '/packages?category=Backpacking+Trips' },
  { title: 'Road Trips', subtitle: 'For the scenic route', icon: Bike, tone: 'red', region: 'domestic', href: '/packages?category=Road+Trips' },
  { title: 'Himalayan Treks', subtitle: 'A little closer to the clouds', icon: Footprints, tone: 'green', region: 'domestic', href: '/packages?category=Himalayan+Treks' },
  { title: 'All Girls Trips', subtitle: 'Your people. Your adventure.', icon: Users, tone: 'amber', region: 'domestic', href: '/packages?category=All+Girls+Trips' },
];
const customCategories = [
  { title: 'Domestic Tours', subtitle: 'Discover a different India', icon: Mountain, tone: 'blue', region: 'domestic', href: '/packages/domestic' },
  { title: 'International Tours', subtitle: 'The world, your way', icon: Globe2, tone: 'green', region: 'international', href: '/packages/international' },
  { title: 'Honeymoon Packages', subtitle: 'Extraordinary escapes for two', icon: Heart, tone: 'purple', region: 'international', href: '/honeymoon-trips' },
];
const moreItems = [
  { title: 'Our story', subtitle: 'Meet the spirit of TrippyBaba', icon: Info, tone: 'blue', href: '/about' },
  { title: 'Travel journal', subtitle: 'Stories for your next chapter', icon: BookOpen, tone: 'green', href: '/blogs' },
  { title: 'Newsletter', subtitle: 'Fresh travel inspiration', icon: Mail, tone: 'amber', href: '/#newsletter' },
  { title: 'All destinations', subtitle: 'Find your somewhere', icon: Compass, tone: 'purple', href: '/destinations' },
  { title: 'Get in touch', subtitle: 'A great journey starts here', icon: Mail, tone: 'red', href: '/contact' },
];
const trendingItems = [
  { title: 'New discoveries', subtitle: 'Your next great adventure', icon: Megaphone, tone: 'lime', href: '/packages' },
  { title: 'Best sellers', subtitle: 'The journeys everyone loves', icon: Star, tone: 'amber', href: '/#trending' },
  { title: 'Upcoming departures', subtitle: 'Find a date. Make a memory.', icon: CalendarDays, tone: 'blue', href: '/upcoming-trips' },
  { title: 'Weekend escapes', subtitle: 'A little break, a big difference', icon: CalendarRange, tone: 'maroon', href: '/packages?category=Weekend+Getaways' },
];

export function Brand({ dark = false }: { dark?: boolean }) {
  return <Link href="/" className={`brand emerald-brand ${dark ? 'brand-light' : ''}`} aria-label="TrippyBaba home">
    <span className="brand-artwork"><Image src="/images/brand/plain_logo.png" width={5080} height={2112} sizes="(max-width: 700px) 152px, 248px" className="original-logo" alt="Trippy Baba - PAY LESS TRAVEL MORE" priority={!dark}/></span>
  </Link>;
}

export function Navbar() {
  const { packages } = usePackages();
  const destinations = useDestinations();

  const pathname = usePathname();
  const [active, setActive] = useState('');
  const [category, setCategory] = useState(0);
  const [mobile, setMobile] = useState(false);
  const { wishlist, openEnquiry } = useApp();
  const mobileDialog = useRef<HTMLDialogElement>(null);
  const header = useRef<HTMLElement>(null);
  const dismissedHover = useRef('');
  const routeActive = (menu: string) => menu === 'group' ? pathname.startsWith('/packages') : menu === 'customized' ? pathname === '/customized-trips' || pathname.startsWith('/honeymoon-trips') : menu === 'trending' ? pathname === '/upcoming-trips' : menu === 'more' && ['/about', '/blogs', '/destinations', '/contact'].some(route => pathname.startsWith(route));
  useEffect(() => { setActive(''); setMobile(false); }, [pathname]);
  useEffect(() => {
    const dismiss = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !active || mobile) return;
      event.preventDefault();
      dismissedHover.current = active;
      header.current?.querySelector<HTMLButtonElement>(`[aria-controls="nav-panel-${active}"]`)?.focus();
      setActive('');
    };
    document.addEventListener('keydown', dismiss);
    return () => document.removeEventListener('keydown', dismiss);
  }, [active, mobile]);
  useEffect(() => {
    if (mobile) { mobileDialog.current?.showModal(); const previous = document.body.style.overflow; document.body.style.overflow = 'hidden'; return () => { document.body.style.overflow = previous; }; }
    mobileDialog.current?.close();
  }, [mobile]);
  const close = () => { setActive(''); setMobile(false); };
  const openMenu = (menu: string) => { if (active !== menu) setCategory(0); setActive(menu); };
  const choices = active === 'group' ? groupCategories : customCategories;
  const selected = choices[category] || choices[0];
  const places = destinations.filter(d => d.region === selected.region);
  const price = (slug: string) => { const trips = packages.filter(p => p.destinationSlug === slug); return trips.length ? `From ${currency(Math.min(...trips.map(p => p.price)))}` : 'Explore the collection'; };

  function imageMenu() {
    return <div className="emerald-mega-grid">
      <div className="mega-categories"><span className="menu-label">YOUR KIND OF JOURNEY</span>{choices.map((c, i) => {
        const content = <><span className={`menu-icon menu-icon-${c.tone}`}><c.icon size={23} aria-hidden="true"/></span><span><strong>{c.title}</strong><small>{c.subtitle}</small></span><ChevronDown size={14}/></>;
        const className = `mega-category ${category === i ? 'selected' : ''}`;
        return c.href === '/honeymoon-trips'
          ? <Link key={c.title} href={c.href} className={className} onMouseEnter={() => setCategory(i)} onFocus={() => setCategory(i)} onClick={close} aria-current={pathname === c.href ? 'page' : undefined}>{content}</Link>
          : <button key={c.title} className={className} onMouseEnter={() => setCategory(i)} onFocus={() => setCategory(i)} onClick={() => setCategory(i)} aria-pressed={category === i}>{content}</button>;
      })}<Link className="mega-all-link" href={selected.href} onClick={close}>Explore {selected.title.toLowerCase()}</Link></div>
      <div className="mega-destinations"><div className="menu-column-head"><span className="menu-label">{selected.title.toUpperCase()} DESTINATIONS</span><Link href={selected.region === 'domestic' ? '/packages/domestic' : '/packages/international'} onClick={close}>View all</Link></div><span className="mega-region">{selected.region === 'domestic' ? 'INCREDIBLE INDIA' : 'A WORLD OF POSSIBILITIES'}</span><div className="mega-image-grid">{places.slice(0, active === 'group' ? 8 : 10).map(d => <Link key={d.slug} href={`/destinations/${d.slug}`} onClick={close} className="mega-image-link"><Image src={d.image} alt="" fill sizes="180px"/><span>{d.name === 'Himachal Pradesh' ? 'Himachal' : d.name}</span></Link>)}</div>{active === 'group' && <><span className="mega-region">BEYOND BORDERS</span><div className="mega-image-grid mega-world">{destinations.filter(d => ['bali','thailand','bhutan'].includes(d.slug)).map(d => <Link key={d.slug} href={`/destinations/${d.slug}`} onClick={close} className="mega-image-link"><Image src={d.image} alt="" fill sizes="180px"/><span>{d.name}</span></Link>)}</div></>}</div>
      <div className="mega-trending"><span className="menu-label">TRENDING DESTINATIONS</span>{['bali','spiti','meghalaya','bhutan'].map((slug,i) => <Link key={slug} href={`/destinations/${slug}`} onClick={close}><strong>{destinations.find(d => d.slug === slug)?.name}{i === 0 && <span className="menu-badge">POPULAR</span>}</strong><small>{price(slug)}</small></Link>)}</div>
      <div className="mega-bestsellers"><span className="menu-label">EXCEPTIONAL ESCAPES</span>{['kashmir','ladakh','kerala'].map(slug => <Link key={slug} href={`/destinations/${slug}`} onClick={close}><strong>{destinations.find(d => d.slug === slug)?.name}</strong><small>{price(slug)}</small></Link>)}<Link href="/upcoming-trips" onClick={close} className="mega-promo"><Image src="/images/destinations/community.jpg" alt="" fill sizes="240px"/><span><small>GOOD PLACES. GREAT COMPANY.</small><strong>Your next chapter</strong><span>Explore upcoming trips</span></span></Link></div>
    </div>;
  }
  return <><div className="announcement"><Sparkles size={13}/><span>Extraordinary places. Thoughtfully curated. <Link href="/upcoming-trips">Discover the winter collection</Link></span><span className="announcement-right">INDIA & BEYOND</span></div>
    <header ref={header} className="site-header emerald-header" onMouseLeave={() => { dismissedHover.current = ''; setActive(''); }} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setActive(''); }} onKeyDown={event => { if (event.key === 'Escape' && active) { event.preventDefault(); dismissedHover.current = active; header.current?.querySelector<HTMLButtonElement>(`[aria-controls="nav-panel-${active}"]`)?.focus(); setActive(''); } }}>
      <div className="nav-inner"><Brand/><nav aria-label="Main navigation" className="desktop-nav">{navigation.map(item => <div className={`nav-item ${active === item.menu && item.menu ? 'menu-is-open' : ''}`} key={item.title} onMouseEnter={() => { if (dismissedHover.current !== item.menu) openMenu(item.menu); }} onMouseLeave={() => { if (dismissedHover.current === item.menu) dismissedHover.current = ''; }}>{item.menu ? <button className="emerald-nav-trigger" data-route-active={routeActive(item.menu)} aria-label={`Show ${item.title} menu`} aria-expanded={active === item.menu} aria-controls={`nav-panel-${item.menu}`} onClick={() => { if (active === item.menu) setActive(''); else openMenu(item.menu); }}>{item.title}<ChevronDown size={13}/></button> : <Link href={item.href} className="nav-seasonal" aria-current={pathname === item.href ? 'page' : undefined} onClick={close}><Sparkles size={13} aria-hidden="true"/><span>{item.title}</span></Link>}</div>)}</nav><div className="nav-actions"><ThemeToggle/><Link href="/contact" className="nav-concierge"><Phone size={17}/><span>LET’S TALK TRAVEL<small>Your personal travel team</small></span></Link><Link href="/packages" className="nav-search icon-button" aria-current={pathname === '/packages' ? 'page' : undefined} aria-label="Search trips"><Search size={19}/></Link><Link href="/wishlist" className="nav-heart icon-button" data-has-saved-trips={wishlist.length > 0} aria-current={pathname === '/wishlist' ? 'page' : undefined} aria-label={`Wishlist, ${wishlist.length} saved trips`}><Heart size={19}/>{wishlist.length > 0 && <span>{wishlist.length}</span>}</Link><button className="btn btn-primary nav-plan" onClick={() => openEnquiry()}>Plan a trip</button><button className="mobile-menu-button icon-button" aria-label="Open navigation" aria-controls="mobile-navigation" aria-expanded={mobile} onClick={() => setMobile(true)}><Menu/></button></div></div>
      {active && <div id={`nav-panel-${active}`} className={`mega-menu emerald-mega ${['more','trending'].includes(active) ? `compact-menu compact-${active}` : ''}`} aria-label={`${active} navigation`}>{active === 'more' || active === 'trending' ? <div className="compact-menu-links">{(active === 'more' ? moreItems : trendingItems).map(item => <Link href={item.href} key={item.title} onClick={close}><span className={`menu-icon menu-icon-${item.tone}`}><item.icon size={23} aria-hidden="true"/></span><span><strong>{item.title}</strong><small>{item.subtitle}</small></span>{active === 'trending' && <ChevronRight className="menu-link-arrow" size={16} aria-hidden="true"/>}</Link>)}</div> : imageMenu()}</div>}
    </header>
    <dialog id="mobile-navigation" ref={mobileDialog} className="mobile-drawer" aria-label="Mobile navigation" onCancel={() => setMobile(false)} onClick={event => { if (event.target === event.currentTarget) setMobile(false); }}><div className="drawer-head"><Brand/><button className="icon-button" aria-label="Close navigation" onClick={() => setMobile(false)}><X/></button></div><nav aria-label="Mobile"><Link onClick={close} href="/" aria-current={pathname === '/' ? 'page' : undefined}>Home</Link>{navigation.map(item => <div key={item.title}><div className="mobile-nav-row"><Link onClick={close} href={item.href} className={!item.menu ? 'nav-seasonal' : undefined} aria-current={pathname === item.href ? 'page' : undefined}>{!item.menu && <Sparkles size={14} aria-hidden="true"/>}<span>{item.title}</span></Link>{item.menu && <button className="icon-button" aria-label={`Expand ${item.title}`} aria-expanded={active === item.menu} onClick={() => openMenu(active === item.menu ? '' : item.menu)}><ChevronDown size={17}/></button>}</div>{active === item.menu && item.menu && <div className="mobile-submenu">{item.menu === 'group' ? groupCategories.map(c => <Link onClick={close} key={c.title} href={c.href}><span className={`menu-icon menu-icon-${c.tone}`}><c.icon size={17} aria-hidden="true"/></span>{c.title}</Link>) : item.menu === 'customized' ? <><Link onClick={close} href="/packages/domestic">Domestic Tours</Link><Link onClick={close} href="/packages/international">International Tours</Link><Link onClick={close} href="/honeymoon-trips">Honeymoon Packages</Link><div className="mobile-destination-grid">{destinations.slice(0,8).map(d => <Link onClick={close} key={d.slug} href={`/destinations/${d.slug}`}><Image src={d.image} width={80} height={60} alt=""/>{d.name}</Link>)}</div></> : (item.menu === 'more' ? moreItems : trendingItems).map(c => <Link onClick={close} key={c.title} href={c.href}><span className={`menu-icon menu-icon-${c.tone}`}><c.icon size={17} aria-hidden="true"/></span>{c.title}</Link>)}</div>}</div>)}<Link onClick={close} href="/upcoming-trips">Upcoming departures</Link><Link onClick={close} href="/wishlist">My wishlist</Link></nav><button className="btn btn-primary full-width" onClick={() => { close(); openEnquiry(); }}>Plan Your Trip</button><p className="muted">PAY LESS TRAVEL MORE</p></dialog>
  </>;
}
