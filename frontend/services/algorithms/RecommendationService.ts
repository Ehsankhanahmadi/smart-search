import type { Car, SearchFilters } from "@/types/search";
import { scoreCar } from "./RecommendationScoring";
import { getPriceRange } from "./PriceRange";
import { getYearRange } from "./YearRange";
import { getMileageRange } from "./MileageRange";



export type RecommendationTier = "gold" | "silver" | "bronze";

export interface ScoredCar {
  car: Car;
  score: number;
  tier: RecommendationTier;
}

export interface RecommendationGroup {
  id: RecommendationTier;
  title: string;
  description: string;
  cars: Car[];
}

interface RecommendationConfig {
  minimumScore: number;
  tier: RecommendationTier;
}

const RECOMMENDATION_CONFIG: RecommendationConfig[] = [
  { minimumScore: 75, tier: "gold" },
  { minimumScore: 50, tier: "silver" },
  { minimumScore: 0, tier: "bronze" },
];

const TIER_INFO: Record<RecommendationTier,Omit<RecommendationGroup, "cars">> = {
  gold: {id: "gold",title: "پیشنهادهای طلایی هوش مصنوعی",description: "خودروهایی با بیشترین میزان تطابق با معیارهای جستجوی شما",},
  silver: {id: "silver",title: "پیشنهادهای نقره‌ای هوش مصنوعی",description: "خودروهایی با تطابق مناسب با معیارهای جستجوی شما",},
  bronze: {id: "bronze",title: "پیشنهادهای برنزی هوش مصنوعی",description: "سایر گزینه‌های قابل بررسی بر اساس معیارهای جستجوی شما",},
};

function normalizeText(value: string): string {
  return value.trim().toLowerCase().replace(/ي/g, "ی").replace(/ى/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹]/g, (digit) =>
      String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))).replace(/[٠-٩]/g, (digit) =>String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
}

function getCompatibleBodyTypes(cars: Car[],filters: SearchFilters): Set<Car["body_type"]> | null {
  if (filters.body_type?.value) {
    return new Set([filters.body_type.value]);
  }
  const model = filters.model?.value;
  if (!model) {
    return null;
  }
  const normalizedModel = normalizeText(model);
  const normalizedBrand = filters.brand?.value ? normalizeText(filters.brand.value) : null;
  const matchingCars = cars.filter((car) => {
    const modelMatches = normalizeText(car.model).includes(normalizedModel);
    const brandMatches = !normalizedBrand || normalizeText(car.brand).includes(normalizedBrand);
    return modelMatches && brandMatches;
  });
  if (matchingCars.length === 0) {
    return new Set();
  }
  return new Set(matchingCars.map((car) => car.body_type));
}

function getTier(score: number): RecommendationTier {
  return (
    RECOMMENDATION_CONFIG.find((config) => score >= config.minimumScore)?.tier ?? "bronze"
  );
}

function passesHardFilters(car: Car,compatibleBodyTypes: Set<Car["body_type"]> | null,priceRange: ReturnType<typeof getPriceRange>,yearRange: ReturnType<typeof getYearRange>,mileageRange: ReturnType<typeof getMileageRange>,filters: SearchFilters): boolean {
  if (priceRange) {
    if ( car.price_toman < priceRange.minPrice || car.price_toman > priceRange.maxPrice) {
      return false;
    }
  }
  const hasPriceReference = typeof filters.max_price?.value === "number" || Boolean(filters.model?.value);
  if (hasPriceReference && !priceRange) {
    return false;
  }
  if ( mileageRange && car.mileage_km > mileageRange.maxMileage) {
    return false;
  }
  if (yearRange) {
    if (car.year < yearRange.minYear) {
      return false;
    }
    if ( yearRange.maxYear !== undefined && car.year > yearRange.maxYear) {
      return false;
    }
  } else if ( filters.year_max && car.year > filters.year_max.value) {
    return false;
  }
  if ( compatibleBodyTypes && !compatibleBodyTypes.has(car.body_type)) {
    return false;
  }
  return true;
}

export function getRecommendations(cars: Car[],exactResults: Car[],filters: SearchFilters): RecommendationGroup[] {
  const exactResultIds = new Set(exactResults.map((car) => car.id));
  const compatibleBodyTypes = getCompatibleBodyTypes(cars,filters);
  const priceRange = getPriceRange(cars, filters);
  const yearRange = getYearRange(filters);
  const mileageRange = getMileageRange(filters);
  const candidates = cars.filter((car) => {
    if (exactResultIds.has(car.id)) {
      return false;
    }
    return passesHardFilters(car,compatibleBodyTypes,priceRange,yearRange,mileageRange,filters);
  });
  const scoredCars: ScoredCar[] = candidates.map((car) => {const result = scoreCar(car, cars, filters);
      return {car,score: result.score,tier: getTier(result.score),availablePoints: result.availablePoints,};
    }).filter((item) => item.availablePoints > 0).sort((a, b) => b.score - a.score).map(({ availablePoints: _, ...item }) => item);
  const tiers: RecommendationTier[] = ["gold","silver","bronze"];
  return tiers.map((tier) => {
      const tierCars = scoredCars.filter((item) => item.tier === tier).map((item) => item.car);
      return {...TIER_INFO[tier],cars: tierCars};}).filter((group) => group.cars.length > 0);
}