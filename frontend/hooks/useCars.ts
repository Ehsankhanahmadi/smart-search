"use client";

import { useEffect, useState } from "react";
import { fetchCars } from "@/lib/search";
import type { Car } from "@/types/search";



interface UseCarsResult { cars: Car[]; loading: boolean; error: string | null;}

export function useCars(): UseCarsResult {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    async function loadCars() {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchCars();
        if (isMounted) {
          setCars(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err.message : "خطا در دریافت اطلاعات خودروها");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }
    loadCars();
    return () => {isMounted = false;};
  }, []);

  return {cars,loading,error,};
}
