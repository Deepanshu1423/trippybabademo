'use client';

import { usePathname } from 'next/navigation';
import { useEffect, type ReactNode } from 'react';

export function PageEntrance({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  useEffect(() => {
    if (pathname !== '/' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const elements = document.querySelectorAll<HTMLElement>('.screenshot-home :is(h2, h3, p, .eyebrow, .ribbon-category > span, .showcase-tabs, .poster-content, .custom-destination-title)');
    const animations = new Map<Element, Animation>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        animations.get(entry.target)?.play();
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.08 });
    let index = 0;
    elements.forEach(element => {
      if (element.closest('.adventure-hero') || element.parentElement?.closest('.poster-content, .custom-destination-title')) return;
      if (element.matches('.ribbon-category > span') && window.matchMedia('(max-width: 700px)').matches) return;
      // Animate without changing React-owned attributes during streamed hydration.
      const animation = element.animate([
        { opacity: 0, translate: `${index % 2 ? 45 : -45}px 0` },
        { opacity: 1, translate: '0 0' },
      ], { duration: 780, delay: (index % 3) * 65, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' });
      animation.pause();
      animation.finished.then(() => animation.cancel()).catch(() => {});
      animations.set(element, animation);
      index++;
      observer.observe(element);
    });
    return () => { observer.disconnect(); animations.forEach(animation => animation.cancel()); };
  }, [pathname]);

  return <div key={pathname} className="page-entrance"><div className="page-opening-curtain" aria-hidden="true"/>{children}</div>;
}
