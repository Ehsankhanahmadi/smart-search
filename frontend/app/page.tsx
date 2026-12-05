"use client";

import type { SearchFilters } from "@/types/search";

import { useState } from "react";
import { useCars } from "@/hooks/useCars";

import Header, { type SearchMode } from "@/components/Header";
import SearchHero from "@/components/SearchHero";
import FilterSidebar from "@/components/FilterSidebar";
import ResultsSection from "@/components/ResultsSection";
// import SmartRecommendations, {type RecommendationGroup} from "@/components/SmartRecommendations";

import { filterCars } from "@/services/filterCars";



export default function Home() {
  const [mode, setMode] = useState<SearchMode>("frontend");
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [filters, setFilters] = useState<SearchFilters>({});

  const { cars, loading, error } = useCars();
  const filteredCars = filterCars(cars, filters);

  // const recommendationGroups: RecommendationGroup[] = [
  //   {
  //     id: "different-color",
  //     title: "خودروهایی با همان مشخصات، فقط با رنگ متفاوت",
  //     description:
  //       "این خودروها از نظر مشخصات اصلی به درخواست شما نزدیک هستند و تنها رنگ بدنه آن‌ها متفاوت است.",
  //     cars: cars.slice(0, 2),
  //   },
  //   {
  //     id: "older-model",
  //     title: "همان خودرو با چند سال مدل قدیمی‌تر",
  //     description:
  //       "اگر با مدل قدیمی‌تر مشکلی نداشته باشید، این گزینه‌ها هم می‌توانند ارزش بررسی داشته باشند.",
  //     cars: cars.slice(2, 5),
  //   },
  // ];

  function handleSearch() {
    setSubmittedQuery(query.trim());
  }

  function handleResetFilters() {
    setFilters({});
  }

  return (
    <main className="min-h-screen bg-background">
      <Header mode={mode} onModeChange={setMode} />
      <SearchHero query={query} onQueryChange={(value) => { setQuery(value); setSubmittedQuery("");}} onSearch={handleSearch}/>

      {submittedQuery && (
        <p className="mx-auto max-w-[1050px] px-5 pb-4 text-sm text-text-secondary">
          درخواست آماده پردازش: {submittedQuery}
        </p>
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
              <ResultsSection cars={filteredCars} />
            )}

            {/* {!loading && !error && (
              <SmartRecommendations groups={recommendationGroups} />
            )} */}
          </div>

        </div>
      </section>
    </main>
  );
}
