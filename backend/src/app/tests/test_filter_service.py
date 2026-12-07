
from app.services.filter_service import process_search_filters


sample_filters = {
    "model": " S5 ",
    "brand": "جك",
    "price_toman": {
        "max": "۵۰۰۰۰۰۰۰۰۰"
    },
    "mileage_km": {
        "max": 150000
    },
    "year": {
        "min": 1400,
        "max": None
    },
    "transmission": "automatic",
    "color": "black",
}

result = process_search_filters(sample_filters)

print(result.model_dump(exclude_none=True))
