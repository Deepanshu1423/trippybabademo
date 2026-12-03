'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { readWishlist, saveWishlist } from '../services/wishlist-service';
export function useWishlist() {
  const [wishlist, setWishlist] = useState<string[]>([]);
  const current = useRef<string[]>([]);
  useEffect(() => {
    try { current.current = readWishlist(localStorage); saveWishlist(localStorage, current.current); } catch { /* Disabled storage. */ }
    setWishlist(current.current);
  }, []);
  const toggleWishlist = useCallback((id: string) => {
    const previous = current.current;
    const next = previous.includes(id) ? previous.filter(item => item !== id) : [...previous, id];
    current.current = next;
    // Persist before a following navigation can unload the current page.
    try { saveWishlist(localStorage, next); } catch { /* In-memory state still works. */ }
    setWishlist(next);
  }, []);
  return { wishlist, toggleWishlist };
}
