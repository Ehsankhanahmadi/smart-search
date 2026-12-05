import type { Car, SearchFilters } from "@/types/search";



function normalizeText(value: string): string {
  return value.trim().toLowerCase().replace(/ي/g, "ی").replace(/ى/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹]/g, (digit) =>
      String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
    )
    .replace(/[٠-٩]/g, (digit) =>
      String("٠١٢٣٤٥٦٧٨٩".indexOf(digit))
    );
}

export function filterCars(cars: Car[],filters: SearchFilters): Car[] {
  return cars.filter((car) => {
    const brand = filters.brand?.value;
    if ( brand && !normalizeText(car.brand).includes(normalizeText(brand))) {
      return false;
    }

    const model = filters.model?.value;
    if ( model && !normalizeText(car.model).includes(normalizeText(model))) {
      return false;
    }

    if ( filters.condition && car.condition !== filters.condition.value) {
      return false;
    }

    if ( filters.year_min && car.year < filters.year_min.value) {
      return false;
    }

    if ( filters.year_max && car.year > filters.year_max.value) {
      return false;
    }

    if ( filters.body_type && car.body_type !== filters.body_type.value) {
      return false;
    }

    if ( filters.fuel_type && car.fuel_type !== filters.fuel_type.value) {
      return false;
    }

    if ( filters.transmission && car.transmission !== filters.transmission.value) {
      return false;
    }

    if ( filters.max_price && car.price_toman > filters.max_price.value) {
      return false;
    }

    if ( filters.max_mileage_km && car.mileage_km > filters.max_mileage_km.value) {
      return false;
    }

    if ( filters.color && car.color !== filters.color.value) {
      return false;
    }

    if ( filters.paint_condition && car.paint_condition !== filters.paint_condition.value) {
      return false;
    }

    if ( filters.technical_condition && car.technical_condition !== filters.technical_condition.value) {
      return false;
    }

    if ( filters.engine_condition && car.engine_condition !== filters.engine_condition.value) {
      return false;
    }

    if ( filters.gearbox_condition && car.gearbox_condition !== filters.gearbox_condition.value) {
      return false;
    }

    if ( filters.chassis_condition && car.chassis_condition !== filters.chassis_condition.value) {
      return false;
    }
    return true;
  });
}
