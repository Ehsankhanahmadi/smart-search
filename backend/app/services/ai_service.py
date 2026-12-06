from functools import lru_cache
from openai import AsyncOpenAI
from openai.types.chat import ChatCompletion, ChatCompletionMessageParam
from app.core.config import get_settings



@lru_cache
def get_ai_client() -> AsyncOpenAI:
    settings = get_settings()
    return AsyncOpenAI(api_key=settings.AI_API_KEY,base_url=settings.AI_BASE_URL,timeout=settings.AI_TIMEOUT_SECONDS,max_retries=2,)


async def create_chat_completion(messages: list[ChatCompletionMessageParam],temperature: float = 0.2) -> ChatCompletion:
    settings = get_settings()
    client = get_ai_client()
    response = await client.chat.completions.create(model=settings.AI_MODEL,messages=messages,temperature=temperature,)
    return response
