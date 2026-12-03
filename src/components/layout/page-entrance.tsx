'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, type ReactNode } from 'react';

export function PageEntrance({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const content = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = content.current;
    if (!root) return;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let cleanup = () => {};
    const setup = () => {
      cleanup();
      if (preference.matches) return;
      const seen = new WeakSet<Element>();
      const selector = 'section, article, .page-heading, .form-card, .home-benefit, .home-review';
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('component-arrive');
          observer.unobserve(entry.target);
        }
      }, { threshold: .04, rootMargin: '0px 0px -24px 0px' });
      const observe = (node: Element) => {
        const targets = [...(node.matches(selector) ? [node] : []), ...node.querySelectorAll(selector)];
        for (const target of targets) {
          if (seen.has(target) || target.closest('.motion-reveal, .mobile-card-deck') || target.matches('.adventure-hero, .travel-stats-banner')) continue;
          seen.add(target);
          observer.observe(target);
        }
      };
      observe(root);
      // Watch only inserted content; do not do layout work on scroll.
      const pending = new Set<Element>();
      let frame = 0;
      const mutations = new MutationObserver(records => {
        for (const record of records) for (const node of record.addedNodes) if (node instanceof Element) pending.add(node);
        if (frame || !pending.size) return;
        frame = requestAnimationFrame(() => {
          pending.forEach(observe);
          pending.clear();
          frame = 0;
        });
      });
      mutations.observe(root, { childList: true, subtree: true });
      cleanup = () => { observer.disconnect(); mutations.disconnect(); cancelAnimationFrame(frame); };
    };
    setup();
    preference.addEventListener('change', setup);
    return () => { cleanup(); preference.removeEventListener('change', setup); };
  }, [pathname]);
  return <div ref={content} key={pathname} className="page-entrance"><div className="page-opening-curtain" aria-hidden="true"/>{children}</div>;
}
