import json
import logging
from typing import Any
from workers import fetch
from app.core.config import get_settings

logger = logging.getLogger(__name__)



async def create_chat_completion(messages: list[Any],temperature: float = 0.2,) -> dict[str, Any]:
    logger.info("Starting AI completion request")
    try:
        settings = get_settings()
        url = f"{settings.AI_BASE_URL.rstrip('/')}/chat/completions"
        headers = {"Authorization": f"Bearer {settings.AI_API_KEY}","Content-Type": "application/json",}
        payload = {"model": settings.AI_MODEL,"messages": messages,"temperature": temperature,}
        # response = await fetch(url,{"method": "POST","headers": headers,"body": json.dumps(payload, ensure_ascii=False),},)
        response = await fetch(url,method="POST",headers=headers,body=json.dumps(payload, ensure_ascii=False),)
        if not response.ok:
            error_text = await response.text()
            raise RuntimeError(f"AI API returned HTTP {response.status}: {error_text}")
        result = await response.json()
        logger.info("AI completion request succeeded")
        return result
    except Exception:
        logger.exception("AI completion request failed")
        raise
