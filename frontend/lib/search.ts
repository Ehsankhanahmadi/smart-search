import type { Car } from "@/types/search";



const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
const CARS_DATA_URL = `${basePath}/data/cars.json`;

export async function fetchCars(): Promise<Car[]> {
  const response = await fetch(CARS_DATA_URL, {cache: "no-store",});
  if (!response.ok) {
    throw new Error(`Failed to fetch cars data: ${response.status}`);
  }
  const data: unknown = await response.json();
  if (!Array.isArray(data)) {
    throw new Error("Invalid cars data format.");
  }
  return data as Car[];
}
