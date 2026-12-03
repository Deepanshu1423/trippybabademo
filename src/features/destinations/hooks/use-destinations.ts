'use client';
import { useCatalog } from '@/features/catalog/catalog-provider';
export function useDestinations() { return useCatalog().destinations; }
