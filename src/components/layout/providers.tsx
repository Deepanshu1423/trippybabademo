'use client';
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { X, Check, Compass, MessageCircle } from 'lucide-react';
import { EnquiryForm } from '@/components/forms/enquiry-form';
import { assistanceUrl } from '@/lib/config';
import { ThemeProvider } from './theme-provider';
import { WelcomeTripDialog } from './welcome-trip-dialog';
type Context = { wishlist: string[]; toggleWishlist: (id: string) => void; openEnquiry: (name?: string) => void; toast: (text: string) => void };
const AppContext = createContext<Context | null>(null);
export function useApp() { const context = useContext(AppContext); if (!context) throw new Error('AppProvider is missing'); return context; }
export function Providers({ children }: { children: ReactNode }) {
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [enquiry, setEnquiry] = useState<string | null>(null);
  const [notification, setNotification] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { try { const saved: unknown = JSON.parse(localStorage.getItem('trippybaba-wishlist') || '[]'); if (Array.isArray(saved)) setWishlist(saved.filter((id): id is string => typeof id === 'string')); } catch {} setReady(true); }, []);
  useEffect(() => { if (ready) { try { localStorage.setItem('trippybaba-wishlist', JSON.stringify(wishlist)); } catch {} } }, [wishlist, ready]);
  useEffect(() => { if (!notification) return; const timer = setTimeout(() => setNotification(''), 3500); return () => clearTimeout(timer); }, [notification]);
  useEffect(() => { if (enquiry !== null) { dialog.current?.showModal(); const previous = document.body.style.overflow; document.body.style.overflow = 'hidden'; return () => { document.body.style.overflow = previous; }; } dialog.current?.close(); }, [enquiry]);
  const openEnquiry = useCallback((name = '') => setEnquiry(name), []);
  function toggleWishlist(id: string) { const exists = wishlist.includes(id); setWishlist(previous => previous.includes(id) ? previous.filter(item => item !== id) : [...previous, id]); setNotification(exists ? 'Trip removed from your wishlist' : 'A little adventure saved to your wishlist'); }
  return <ThemeProvider><MotionConfig reducedMotion="user"><AppContext.Provider value={{ wishlist, toggleWishlist, openEnquiry, toast: setNotification }}>{children}
    <WelcomeTripDialog suppressed={enquiry !== null}/>
    <button className="assistance-button" aria-label="Open travel assistance" onClick={() => assistanceUrl ? window.open(assistanceUrl, '_blank', 'noopener,noreferrer') : openEnquiry()}><MessageCircle size={23}/><span>Let’s plan a trip</span></button>
    <AnimatePresence>{notification && <motion.div className="toast" role="status" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }}><Check size={18}/>{notification}</motion.div>}</AnimatePresence>
    <dialog ref={dialog} className="enquiry-dialog" aria-labelledby="enquiry-title" onCancel={() => setEnquiry(null)} onClick={event => { if (event.target === event.currentTarget) setEnquiry(null); }}>
      {enquiry !== null && <div className="dialog-content"><button className="dialog-close icon-button" aria-label="Close enquiry" onClick={() => setEnquiry(null)}><X size={22}/></button><div className="eyebrow"><Compass size={15}/> A GREAT TRIP STARTS HERE</div><h2 id="enquiry-title">Let’s make it <span>your kind of trip.</span></h2><p className="muted">A few details. A world of possibilities.</p><EnquiryForm key={enquiry} packageName={enquiry} compact/></div>}
    </dialog>
  </AppContext.Provider></MotionConfig></ThemeProvider>;
}
