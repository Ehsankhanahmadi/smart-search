import type {Car,SearchFilters,SearchFilter} from "@/types/search";
import { getPriceRange } from "./PriceRange";
import { getYearRange } from "./YearRange";
import { getMileageRange } from "./MileageRange";
import { getColorSimilarity } from "./ColorSimilarity";



const WEIGHTS = {model: 35,price: 25,mileage: 15,color: 10,brand: 5,year: 5,other: 5,} as const;

export interface RecommendationScoreBreakdown {
  model: number;
  price: number;
  mileage: number;
  color: number;
  brand: number;
  year: number;
  other: number;
}

export interface RecommendationScore {
  score: number;
  earnedPoints: number;
  availablePoints: number;
  breakdown: RecommendationScoreBreakdown;
}

function normalizeText(value: string): string {
  return value.trim().toLowerCase().replace(/ي/g, "ی").replace(/ى/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹]/g, (digit) =>
      String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))).replace(/[٠-٩]/g, (digit) =>String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
}

function matchesText(carValue: string,filterValue: string): boolean {
  const normalizedCar = normalizeText(carValue);
  const normalizedFilter = normalizeText(filterValue);
  return (
    normalizedFilter.length > 0 &&
    normalizedCar.includes(normalizedFilter)
  );
}

function matchesFilter<T extends string | number>(carValue: T,filter?: SearchFilter<T> | null): boolean {
  return filter != null && carValue === filter.value;
}

const OTHER_FILTERS = ["condition","fuel_type","transmission","paint_condition","technical_condition","engine_condition","gearbox_condition","chassis_condition","body_condition","inspection_status",] as const;

export function scoreCar(car: Car,cars: Car[],filters: SearchFilters): RecommendationScore {
  const breakdown: RecommendationScoreBreakdown = {model: 0,price: 0,mileage: 0,color: 0,brand: 0,year: 0,other: 0};
  let earnedPoints = 0;
  let availablePoints = 0;
  function addScore(weight: number, earned: number): void { availablePoints += weight; earnedPoints += earned}
  if (filters.model?.value) {
    const matched = matchesText(car.model, filters.model.value);
    breakdown.model = matched ? WEIGHTS.model : 0;
    addScore(WEIGHTS.model, breakdown.model);
  }
  const priceRange = getPriceRange(cars, filters);
  if (priceRange) {
    const matched = car.price_toman >= priceRange.minPrice && car.price_toman <= priceRange.maxPrice;
    breakdown.price = matched ? WEIGHTS.price : 0;
    addScore(WEIGHTS.price, breakdown.price);
  }
  const mileageRange = getMileageRange(filters);
  if (mileageRange) {
    const matched = car.mileage_km <= mileageRange.maxMileage;
    breakdown.mileage = matched ? WEIGHTS.mileage : 0;
    addScore(WEIGHTS.mileage, breakdown.mileage);
  }
  if (filters.color) {
    const similarity = getColorSimilarity(car.color, filters);
    breakdown.color = similarity === "same" ? WEIGHTS.color : 0;
    addScore(WEIGHTS.color, breakdown.color);
  }
  if (filters.brand?.value) {
    const matched = matchesText(car.brand, filters.brand.value);
    breakdown.brand = matched ? WEIGHTS.brand : 0;
    addScore(WEIGHTS.brand, breakdown.brand);
  }
  const yearRange = getYearRange(filters);
  if (yearRange) {
    const matchesMinimum = car.year >= yearRange.minYear;
    const matchesMaximum = yearRange.maxYear === undefined || car.year <= yearRange.maxYear;
    const matched = matchesMinimum && matchesMaximum;
    breakdown.year = matched ? WEIGHTS.year : 0;
    addScore(WEIGHTS.year, breakdown.year);
  } else if (filters.year_max) {
    const matched = car.year <= filters.year_max.value;
    breakdown.year = matched ? WEIGHTS.year : 0;
    addScore(WEIGHTS.year, breakdown.year);
  }
  const activeOtherFilters = OTHER_FILTERS.filter((key) => filters[key] !== undefined);
  if (activeOtherFilters.length > 0) {
    const pointsPerFilter = WEIGHTS.other / activeOtherFilters.length;
    for (const key of activeOtherFilters) {
      const matched = matchesFilter(car[key],filters[key] as SearchFilter<Car[typeof key]>);
      if (matched) {
        breakdown.other += pointsPerFilter;
      }
    }
    addScore(WEIGHTS.other, breakdown.other);
  }
  const score = availablePoints === 0 ? 0 : Math.round((earnedPoints / availablePoints) * 100);
  return {score,earnedPoints,availablePoints,breakdown};
}