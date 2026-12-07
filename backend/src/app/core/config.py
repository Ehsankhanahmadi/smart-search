from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict



class Settings(BaseSettings):
    AI_API_KEY: str = Field(min_length=1)
    AI_BASE_URL: str = Field(min_length=1)
    AI_MODEL: str = Field(min_length=1)
    AI_TIMEOUT_SECONDS: int = 60
    model_config = SettingsConfigDict(env_file=".env",env_file_encoding="utf-8",extra="ignore",)


def get_settings() -> Settings:
    try:
        from workers import env as worker_env
    except ImportError:
        return Settings()
    required_fields = ("AI_API_KEY","AI_BASE_URL","AI_MODEL",)
    values = {}
    for field in required_fields:
        value = getattr(worker_env, field, None)
        if value is None:
            raise RuntimeError(f"Missing Cloudflare environment variable: {field}")
        values[field] = value
    timeout = getattr(worker_env, "AI_TIMEOUT_SECONDS", None)
    if timeout is not None:
        values["AI_TIMEOUT_SECONDS"] = int(timeout)
    return Settings(**values)