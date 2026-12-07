import re
from typing import Any



PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹"
ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩"

DIGIT_MAP = {
    **{char: str(index) for index, char in enumerate(PERSIAN_DIGITS)},
    **{char: str(index) for index, char in enumerate(ARABIC_DIGITS)},
}


def normalize_digits(value: str) -> str:
    return value.translate(str.maketrans(DIGIT_MAP))


def normalize_text(value: str) -> str:
    value = value.strip()
    value = (value.replace("ي", "ی").replace("ى", "ی").replace("ك", "ک"))
    value = normalize_digits(value)
    value = re.sub(r"\s+", " ", value)
    return value


def normalize_extracted_filters(data: dict[str, Any]) -> dict[str, Any]:
    normalized = {}
    for key, value in data.items():
        if isinstance(value, dict):
            normalized[key] = normalize_extracted_filters(value)
        elif isinstance(value, list):
            normalized[key] = [ normalize_text(item) if isinstance(item, str) else item for item in value]
        elif isinstance(value, str):
            normalized[key] = normalize_text(value)
        else:
            normalized[key] = value
    return normalized