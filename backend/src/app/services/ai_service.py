import logging
from functools import lru_cache
from typing import Any
from app.core.config import get_settings

logger = logging.getLogger(__name__)



@lru_cache
def get_ai_client() -> Any:
    from openai import AsyncOpenAI
    settings = get_settings()
    return AsyncOpenAI(api_key=settings.AI_API_KEY,base_url=settings.AI_BASE_URL,timeout=settings.AI_TIMEOUT_SECONDS,max_retries=2,)


async def create_chat_completion(messages: list[Any],temperature: float = 0.2) -> Any:
    logger.info("Starting AI completion request")
    try:
        settings = get_settings()
        logger.info("AI settings loaded successfully")
        client = get_ai_client()
        logger.info("AI client initialized successfully")
        response = await client.chat.completions.create(model=settings.AI_MODEL,messages=messages,temperature=temperature,)
        logger.info("AI completion request succeeded")
        return response
    except Exception:
        logger.exception("AI completion request failed")
        raise
