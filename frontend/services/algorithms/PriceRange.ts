import type { Car, SearchFilters } from "@/types/search";



const PRICE_BOUNDARIES = [
  {boundary: 2_000_000_000,roundingDistance: 1_000_000_000,above: 700_000_000,below: 400_000_000,},
  {boundary: 5_000_000_000,roundingDistance: 2_000_000_000,above: 2_00_000_000,below: 2_000_000_000,},
  {boundary: 10_000_000_000,roundingDistance: 3_000_000_000,above: 5_000_000_000,below: 3_000_000_000,},
  {boundary: 17_000_000_000,roundingDistance: 4_000_000_000,above: 4_500_000_000,below: 2_500_000_000,},
  {boundary: 22_000_000_000,roundingDistance: 5_000_000_000,above: 8_000_000_000,below: 5_000_000_000,},
  {boundary: 32_000_000_000,roundingDistance: 7_000_000_000,above: 12_000_000_000,below: 6_000_000_000,},
] as const;

export interface PriceRange {
  referencePrice: number;
  selectedBoundary: number;
  minPrice: number;
  maxPrice: number;
  source: "user" | "model_average";
}

function normalizeText(value: string): string {
  return value.trim().toLowerCase().replace(/ي/g, "ی").replace(/ى/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹]/g, (digit) =>
      String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))).replace(/[٠-٩]/g, (digit) =>String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
}

function getModelAveragePrice(cars: Car[],model: string,brand?: string): number | null {
  const normalizedModel = normalizeText(model);
  const normalizedBrand = brand ? normalizeText(brand) : null;
  const matchingCars = cars.filter((car) => {
    const modelMatches = normalizeText(car.model).includes(normalizedModel);
    const brandMatches = !normalizedBrand || normalizeText(car.brand).includes(normalizedBrand);
    return modelMatches && brandMatches;
  });
  if (matchingCars.length === 0) return null;
  const totalPrice = matchingCars.reduce((total, car) => total + car.price_toman,0,);
  return Math.round(totalPrice / matchingCars.length);
}

function findNearestBoundary(price: number) {
  const eligibleBoundaries = PRICE_BOUNDARIES.filter((item) => Math.abs(price - item.boundary) <= item.roundingDistance,);
  if (eligibleBoundaries.length === 0) return null;
  return eligibleBoundaries.sort((a, b) => {
    const distanceA = Math.abs(price - a.boundary);
    const distanceB = Math.abs(price - b.boundary);
    if (distanceA !== distanceB) {
      return distanceA - distanceB;
    }
    return b.boundary - a.boundary;
  })[0];
}

export function getPriceRange(cars: Car[],filters: SearchFilters): PriceRange | null {
  let referencePrice: number;
  let source: PriceRange["source"];
  if (typeof filters.max_price?.value === "number") {
    referencePrice = filters.max_price.value;
    source = "user";
  } else {
    const model = filters.model?.value;
    if (!model) return null;
    const averagePrice = getModelAveragePrice(cars,model,filters.brand?.value,);
    if (averagePrice === null) return null;
    referencePrice = averagePrice;
    source = "model_average";
  }
  if (!Number.isFinite(referencePrice) || referencePrice < 0) {
    return null;
  }
  const boundary = findNearestBoundary(referencePrice);
  if (!boundary) return null;
  return {
    referencePrice,
    selectedBoundary: boundary.boundary,
    minPrice: boundary.boundary - boundary.below,
    maxPrice: boundary.boundary + boundary.above,
    source,
  };
}