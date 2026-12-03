'use client';

import { useEffect, useRef, useState, type FocusEvent, type RefObject } from 'react';

export function useAutoSlide({ count, index, onChange, element, delay = 5000 }: {
  count: number;
  index: number;
  onChange: (index: number) => void;
  element: RefObject<HTMLElement | null>;
  delay?: number;
}) {
  const [reduced, setReduced] = useState(true);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const change = useRef(onChange);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  useEffect(() => { change.current = onChange; }, [onChange]);
  useEffect(() => {
    const target = element.current;
    if (!target) return;
    let inView = false;
    const update = () => setVisible(inView && document.visibilityState === 'visible');
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; update(); }, { threshold: .15 });
    observer.observe(target);
    document.addEventListener('visibilitychange', update);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', update); };
  }, [element]);
  useEffect(() => {
    if (count < 2 || reduced || paused || hovered || focused || !visible) return;
    const timer = window.setTimeout(() => change.current((index + 1) % count), delay);
    return () => window.clearTimeout(timer);
  }, [count, index, delay, reduced, paused, hovered, focused, visible]);
  return {
    paused,
    reduced,
    toggle: () => setPaused(value => !value),
    interactionProps: {
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
      onFocusCapture: () => setFocused(true),
      onBlurCapture: (event: FocusEvent<HTMLElement>) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      },
    },
  };
}
