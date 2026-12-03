const storageKey = 'trippybaba-wishlist';
export function readWishlist(storage: Pick<Storage, 'getItem'>): string[] {
  try {
    const saved: unknown = JSON.parse(storage.getItem(storageKey) || '[]');
    return Array.isArray(saved) ? [...new Set(saved.filter((id): id is string => typeof id === 'string'))] : [];
  } catch { return []; }
}
export function saveWishlist(storage: Pick<Storage, 'setItem'>, ids: string[]) {
  try { storage.setItem(storageKey, JSON.stringify(ids)); } catch { /* In-memory wishlist still works when storage is unavailable. */ }
}
