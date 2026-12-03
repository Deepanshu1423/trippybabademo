'use client';
import { useCatalog } from '@/features/catalog/catalog-provider';
export function usePackages() { const { packages, holidayTrips, holidayPackages } = useCatalog(); return { packages, holidayTrips, holidayPackages }; }
