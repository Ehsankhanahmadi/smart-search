import type { SearchFilters } from "@/types/search";



const YEAR_BOUNDARIES = [
  { year: 1405, yearsBack: 2 },
  { year: 1403, yearsBack: 2 },
  { year: 1401, yearsBack: 2 },
  { year: 1399, yearsBack: 3 },
  { year: 1396, yearsBack: 4 },
  { year: 1390, yearsBack: 5 },
  { year: 1385, yearsBack: 5 },
] as const;

export interface YearRange {
  referenceYear: number;
  selectedBoundary: number;
  minYear: number;
  maxYear?: number;
}

function findNearestYearBoundary(year: number) {
  return [...YEAR_BOUNDARIES].sort((a, b) => {
    const distanceA = Math.abs(year - a.year);
    const distanceB = Math.abs(year - b.year);
    if (distanceA !== distanceB) {
      return distanceA - distanceB;
    }
    return b.year - a.year;
  })[0];
}

export function getYearRange(filters: SearchFilters,currentYear = 1405): YearRange | null {
  const referenceYear = filters.year_min?.value ?? (filters.condition?.value === "new" ? currentYear : undefined);
  if (referenceYear === undefined) return null;
  const boundary = findNearestYearBoundary(referenceYear);
  return {referenceYear,selectedBoundary: boundary.year,minYear: boundary.year - boundary.yearsBack,maxYear: filters.year_max?.value,};
}