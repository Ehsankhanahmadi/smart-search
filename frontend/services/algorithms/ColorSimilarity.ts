import type { CarColor, SearchFilters } from "@/types/search";



export type ColorSimilarity = "same" | "different" | "no_preference";

export function getColorSimilarity(carColor: CarColor,filters: SearchFilters,): ColorSimilarity {
  const requestedColor = filters.color?.value;
  if (!requestedColor) {
    return "no_preference";
  }
  return carColor === requestedColor ? "same" : "different";
}
