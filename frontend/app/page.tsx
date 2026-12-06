"use client";

import type { SearchFilters } from "@/types/search";
import { useState } from "react";
import { useCars } from "@/hooks/useCars";
import SearchHero from "@/components/SearchHero";
import FilterSidebar from "@/components/FilterSidebar";
import ResultsSection from "@/components/ResultsSection";
import SmartRecommendations from "@/components/SmartRecommendations";
import { filterCars } from "@/services/filterCars";
import { searchWithBackend } from "@/services/searchApi";
import { getRecommendations } from "@/services/algorithms/RecommendationService";



export type SearchMode = "frontend" | "backend";

export default function Home() {
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [filters, setFilters] = useState<SearchFilters>({});
  const { cars, loading, error } = useCars();
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const filteredCars = filterCars(cars, filters);
  const recommendationGroups = getRecommendations(cars,filteredCars,filters);

  async function handleSearch() {
    const trimmedQuery = query.trim();
    if (!trimmedQuery) return;
    setSubmittedQuery(trimmedQuery);
    setSearchError(null);
    try {
      setSearchLoading(true);
      const backendFilters = await searchWithBackend(trimmedQuery);
      setFilters(backendFilters);
    } catch (err) {
      setSearchError(err instanceof Error ? err.message : "خطا در پردازش جستجو");
    } finally {
      setSearchLoading(false);
    }
  }

  function handleResetFilters() {
    setFilters({});
  }

  return (
    <main className="min-h-screen bg-background">
      <SearchHero query={query} onQueryChange={(value) => {setQuery(value);setSubmittedQuery("")}} onSearch={handleSearch} isLoading={searchLoading}/>      
      {(searchLoading || searchError || submittedQuery) && (
        <div className="mx-auto -mt-7 mb-10 max-w-[1050px] px-5">
          <div className="flex items-start gap-3 rounded-2xl border border-[#e4dcff] bg-gradient-to-l from-[#f3efff] to-[#faf8ff] p-4 shadow-[0_4px_20px_rgba(124,92,220,0.06)] sm:p-5">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e8dfff] text-[#7651d5]">
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" />
                <path d="m19 14 1.1 2.9L23 18l-2.9 1.1L19 22l-1.1-2.9L15 18l2.9-1.1L19 14Z" />
              </svg>
            </div>

            <div className="min-w-0 flex-1">
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <span className="text-sm font-extrabold text-[#6543bd]">
                  جستجوی هوشمند خودرو
                </span>

                {searchLoading && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e8dfff] px-2.5 py-1 text-[10px] font-semibold text-[#7651d5]">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#7651d5]" />
                    در حال پردازش
                  </span>
                )}
              </div>

              {submittedQuery && (
                <p className="break-words text-sm leading-7 text-[#514477]">
                  {submittedQuery}
                </p>
              )}

              {searchLoading && (
                <p className="mt-1 text-xs text-[#8069b5]">
                  در حال تحلیل درخواست شما با هوش مصنوعی...
                </p>
              )}

              {searchError && (
                <p className="mt-2 text-xs font-medium text-red-600">
                  {searchError}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      <section className="mx-auto max-w-[1440px] px-5 pb-12 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
          <div className="lg:sticky top-24">
            <FilterSidebar filters={filters} onFiltersChange={setFilters} onReset={handleResetFilters}/>
          </div>

          <div className="min-w-0">
            {loading && (
              <p className="rounded-xl bg-white p-6 text-sm text-text-secondary">
                در حال دریافت اطلاعات خودروها...
              </p>
            )}

            {error && (
              <p className="rounded-xl bg-white p-6 text-sm text-danger">
                خطا در دریافت اطلاعات: {error}
              </p>
            )}

            {!loading && !error && (
              <>
                <ResultsSection cars={filteredCars} />
                <SmartRecommendations groups={recommendationGroups}/>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
