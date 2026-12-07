import logging
from typing import Any
import httpx
from app.core.config import get_settings

logger = logging.getLogger(__name__)



async def create_chat_completion(messages: list[Any],temperature: float = 0.2,) -> dict[str, Any]:
    logger.info("Starting AI completion request")
    try:
        settings = get_settings()
        url = f"{settings.AI_BASE_URL.rstrip('/')}/chat/completions"
        headers = {"Authorization": f"Bearer {settings.AI_API_KEY}","Content-Type": "application/json",}
        payload = {"model": settings.AI_MODEL,"messages": messages,"temperature": temperature,}
        async with httpx.AsyncClient(timeout=settings.AI_TIMEOUT_SECONDS,) as client:
            response = await client.post(url,headers=headers,json=payload,)
            response.raise_for_status()
        logger.info("AI completion request succeeded")
        return response.json()
    except Exception:
        logger.exception("AI completion request failed")
        raise
