'use client';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import type { ReactNode, MouseEvent } from 'react';
export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return <motion.div className={`motion-reveal ${className}`} initial={{ opacity: 0, y: 28, rotateX: 5 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: reduced ? 0 : 0.65, delay: reduced ? 0 : delay, ease: [0.22, 1, 0.36, 1] }} style={{ perspective: 1000 }}>{children}</motion.div>;
}
export function TiltCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0), y = useMotionValue(0);
  const rotateX = useSpring(x, { stiffness: 180, damping: 24 });
  const rotateY = useSpring(y, { stiffness: 180, damping: 24 });
  function move(event: MouseEvent<HTMLDivElement>) {
    if (reduced || !window.matchMedia('(pointer: fine)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (event.currentTarget.classList.contains('form-card')) return;
    x.set(-((event.clientY - rect.top) / rect.height - 0.5) * 2);
    y.set(((event.clientX - rect.left) / rect.width - 0.5) * 2);
  }
  return <motion.div className={`tilt-card ${className}`} onMouseMove={move} onMouseLeave={() => { x.set(0); y.set(0); }} style={{ rotateX, rotateY, transformPerspective: 1100 }} whileHover={reduced || className.includes('form-card') ? {} : { y: -3 }} transition={{ duration: 0.3 }}>{children}</motion.div>;
}
