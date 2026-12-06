import type { SearchFilters } from "@/types/search";



const MILEAGE_BOUNDARIES = [
  { boundary: 0, maxMileage: 20_000 },
  { boundary: 20_000, maxMileage: 50_000 },
  { boundary: 50_000, maxMileage: 80_000 },
  { boundary: 80_000, maxMileage: 150_000 },
  { boundary: 150_000, maxMileage: 300_000 },
] as const;

export interface MileageRange {
  referenceMileage: number;
  selectedBoundary: number;
  maxMileage: number;
}

export function getMileageRange(filters: SearchFilters,
): MileageRange | null {
  const referenceMileage = filters.max_mileage_km?.value;
  if ( typeof referenceMileage !== "number" || !Number.isFinite(referenceMileage) || referenceMileage < 0) {
    return null;
  }
  let selected: (typeof MILEAGE_BOUNDARIES)[number] = MILEAGE_BOUNDARIES[0];
  for (const boundary of MILEAGE_BOUNDARIES) {
    if (referenceMileage >= boundary.boundary) {
      selected = boundary;
    }
  }
  return {referenceMileage,selectedBoundary: selected.boundary,maxMileage: selected.maxMileage,};
}
