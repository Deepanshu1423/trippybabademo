'use client';

import { useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Hand } from 'lucide-react';

const mobileQuery = '(max-width: 700px)';
function subscribe(callback: () => void) {
  const query = window.matchMedia(mobileQuery);
  query.addEventListener('change', callback);
  return () => query.removeEventListener('change', callback);
}
export function useMobileLayout() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(mobileQuery).matches, () => false);
}

type DeckItem = { id: string; content: ReactNode };
export function MobileCardDeck({ items, index, onIndexChange, label, variant = 'poster' }: {
  items: DeckItem[];
  index: number;
  onIndexChange: (index: number) => void;
  label: string;
  variant?: 'poster' | 'package' | 'destination';
}) {
  const [direction, setDirection] = useState(1);
  const dragged = useRef(false);
  const reduced = useReducedMotion();
  const count = items.length;
  if (!count) return null;
  const current = ((index % count) + count) % count;
  const visible = Array.from({ length: Math.min(count, 4) }, (_, depth) => ({ ...items[(current + depth) % count], depth }));
  function advance(swipeDirection: number, step = 1) {
    setDirection(swipeDirection);
    onIndexChange((current + step + count) % count);
  }
  return <div className={`mobile-card-deck deck-${variant}`} data-total={count} data-active-index={current}>
    <div className="deck-stage" role="region" aria-label={`${label} cards`} aria-roledescription="carousel" tabIndex={0} onKeyDown={event => {
      if (event.target !== event.currentTarget || count < 2) return;
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        advance(event.key === 'ArrowRight' ? 1 : -1, event.key === 'ArrowRight' ? 1 : -1);
      }
    }}>
      <AnimatePresence initial={false} custom={direction}>
        {visible.map(({ id, content, depth }) => <motion.div key={id} className={`deck-card ${depth === 0 ? 'deck-front' : 'deck-back'}`} data-depth={depth} inert={depth > 0} aria-hidden={depth > 0 ? true : undefined}
          style={{ zIndex: 10 - depth, pointerEvents: depth ? 'none' : 'auto', touchAction: 'pan-y' }}
          initial={{ opacity: 0, scale: .88, y: 24, rotate: -9 }}
          animate={{ x: [0, -10, 10, -5][depth], y: depth * 8, rotate: [0, -6, 7, -10][depth], scale: 1 - depth * .035, opacity: 1 }}
          variants={{ leave: (swipeDirection: number) => ({ x: swipeDirection * 420, y: 30, rotate: swipeDirection * 24, opacity: 0, transition: { duration: reduced ? 0 : .28, ease: 'easeIn' as const } }) }} exit="leave"
          transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 330, damping: 30 }}
          drag={depth === 0 && count > 1 ? 'x' : false} dragConstraints={{ left: 0, right: 0 }} dragElastic={.65}
          onDragStart={() => { dragged.current = true; }}
          onDragEnd={(_, info) => {
            if (Math.abs(info.offset.x) > 45 || Math.abs(info.velocity.x) > 500) advance(info.offset.x < 0 ? -1 : 1);
            // Keep a drag ending over a trip link from opening it accidentally.
            requestAnimationFrame(() => { dragged.current = false; });
          }}
          onClickCapture={event => { if (dragged.current) { event.preventDefault(); event.stopPropagation(); } }}
        >{content}</motion.div>)}
      </AnimatePresence>
    </div>
    <div className="deck-navigation">
      <button className="icon-button" type="button" aria-label={`Previous ${label}`} disabled={count < 2} onClick={() => advance(-1, -1)}><ChevronLeft size={18}/></button>
      <div><span className="deck-counter" role="status" aria-live="polite">{current + 1} / {count}</span>{count > 1 && <span className="deck-hint"><Hand size={13}/>Swipe either way</span>}</div>
      <button className="icon-button" type="button" aria-label={`Next ${label}`} disabled={count < 2} onClick={() => advance(1)}><ChevronRight size={18}/></button>
    </div>
  </div>;
}
