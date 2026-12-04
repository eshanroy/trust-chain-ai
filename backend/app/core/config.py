from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    app_name: str = "TrustChain AI"
    app_env: str = "development"
    debug: bool = True

    database_url: str = (
        "postgresql+psycopg://postgres:password@localhost:5432/trustchain"
    )

    groq_api_key: str = ""
    groq_model: str = "openai/gpt-oss-120b"

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

settings = Settings()