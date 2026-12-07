from app.schemas.search import (ExtractedSearchFilters,FrontendSearchFilters,)
from app.services.ai_service import create_chat_completion
from app.services.filter_service import process_search_filters
from app.services.prompts import build_search_prompt



async def process_search_query(query: str) -> FrontendSearchFilters:
    prompt = build_search_prompt(query)
    response = await create_chat_completion(messages=[{"role": "user","content": prompt,}],temperature=0.1,)
    content = response["choices"][0]["message"]["content"]
    if not content:
        raise ValueError("AI returned an empty response.")
    extracted_filters = ExtractedSearchFilters.model_validate_json(content)
    processed_filters = process_search_filters(extracted_filters)
    processed_data = processed_filters.model_dump(exclude_none=True)
    frontend_filters = {}
    for key, item in processed_data.items():
        value = item["value"]
        if key == "year":
            if value.get("min") is not None:
                frontend_filters["year_min"] = {"value": value["min"]}
            if value.get("max") is not None:
                frontend_filters["year_max"] = {"value": value["max"]}
        elif key == "price_toman":
            if value.get("max") is not None:
                frontend_filters["max_price"] = {"value": value["max"]}
        elif key == "mileage_km":
            if value.get("max") is not None:
                frontend_filters["max_mileage_km"] = {"value": value["max"]}
        else:
            frontend_filters[key] = {"value": value}
    return FrontendSearchFilters.model_validate(frontend_filters)