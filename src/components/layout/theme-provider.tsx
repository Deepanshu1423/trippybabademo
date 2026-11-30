'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { Moon, Sun } from 'lucide-react';

type Theme = 'light' | 'dark';
const storageKey = 'trippybaba-theme';
const ThemeContext = createContext<{ theme: Theme; toggleTheme: (button: HTMLElement) => void } | null>(null);


export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');
  const changing = useRef(false);

  const apply = useCallback((next: Theme) => {
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    setTheme(next);
  }, []);

  useEffect(() => {
    apply(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
    const system = window.matchMedia('(prefers-color-scheme: dark)');
    const followSystem = () => {
      try { if (localStorage.getItem(storageKey)) return; } catch {}
      apply(system.matches ? 'dark' : 'light');
    };
    const sync = (event: StorageEvent) => {
      if (event.key !== storageKey) return;
      if (event.newValue === 'dark' || event.newValue === 'light') apply(event.newValue);
      else followSystem();
    };
    system.addEventListener('change', followSystem);
    window.addEventListener('storage', sync);
    return () => { system.removeEventListener('change', followSystem); window.removeEventListener('storage', sync); };
  }, [apply]);

  const toggleTheme = useCallback(async (button: HTMLElement) => {
    if (changing.current) return;
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    const change = () => {
      apply(next);
      try { localStorage.setItem(storageKey, next); } catch {}
    };
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      change();
      return;
    }
    changing.current = true;
    const rect = button.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const transition = document.startViewTransition(() => flushSync(change));
    try {
      await transition.ready;
      await document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 780, easing: 'cubic-bezier(.22, 1, .36, 1)', pseudoElement: '::view-transition-new(root)' },
      ).finished;
    } catch {
      transition.skipTransition();
      change();
    } finally {
      await transition.finished.catch(() => {});
      changing.current = false;
    }
  }, [apply]);

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export function ThemeToggle() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('ThemeProvider is missing');
  const dark = context.theme === 'dark';
  return <button className="theme-toggle" type="button" role="switch" aria-label="Dark theme" aria-checked={dark} title={`Switch to ${dark ? 'light' : 'dark'} theme`} onClick={event => void context.toggleTheme(event.currentTarget)}>
    <Sun size={16} aria-hidden="true"/><Moon size={15} aria-hidden="true"/><span className="theme-toggle-thumb" aria-hidden="true"/>
  </button>;
}
