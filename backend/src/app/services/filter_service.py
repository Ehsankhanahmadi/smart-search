from typing import Any
from app.schemas.search import (ExtractedSearchFilters,SearchFilters,SearchFilterItem)
from app.services.normalizer import normalize_extracted_filters



FILTER_PRIORITIES = {
    "model": 1,
    "price_toman": 2,
    "mileage_km": 3,
    "color": 4,
    "brand": 5,
    "condition": 6,
    "year": 7,
    "body_type": 8,
    "fuel_type": 9,
    "transmission": 10,
    "paint_condition": 11,
    "technical_condition": 12,
    "engine_condition": 13,
    "gearbox_condition": 14,
    "chassis_condition": 15,
    "body_condition": 16,
    "inspection_status": 17,
    "trim": 18,
    "painted_parts": 19,
    "replaced_parts": 20,
    "engine_volume_cc": 21,
    "cylinders": 22,
    "drivetrain": 23,
    "doors": 24,
    "seats": 25,
    "city": 26,
}


HARD_FILTERS = {
    "model",
    "brand",
}


def has_filter_value(value: Any) -> bool:
    if value is None:
        return False
    if isinstance(value, dict):
        return any(item is not None for item in value.values())
    if isinstance(value, list):
        return len(value) > 0
    return True


def process_search_filters(extracted_filters: ExtractedSearchFilters | dict[str, Any],) -> SearchFilters:
    if isinstance(extracted_filters, ExtractedSearchFilters):
        raw_data = extracted_filters.model_dump(exclude_none=True)
    else:
        raw_data = extracted_filters
    normalized_data = normalize_extracted_filters(raw_data)
    validated_filters = ExtractedSearchFilters.model_validate(normalized_data)
    extracted_data = validated_filters.model_dump(exclude_none=True)
    processed_filters = {}
    for key, value in extracted_data.items():
        if not has_filter_value(value):
            continue
        processed_filters[key] = SearchFilterItem(value=value,type="hard" if key in HARD_FILTERS else "soft",priority=FILTER_PRIORITIES[key],)
    return SearchFilters.model_validate(processed_filters)
