'use client';
import { useCatalog } from '@/features/catalog/catalog-provider';
export function useBlogs() { return useCatalog().blogs; }
