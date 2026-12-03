import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { Providers } from '@/components/layout/providers';
import { PageEntrance } from '@/components/layout/page-entrance';
import { themeInitScript } from '@/lib/theme';
import { getCatalog } from '@/features/catalog/catalog-service';
import { CatalogProvider } from '@/features/catalog/catalog-provider';
import './tokens.css';
import './globals.css';
import './refinements.css';
import './home-redesign.css';
import './luxury-emerald.css';
import './themes.css';
import './mobile.css';
import './welcome.css';
import './seasonal-navigation.css';
import './seasonal.css';
import './seasonal-extras.css';
import './trip-detail-sections.css';
import './trip-detail.css';
import './navigation-refinement.css';
import '@/styles/experience.css';
const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  style: 'normal',
  variable: '--font-outfit',
  display: 'swap',
  preload: true,
  fallback: ['Arial', 'sans-serif'],
});
export const metadata: Metadata = { title: { default: 'TrippyBaba | Explore More. Spend Less.', template: '%s | TrippyBaba' }, description: 'Discover thoughtfully curated group adventures, domestic escapes and international travel packages. PAY LESS TRAVEL MORE. Frontend demo.', applicationName: 'TrippyBaba' };
export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const catalog = await getCatalog();
  return <html lang="en" className={outfit.variable} data-scroll-behavior="smooth" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeInitScript }}/></head><body><CatalogProvider catalog={catalog}><Providers><a className="skip-link" href="#main-content">Skip to content</a><Navbar/><main id="main-content"><PageEntrance>{children}</PageEntrance></main><Footer/></Providers></CatalogProvider></body></html>;
}
