'use client';
import { createContext, useContext, type ReactNode } from 'react';
import type { Catalog } from './types';
const CatalogContext = createContext<Catalog | null>(null);
// An immutable server-loaded snapshot, shared by navigation, forms and interactive lists.
export function CatalogProvider({ catalog, children }: { catalog: Catalog; children: ReactNode }) {
  return <CatalogContext.Provider value={catalog}>{children}</CatalogContext.Provider>;
}
export function useCatalog() {
  const catalog = useContext(CatalogContext);
  if (!catalog) throw new Error('CatalogProvider is missing.');
  return catalog;
}
