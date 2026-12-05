"use client";

import type { BodyType, CarColor, CarCondition, FuelType, PaintCondition, TechnicalCondition, Transmission, SearchFilters, ChassisCondition} from "@/types/search";
import { useState } from "react";



interface FilterSidebarProps {
  filters: SearchFilters;
  onFiltersChange: (filters: SearchFilters) => void;
  onReset: () => void;
}

const bodyTypes: { value: BodyType; label: string }[] = [
  { value: "sedan", label: "سدان" },
  { value: "hatchback", label: "هاچ‌بک" },
  { value: "crossover", label: "کراس‌اوور" },
  { value: "suv", label: "شاسی‌بلند" },
  { value: "pickup", label: "وانت" },
  { value: "van", label: "ون" },
];

const fuelTypes: { value: FuelType; label: string }[] = [
  { value: "petrol", label: "بنزینی" },
  { value: "diesel", label: "دیزلی" },
  { value: "dual_fuel", label: "دوگانه‌سوز" },
  { value: "electric", label: "برقی" },
  { value: "hybrid", label: "هیبریدی" },
];

const colors: { value: CarColor; label: string; color: string }[] = [
  { value: "white", label: "سفید", color: "#ffffff" },
  { value: "black", label: "مشکی", color: "#222222" },
  { value: "silver", label: "نقره‌ای", color: "#c5c8ce" },
  { value: "gray", label: "خاکستری", color: "#777b84" },
  { value: "blue", label: "آبی", color: "#3975d7" },
  { value: "red", label: "قرمز", color: "#dc4b4b" },
  { value: "orange", label: "نارنجی", color: "#ed963c" },
];

const paintConditions: { value: PaintCondition; label: string }[] = [
  { value: "factory_paint", label: "تماماً بدون رنگ" },
  { value: "spot_paint", label: "یک لکه رنگ" },
  { value: "partial_paint", label: "چند لکه رنگ" },
  { value: "full_paint", label: "تمام‌رنگ" },
];

const technicalConditions: {
  value: TechnicalCondition;
  label: string;
}[] = [
  { value: "healthy", label: "سالم" },
  { value: "needs_repair", label: "نیازمند تعمیر" },
];

function FilterSection({title,children}: {title: string;children: React.ReactNode;}) {
  const [isOpen, setIsOpen] = useState(title === "مشخصات خودرو");
  return (
    <section className="border-b border-border py-4 last:border-0">
      <button type="button" onClick={() => setIsOpen((prev) => !prev)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-3 text-right">
        <span className="text-sm font-bold text-foreground">
          {title}
        </span>

        <svg viewBox="0 0 24 24" fill="none" className={`h-4 w-4 shrink-0 text-text-muted transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {isOpen && (
        <div className="mt-4">
          {children}
        </div>
      )}
    </section>
  );
}

function SelectField({label,value,options,onChange}: {label: string;value: string;options: { value: string; label: string }[];onChange: (value: string) => void;}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs text-text-secondary">
        {label}
      </span>
      <select value={value} onChange={(event) => onChange(event.target.value)} className="h-10 w-full rounded-lg border border-border bg-white px-3 text-xs text-foreground outline-none transition focus:border-primary">
        <option value="">همه موارد</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function NumberField({label,value,placeholder,onChange}: {label: string;value: string;placeholder: string;onChange: (value: string) => void;}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs text-text-secondary">
        {label}
      </span>
      <input type="number" min="0" value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} className="h-10 w-full rounded-lg border border-border bg-white px-3 text-xs text-foreground outline-none transition placeholder:text-text-muted focus:border-primary"/>
    </label>
  );
}

export default function FilterSidebar({filters,onFiltersChange,onReset}: FilterSidebarProps) {
  type FilterValue<K extends keyof SearchFilters> =
  NonNullable<SearchFilters[K]>["value"];
  function updateFilter<K extends keyof SearchFilters>(key: K,value: FilterValue<K> | undefined,) {
    const nextFilters = { ...filters };
    if (value === undefined || value === "") {
      delete nextFilters[key];
    } else {
      nextFilters[key] = {
        value,
        type: "hard",
        priority: 1,
      } as SearchFilters[K];
    }
  onFiltersChange(nextFilters);
  }

  function getValue<K extends keyof SearchFilters>(key: K,): string {
    return filters[key]?.value?.toString() ?? "";
  }

  return (
    <aside className="rounded-2xl border border-border bg-white p-5 shadow-sm lg:max-h-[calc(100vh-120px)] lg:overflow-y-auto overscroll-contain [&::-webkit-scrollbar]:w-[5px] [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb:hover]:bg-gray-400 [&::-webkit-scrollbar-button]:hidden" style={{scrollbarWidth: "thin",scrollbarColor: "#cbd5e1 transparent",}}>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-extrabold text-foreground">
          فیلترهای خودرو
        </h2>

        <button type="button" onClick={onReset} className="text-xs font-semibold text-primary transition hover:text-primary-hover">
          حذف همه
        </button>
      </div>

      <FilterSection title="مشخصات خودرو">
        <div className="grid grid-cols-2 gap-3 mb-3">
          <label className="block">
            <span className="mb-2 block text-xs text-text-secondary">
              برند
            </span>
            <input value={getValue("brand")} onChange={(event) => updateFilter("brand", event.target.value || undefined)} placeholder="مثلاً پژو" className="h-10 w-full rounded-lg border border-border px-3 text-xs outline-none focus:border-primary"/>
          </label>

          <label className="block">
            <span className="mb-2 block text-xs text-text-secondary">
              مدل
            </span>
            <input value={getValue("model")} onChange={(event) => updateFilter("model", event.target.value || undefined)} placeholder="مثلاً ۲۰۷" className="h-10 w-full rounded-lg border border-border px-3 text-xs outline-none focus:border-primary"/>
          </label>
        </div>

        <div className="space-y-4">
          <SelectField label="وضعیت خودرو" value={getValue("condition")} options={[
              { value: "new", label: "صفر کیلومتر" },
              { value: "used", label: "کارکرده" },
            ]} onChange={(value) => updateFilter("condition", value ? value as CarCondition : undefined)}/>

          <div className="grid grid-cols-2 gap-3">
            <NumberField label="از سال" value={getValue("year_min")} placeholder="مثلاً ۱۳۹۸" onChange={(value) =>
                updateFilter("year_min", value ? Number(value) : undefined)}/>

            <NumberField label="تا سال" value={getValue("year_max")} placeholder="مثلاً ۱۴۰۳" onChange={(value) =>
                updateFilter("year_max", value ? Number(value) : undefined)}/>
          </div>

          <SelectField label="نوع بدنه" value={getValue("body_type")} options={bodyTypes} onChange={(value) =>
              updateFilter("body_type", value ? value as BodyType : undefined)}/>

          <SelectField label="نوع سوخت" value={getValue("fuel_type")} options={fuelTypes} onChange={(value) =>
              updateFilter("fuel_type", value ? value as FuelType : undefined)}/>

          <SelectField label="گیربکس" value={getValue("transmission")} options={[
              { value: "manual", label: "دنده‌ای" },
              { value: "automatic", label: "اتوماتیک" },]} onChange={(value) =>
              updateFilter("transmission", value ? value as Transmission : undefined)}/>
        </div>
      </FilterSection>

      <FilterSection title="قیمت و کارکرد">
        <div className="space-y-4">
          <NumberField label="حداکثر قیمت (تومان)" value={getValue("max_price")} placeholder="مثلاً ۸۰۰۰۰۰۰۰۰" onChange={(value) =>
              updateFilter("max_price", value ? Number(value) : undefined)}/>

          <NumberField label="حداکثر کارکرد (کیلومتر)" value={getValue("max_mileage_km")} placeholder="مثلاً ۵۰۰۰۰" onChange={(value) =>
              updateFilter("max_mileage_km", value ? Number(value) : undefined)}/>
        </div>
      </FilterSection>

      <FilterSection title="رنگ و بدنه">
        <div className="space-y-4">
          <div>
            <span className="mb-3 block text-xs text-text-secondary">
              رنگ خودرو
            </span>

            <div className="flex flex-wrap gap-3">
              {colors.map((color) => {
                const selected = getValue("color") === color.value;
                return (
                  <button key={color.value} type="button" title={color.label} aria-label={color.label} aria-pressed={selected} onClick={() =>
                      updateFilter("color", selected ? undefined : color.value,)}
                    className={`flex h-8 w-8 items-center justify-center rounded-full border transition ${
                      selected ? "border-primary ring-2 ring-primary ring-offset-2" : "border-border hover:scale-110"}`}
                    style={{ backgroundColor: color.color }}>
                    {selected && (
                      <span className={color.value === "white" || color.value === "silver" ? "text-black" : "text-white"}>
                        ✓
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <SelectField label="وضعیت رنگ" value={getValue("paint_condition")} options={paintConditions} onChange={(value) =>
              updateFilter("paint_condition", value ? value as PaintCondition : undefined)}/>
        </div>
      </FilterSection>

      <FilterSection title="وضعیت فنی">
        <div className="space-y-4">
          <SelectField label="وضعیت فنی کلی" value={getValue("technical_condition")} options={technicalConditions} onChange={(value) =>
              updateFilter("technical_condition",value ? value as TechnicalCondition : undefined,)}/>

          <SelectField label="وضعیت موتور" value={getValue("engine_condition")} options={technicalConditions} onChange={(value) =>
              updateFilter("engine_condition",value ? value as TechnicalCondition : undefined,)}/>

          <SelectField label="وضعیت گیربکس" value={getValue("gearbox_condition")} options={technicalConditions} onChange={(value) =>
              updateFilter("gearbox_condition",value ? value as TechnicalCondition : undefined,)}/>

          <SelectField label="وضعیت شاسی" value={getValue("chassis_condition")} options={[
              { value: "healthy", label: "سالم" },
              { value: "damaged", label: "آسیب‌دیده" },]}
            onChange={(value) => updateFilter("chassis_condition",value ? value as ChassisCondition : undefined,)}/>
        </div>
      </FilterSection>
    </aside>
  );
}
