import type { Metadata } from 'next';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { Providers } from '@/components/layout/providers';
import { PageEntrance } from '@/components/layout/page-entrance';
import { themeInitScript } from '@/lib/theme';
import './globals.css';
import './refinements.css';
import './home-redesign.css';
import './luxury-emerald.css';
import './themes.css';
import './mobile.css';
export const metadata: Metadata = { title: { default: 'TrippyBaba | Explore More. Spend Less.', template: '%s | TrippyBaba' }, description: 'Discover thoughtfully curated group adventures, domestic escapes and international travel packages. PAY LESS TRAVEL MORE. Frontend demo.', applicationName: 'TrippyBaba' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeInitScript }}/></head><body><Providers><a className="skip-link" href="#main-content">Skip to content</a><Navbar/><main id="main-content"><PageEntrance>{children}</PageEntrance></main><Footer/></Providers></body></html>;
}
